/**
 * Minimal Bilibili live danmaku reader (zero npm dependencies).
 * - Resolves a short room id to the real room id.
 * - Signs getDanmuInfo with WBI (anonymous access works for public rooms).
 * - Connects to the public danmaku WebSocket, authenticates, heartbeats,
 *   parses DANMU_MSG and reconnects with backoff.
 *
 * It never needs a Bilibili password or stream key. A stream key is only for
 * OBS -> Bilibili and must stay in OBS / the user's env, never in this repo.
 */
import crypto from 'node:crypto';
import zlib from 'node:zlib';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0 Safari/537.36';
const WBI_TAB = [
  46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35,
  27, 43, 5, 49, 33, 9, 42, 19, 29, 28, 14, 39, 12, 38, 41, 13,
  37, 48, 7, 16, 24, 55, 40, 61, 26, 17, 0, 1, 60, 51, 30, 4,
  22, 25, 54, 21, 56, 59, 6, 63, 57, 62, 11, 36, 20, 34, 44, 52
];

const LIVE_HEADERS = {
  'user-agent': UA,
  referer: 'https://live.bilibili.com/',
  origin: 'https://live.bilibili.com',
  ...(process.env.BILI_COOKIE ? { cookie: process.env.BILI_COOKIE } : {})
};

export function wbiSign(params, imgKey, subKey) {
  const raw = `${imgKey}${subKey}`;
  const mixin = WBI_TAB.map((i) => raw[i] || '').join('').slice(0, 32);
  const clean = Object.fromEntries(Object.entries(params).map(([k, v]) => [
    k, String(v).replace(/[!'()*]/g, '')
  ]));
  const query = Object.keys(clean).sort()
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(clean[k])}`).join('&');
  const w_rid = crypto.createHash('md5').update(query + mixin).digest('hex');
  return { query, w_rid, mixin };
}

export function parsePackets(buffer) {
  const buf = Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer);
  const out = [];
  let off = 0;
  while (off + 16 <= buf.length) {
    const len = buf.readUInt32BE(off);
    if (len < 16 || off + len > buf.length) break;
    const headerLen = buf.readUInt16BE(off + 4);
    const proto = buf.readUInt16BE(off + 6);
    const op = buf.readUInt32BE(off + 8);
    const seq = buf.readUInt32BE(off + 12);
    out.push({ proto, op, seq, body: buf.subarray(off + headerLen, off + len) });
    off += len;
  }
  return out;
}

export function extractDanmaku(payload) {
  if (!payload || payload.cmd !== 'DANMU_MSG') return null;
  const info = Array.isArray(payload.info) ? payload.info : [];
  const text = String(info[1] || '').trim();
  if (!text) return null;
  return {
    text,
    uid: info[2]?.[0] ?? 0,
    user: String(info[2]?.[1] || ''),
    ts: Date.now()
  };
}

function decodePacketBody(packet) {
  let data = packet.body;
  try {
    if (packet.proto === 2) data = zlib.inflateSync(data);
    else if (packet.proto === 3) data = zlib.brotliDecompressSync(data);
    else data = Buffer.from(data);
  } catch {
    return null;
  }
  return data;
}

function packet(op, body = '') {
  const b = Buffer.from(body);
  const h = Buffer.alloc(16);
  h.writeUInt32BE(16 + b.length, 0);
  h.writeUInt16BE(16, 4);
  h.writeUInt16BE(1, 6);
  h.writeUInt32BE(op, 8);
  h.writeUInt32BE(1, 12);
  return Buffer.concat([h, b]);
}

async function getJson(url) {
  const res = await fetch(url, { headers: LIVE_HEADERS, signal: AbortSignal.timeout(15000) });
  const data = await res.json();
  return data;
}

async function getWbiKeys() {
  const nav = await getJson('https://api.bilibili.com/x/web-interface/nav');
  const img = nav?.data?.wbi_img?.img_url;
  const sub = nav?.data?.wbi_img?.sub_url;
  if (!img || !sub) throw new Error('Bilibili nav did not return WBI keys');
  return {
    imgKey: img.split('/').pop().split('.')[0],
    subKey: sub.split('/').pop().split('.')[0]
  };
}

export function createBiliDanmaku({
  roomId,
  onDanmaku = () => {},
  onStatus = () => {},
  log = () => {}
}) {
  let socket = null;
  let stopped = true;
  let heartbeat = null;
  let reconnectTimer = null;
  let reconnectDelay = 2000;
  let realRoom = roomId;
  let liveStatus = 0;

  const status = (state, extra = {}) => onStatus({ state, roomId: realRoom, liveStatus, ...extra });

  function scheduleReconnect(reason) {
    if (stopped || reconnectTimer) return;
    status('reconnecting', { reason, retryInMs: reconnectDelay });
    reconnectTimer = setTimeout(() => {
      reconnectTimer = null;
      connect().catch((err) => {
        status('error', { message: err?.message || String(err) });
        scheduleReconnect(err?.message || String(err));
      });
    }, reconnectDelay);
    reconnectDelay = Math.min(15000, Math.round(reconnectDelay * 1.6));
  }

  async function connect() {
    if (stopped) return;
    status('connecting');
    const init = await getJson(`https://api.live.bilibili.com/room/v1/Room/room_init?id=${encodeURIComponent(roomId)}`);
    if (init?.code !== 0) throw new Error(`room_init: ${init?.message || init?.code}`);
    realRoom = init.data.room_id;
    liveStatus = Number(init.data.live_status || 0);
    const { imgKey, subKey } = await getWbiKeys();
    const wts = String(Math.floor(Date.now() / 1000));
    const { query, w_rid } = wbiSign({ id: String(realRoom), type: '0', wts }, imgKey, subKey);
    const info = await getJson(`https://api.live.bilibili.com/xlive/web-room/v1/index/getDanmuInfo?${query}&w_rid=${w_rid}`);
    if (info?.code !== 0) throw new Error(`getDanmuInfo: ${info?.message || info?.code}`);
    const hosts = info.data?.host_list || [];
    const host = hosts[0] || { host: 'broadcastlv.chat.bilibili.com', wss_port: 443 };
    const url = `wss://${host.host}:${host.wss_port || 443}/sub`;
    log(`[bili] room=${realRoom} live=${liveStatus} host=${host.host}:${host.wss_port || 443}`);

    await new Promise((resolve, reject) => {
      const ws = new WebSocket(url);
      ws.binaryType = 'arraybuffer';
      socket = ws;
      let opened = false;
      const fail = (err) => { if (!opened) { opened = true; reject(err); } };
      const timeout = setTimeout(() => fail(new Error('danmaku websocket timeout')), 15000);

      ws.addEventListener('open', () => {
        opened = true;
        clearTimeout(timeout);
        ws.send(packet(7, JSON.stringify({
          uid: 0, roomid: Number(realRoom), protover: 3, platform: 'web', type: 2,
          key: info.data?.token || ''
        })));
        clearInterval(heartbeat);
        heartbeat = setInterval(() => {
          try { ws.send(packet(2)); } catch {}
        }, 30000);
        resolve();
      });
      ws.addEventListener('message', (ev) => {
        const raw = Buffer.from(ev.data);
        for (const p of parsePackets(raw)) {
          if (p.op === 8) {
            let auth = null;
            try { auth = JSON.parse(p.body.toString('utf8')); } catch {}
            if (auth?.code === 0) {
              reconnectDelay = 2000;
              status('connected');
            } else {
              status('error', { message: `auth failed: ${auth?.code ?? 'unknown'}` });
              try { ws.close(); } catch {}
            }
            continue;
          }
          if (p.op !== 5) continue;
          const decoded = decodePacketBody(p);
          if (!decoded) continue;
          const inner = parsePackets(decoded.length >= 16 ? decoded : Buffer.concat([packet(5), decoded]));
          for (const q of inner) {
            if (q.op !== 5) continue;
            let payload = null;
            try { payload = JSON.parse(q.body.toString('utf8')); } catch { continue; }
            const d = extractDanmaku(payload);
            if (d) onDanmaku(d);
          }
        }
      });
      ws.addEventListener('close', (ev) => {
        clearTimeout(timeout);
        clearInterval(heartbeat);
        if (!stopped) scheduleReconnect(`closed ${ev.code || ''}`.trim());
      });
      ws.addEventListener('error', () => {
        clearTimeout(timeout);
        clearInterval(heartbeat);
        if (!stopped) scheduleReconnect('websocket error');
      });
    });
  }

  return {
    async start() {
      if (!stopped) return;
      stopped = false;
      try {
        await connect();
      } catch (err) {
        status('error', { message: err?.message || String(err) });
        scheduleReconnect(err?.message || String(err));
      }
    },
    stop() {
      stopped = true;
      clearTimeout(reconnectTimer);
      reconnectTimer = null;
      clearInterval(heartbeat);
      heartbeat = null;
      try { socket?.close(); } catch {}
      socket = null;
      status('stopped');
    },
    get roomId() { return realRoom; }
  };
}
