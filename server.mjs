/**
 * TURNAROUND HEARING — zero-dependency web server, DeepSeek proxy,
 * narrative-story API and audit log.
 *
 * The browser never talks to api.deepseek.com directly. The API key is
 * resolved from the environment or the local DSH credential store, used
 * server-side only, and never logged or sent to the client.
 */
import http from 'node:http';
import { readFile, stat, mkdir, appendFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import { CHARACTERS } from './public/js/data.js';
import { buildJudgeMessages, normalizeJudgeResult, judgeMeta } from './lib/semantic-judge.mjs';
import { buildOutburstCounsel } from './lib/counsel-response.mjs';
import { getHearing } from './public/js/hearings.js';
import { createBiliDanmaku } from './lib/bili-danmaku.mjs';
import {
  BEATS, STORY_FILES, JUSTICES,
  buildStoryMessages, normalizeStoryResult, fallbackStoryResult,
  applyStoryState, storyFileFor
} from './public/js/story-data.js';
import {
  CANONICAL_SCENES, canonicalScene, canonicalSuggestions
} from './public/js/canonical.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PACKAGE = JSON.parse(await readFile(path.join(ROOT, 'package.json'), 'utf8'));
const APP_VERSION = String(PACKAGE.version || '0.0.0');
const PUBLIC = path.join(ROOT, 'public');
const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '127.0.0.1';
const UPSTREAM = (process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com').replace(/\/+$/, '');
const ALLOWED_MODELS = new Set(['deepseek-chat', 'deepseek-reasoner']);
const MAX_BODY = 512 * 1024;
const ACCESS_TOKEN = String(process.env.ACCESS_TOKEN || '').trim();
const LOG_DIR = path.join(ROOT, 'logs', 'sessions');

// ── Bilibili live danmaku bridge (SSE to the game page) ──────────────
const liveClients = new Set();
let liveBridge = null;
let liveInfo = { state: 'stopped', roomId: null, liveStatus: 0, message: '', updatedAt: new Date().toISOString() };
let liveRecent = [];
let liveSeq = 0;
const liveKeepAlive = setInterval(() => {
  for (const res of liveClients) {
    try { res.write(': ping\n\n'); } catch {}
  }
}, 15000);
liveKeepAlive.unref?.();

function liveSnapshot() {
  return { ...liveInfo, clients: liveClients.size };
}
function liveBroadcast(event) {
  const line = `data: ${JSON.stringify(event)}\n\n`;
  for (const res of liveClients) {
    try { res.write(line); } catch {}
  }
}
function setLiveInfo(patch) {
  liveInfo = { ...liveInfo, ...patch, updatedAt: new Date().toISOString() };
  liveBroadcast({ type: 'status', ...liveSnapshot() });
}
function pushLiveDanmaku(d) {
  const item = { id: ++liveSeq, text: String(d.text || '').slice(0, 80), user: String(d.user || '').slice(0, 40), uid: d.uid || 0, ts: Date.now() };
  if (!item.text) return null;
  liveRecent = [...liveRecent, item].slice(-20);
  liveBroadcast({ type: 'danmaku', ...item });
  return item;
}
function stopLive() {
  try { liveBridge?.stop(); } catch {}
  liveBridge = null;
  setLiveInfo({ state: 'stopped', roomId: null, liveStatus: 0, message: '' });
}
async function startLive(roomId) {
  const room = String(roomId || '').trim();
  if (!/^\d+$/.test(room)) throw Object.assign(new Error('roomId must be numeric'), { status: 400 });
  stopLive();
  liveRecent = [];
  setLiveInfo({ state: 'connecting', roomId: room, liveStatus: 0, message: 'connecting to Bilibili danmaku…' });
  liveBridge = createBiliDanmaku({
    roomId: room,
    onDanmaku: (d) => pushLiveDanmaku(d),
    onStatus: (st) => {
      const message = st.state === 'error' || st.state === 'reconnecting' ? (st.message || st.reason || '') : '';
      setLiveInfo({ state: st.state, roomId: st.roomId || room, liveStatus: st.liveStatus || 0, message });
    },
    log: process.env.DEBUG ? (m) => console.log(m) : () => {}
  });
  liveBridge.start().catch((err) => setLiveInfo({ state: 'error', message: err?.message || String(err) }));
  return liveSnapshot();
}


async function resolveServerKey() {
  const envKey = String(process.env.DEEPSEEK_API_KEY || '').trim();
  if (envKey) return { key: envKey, source: 'env' };
  if (process.env.DISABLE_DSH_CREDENTIALS === '1') return { key: '', source: 'none' };
  const dshHome = process.env.DSH_HOME || path.join(os.homedir(), '.dsh');
  const candidates = [
    process.env.DSH_CREDENTIALS_PATH,
    path.join(dshHome, '.credentials.yaml')
  ].filter(Boolean);
  for (const file of candidates) {
    try {
      const text = await readFile(file, 'utf8');
      const m = text.match(/^\s*DEEPSEEK_API_KEY:\s*["']?([^"'\s]+)["']?\s*$/m);
      if (m?.[1]) return { key: m[1], source: 'dsh-credentials' };
    } catch {}
  }
  return { key: '', source: 'none' };
}

const KEY_INFO = await resolveServerKey();
let SERVER_KEY = KEY_INFO.key;
const KEY_SOURCE = KEY_INFO.source;
await mkdir(LOG_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jsonl': 'application/x-ndjson; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8'
};

const buckets = new Map();
function rateLimited(ip, limit = 50) {
  const now = Date.now();
  const arr = (buckets.get(ip) || []).filter((t) => now - t < 60_000);
  arr.push(now);
  buckets.set(ip, arr);
  if (buckets.size > 500) buckets.clear();
  return arr.length > limit;
}

function cookieToken(req) {
  const raw = String(req.headers.cookie || '');
  const m = raw.match(/(?:^|;\s*)th_access=([^;]+)/);
  if (!m) return '';
  try { return decodeURIComponent(m[1]); } catch { return ''; }
}

function hasAccess(req, url) {
  if (!ACCESS_TOKEN) return true;
  const header = String(req.headers['x-access-token'] || '').trim();
  const query = url ? String(url.searchParams.get('token') || '') : '';
  return header === ACCESS_TOKEN || query === ACCESS_TOKEN || cookieToken(req) === ACCESS_TOKEN;
}

function json(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'content-length': Buffer.byteLength(body),
    ...extraHeaders
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) {
        reject(Object.assign(new Error('request body too large'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function cleanMessages(input) {
  if (!Array.isArray(input) || input.length === 0 || input.length > 24) {
    throw Object.assign(new Error('messages must be an array of 1-24 items'), { status: 400 });
  }
  return input.map((m) => {
    if (!m || typeof m !== 'object') throw Object.assign(new Error('bad message'), { status: 400 });
    const role = String(m.role || '');
    if (!['system', 'user', 'assistant'].includes(role)) {
      throw Object.assign(new Error('bad role'), { status: 400 });
    }
    const content = String(m.content ?? '');
    if (content.length > 28_000) throw Object.assign(new Error('message too long'), { status: 400 });
    return { role, content };
  });
}

function parseJSONLoose(text) {
  if (typeof text !== 'string') throw new Error('empty content');
  let s = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
  const start = s.indexOf('{');
  const end = s.lastIndexOf('}');
  if (start === -1 || end <= start) throw new Error('no JSON object in model output');
  const candidate = s.slice(start, end + 1);
  try { return JSON.parse(candidate); }
  catch {
    const cleaned = candidate.replace(/,\s*([}\]])/g, '$1');
    return JSON.parse(cleaned);
  }
}

async function callDeepSeek({ key, messages, jsonMode = true, temperature = 0.85, maxTokens = 1500, timeout = 95_000, model = 'deepseek-chat' }) {
  const body = {
    model,
    messages,
    temperature,
    max_tokens: maxTokens,
    stream: false
  };
  if (jsonMode && model === 'deepseek-chat') body.response_format = { type: 'json_object' };
  const started = Date.now();
  let upstream;
  try {
    upstream = await fetch(`${UPSTREAM}/chat/completions`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeout)
    });
  } catch (err) {
    const timeoutErr = err?.name === 'TimeoutError' || err?.name === 'AbortError';
    throw Object.assign(new Error(timeoutErr ? 'DeepSeek 响应超时' : '无法连接 DeepSeek'), {
      status: timeoutErr ? 504 : 502,
      code: timeoutErr ? 'TIMEOUT' : 'UPSTREAM'
    });
  }
  const raw = await upstream.text();
  if (!upstream.ok) {
    let detail = '';
    try { const parsed = JSON.parse(raw); detail = parsed?.error?.message || parsed?.message || ''; } catch {}
    const friendly = upstream.status === 401 ? 'API Key 无效或已过期。'
      : upstream.status === 402 ? 'DeepSeek 账户余额不足。'
        : upstream.status === 429 ? 'DeepSeek 限流，请稍后重试。'
          : `DeepSeek 返回错误 (${upstream.status})。`;
    throw Object.assign(new Error(friendly + (detail ? ` ${String(detail).slice(0, 200)}` : '')), {
      status: upstream.status,
      code: 'UPSTREAM_ERROR'
    });
  }
  let parsed;
  try { parsed = JSON.parse(raw); } catch { throw Object.assign(new Error('DeepSeek 返回了无法解析的响应'), { status: 502, code: 'BAD_UPSTREAM_JSON' }); }
  const content = parsed?.choices?.[0]?.message?.content;
  if (typeof content !== 'string' || !content.trim()) throw Object.assign(new Error('DeepSeek 没有返回内容'), { status: 502, code: 'EMPTY' });
  return { content, model: parsed.model || model, usage: parsed.usage || null, latency: Date.now() - started };
}

/* ───────────────────────── old /api/llm ───────────────────────── */
async function handleLLM(req, res) {
  const ip = req.socket.remoteAddress || 'unknown';
  if (rateLimited(ip)) return json(res, 429, { ok: false, error: '请求太频繁。请让书记员喝口水再来。' });
  let payload;
  try { payload = JSON.parse(await readBody(req) || '{}'); }
  catch (err) { return json(res, err.status || 400, { ok: false, error: err.message || 'invalid JSON' }); }

  const key = String(req.headers['x-deepseek-key'] || '').trim() || SERVER_KEY;
  if (!key) return json(res, 401, { ok: false, error: '未配置 DeepSeek API Key。', code: 'NO_KEY' });
  let messages;
  try { messages = cleanMessages(payload.messages); }
  catch (err) { return json(res, err.status || 400, { ok: false, error: err.message }); }
  const model = ALLOWED_MODELS.has(payload.model) ? payload.model : 'deepseek-chat';
  const temperature = Math.min(1.5, Math.max(0, Number(payload.temperature ?? 0.85) || 0.85));
  const maxTokens = Math.min(3000, Math.max(100, Number(payload.max_tokens ?? 1400) || 1400));
  try {
    const out = await callDeepSeek({ key, messages, jsonMode: payload.json !== false, temperature, maxTokens, model });
    return json(res, 200, { ok: true, content: out.content, model: out.model, usage: out.usage, latency_ms: out.latency });
  } catch (err) {
    return json(res, err.status || 502, { ok: false, error: err.message, code: err.code || 'UPSTREAM' });
  }
}

/* ───────────────────────── story API ───────────────────────── */
function safeSessionId(id) {
  const s = String(id || '').trim();
  return /^[a-zA-Z0-9_-]{6,80}$/.test(s) ? s : null;
}
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

function normalizeState(input) {
  const s = input && typeof input === 'object' ? input : {};
  return {
    momentum: clamp(Number(s.momentum) || 0, -3, 3),
    fidelity: clamp(Number.isFinite(Number(s.fidelity)) ? Number(s.fidelity) : 100, 0, 100),
    turns: Math.max(0, Math.min(20, Number(s.turns) || 0)),
    outbursts: Math.max(0, Math.min(20, Number(s.outbursts) || 0)),
    flags: Array.isArray(s.flags) ? s.flags.filter((x) => typeof x === 'string').slice(0, 20) : [],
    lastHistorical: Boolean(s.lastHistorical)
  };
}

function sanitizeHistory(input) {
  if (!Array.isArray(input)) return [];
  return input.slice(-6).map((h) => ({
    beat: String(h?.beat || '').slice(0, 60),
    action: String(h?.action || '').slice(0, 400),
    summary: String(h?.summary || '').slice(0, 500),
    historical: Boolean(h?.historical)
  }));
}

function sanitizeJudgeContext(input) {
  if (!Array.isArray(input)) return [];
  return input.slice(-5).map((t) => ({
    action: String(t?.action || '').slice(0, 450),
    historical: Boolean(t?.historical),
    lines: Array.isArray(t?.lines) ? t.lines.slice(-5).map((l) => ({
      speaker: String(l?.speaker || '').slice(0, 30),
      text: String(l?.text || '').slice(0, 500)
    })) : []
  }));
}

async function appendLog(sessionId, entry) {
  try {
    await appendFile(path.join(LOG_DIR, `${sessionId}.jsonl`), JSON.stringify(entry) + '\n', 'utf8');
    return true;
  } catch (err) {
    console.error('[log]', err?.message || err);
    return false;
  }
}

/* Canonical replay: no model call, no temperature, no drift. The default
 * path is a fixed script. A free action never enters this function; it goes
 * through the normal AI branch below and the client marks the session as
 * diverged. */
async function handleCanonicalStory(res, { body, sessionId, role, playerId, stateBefore }) {
  const lang = body.lang === 'en' ? 'en' : 'zh';
  const hearing = getHearing(body.hearingId, lang);
  const scenes = hearing.scenes;
  const canonicalEnding = hearing.ending;
  const contemptEnding = hearing.contempt;
  const beats = hearing.beats;
  const suggestionsFor = (scene) => {
    const all = canonicalSuggestions(scene);
    return hearing.locked ? all.filter((s) => s.canonical) : all;
  };
  const rawIndex = Math.trunc(Number(body.sceneIndex));
  const sceneIndex = clamp(Number.isFinite(rawIndex) ? rawIndex : 0, 0, scenes.length - 1);
  const scene = scenes[sceneIndex];
  if (!scene) {
    return json(res, 400, { ok: false, error: lang === 'en' ? 'No canonical scene at that index.' : '没有这一幕的记录脚本。' });
  }
  const isRejoin = body.rejoin === true;
  const isOpening = !isRejoin && (body.opening === true || (sceneIndex === 0 && body.choice !== 'default'));
  const choice = isOpening ? 'opening' : (isRejoin ? 'rejoin' : 'default');

  let result;
  let stateAfter;
  let nextBeatIndex;
  let nextSceneIndex;
  let responseScene;
  if (isOpening) {
    result = {
      blocks: scene.question,
      suggestions: suggestionsFor(scene),
      state_delta: { momentum: 0, fidelity: 0 },
      historical: true,
      unlocked_files: [...scene.files],
      ending: null,
      audit_note: `记录重演：固定开场 ${scene.id}，未调用模型。`,
      source: 'canonical'
    };
    stateAfter = applyStoryState(stateBefore, result, { historical: true, isOpening: true });
    nextBeatIndex = scene.beatIndex;
    nextSceneIndex = sceneIndex;
    responseScene = scene;
  } else if (isRejoin) {
    result = {
      blocks: scene.question,
      suggestions: suggestionsFor(scene),
      state_delta: { momentum: 0, fidelity: 0 },
      historical: true,
      unlocked_files: [...scene.files],
      ending: null,
      audit_note: `回到记录线：从 ${scene.id} 继续固定脚本；此前的自由分支保留在日志里。`,
      source: 'canonical'
    };
    stateAfter = applyStoryState(stateBefore, result, { historical: true, isOpening: false });
    stateAfter.flags = [...new Set([...(stateAfter.flags || []), 'rejoined_record'])].slice(-20);
    stateAfter.fidelity = Math.min(stateAfter.fidelity, 95);
    nextBeatIndex = scene.beatIndex;
    nextSceneIndex = sceneIndex;
    responseScene = scene;
  } else {
    const nextScene = scenes[sceneIndex + 1] || null;
    result = {
      blocks: nextScene ? nextScene.question : canonicalEnding.blocks,
      suggestions: nextScene ? suggestionsFor(nextScene) : [],
      state_delta: { ...scene.stateDelta },
      historical: true,
      unlocked_files: nextScene ? [...nextScene.files] : [],
      ending: nextScene ? null : { ...canonicalEnding.ending },
      audit_note: `记录重演：${scene.id} -> ${nextScene?.id || 'ENDING'}；固定脚本，未调用模型。`,
      source: 'canonical'
    };
    stateAfter = applyStoryState(stateBefore, result, { historical: true, isOpening: false });
    nextBeatIndex = nextScene ? nextScene.beatIndex : beats.length;
    nextSceneIndex = nextScene ? sceneIndex + 1 : sceneIndex + 1;
    responseScene = nextScene || null;
  }

  const beat = beats[scene.beatIndex] || beats[0];
  const nextBeat = beats[nextBeatIndex] || null;
  const turn = isOpening ? 0 : stateBefore.turns + 1;
  const logEntry = {
    ts: new Date().toISOString(),
    sessionId,
    turn,
    beat: { index: scene.beatIndex, n: beat.n, id: beat.id, title: beat.title },
    role,
    playerId,
    action: isOpening ? '开庭' : (isRejoin ? '回到记录线' : scene.defaultAnswer),
    justice: isOpening ? null : (isRejoin ? null : scene.defaultJustice),
    prop: null,
    requestedHistorical: !isOpening,
    historical: true,
    aiHistorical: true,
    isOpening,
    mode: 'canonical',
    hearingId: hearing.id,
    hearingTitle: hearing.titleZh,
    lang,
    rejoin: isRejoin,
    sceneId: scene.id,
    sceneIndex,
    choice,
    canonicalNextSceneId: responseScene?.id || null,
    stateBefore,
    stateAfter,
    messages: [],
    rawContent: '',
    parsedContent: null,
    normalized: result,
    model: 'canonical-script',
    usage: null,
    latency_ms: 0,
    degraded: false,
    error: null
  };
  const logged = await appendLog(sessionId, logEntry);

  return json(res, 200, {
    ok: true,
    degraded: false,
    canonical: true,
    lang,
    hearingId: hearing.id,
    hearingTitle: lang === 'en' ? hearing.titleEn : hearing.titleZh,
    hearingLocked: Boolean(hearing.locked),
    hearingNote: hearing.meta?.note || '',
    rejoined: isRejoin,
    sessionId,
    result,
    state: stateAfter,
    nextBeatIndex,
    nextBeat: nextBeat ? { n: nextBeat.n, id: nextBeat.id, title: nextBeat.title, en: nextBeat.en, dateLabel: nextBeat.dateLabel, dateEn: nextBeat.dateEn } : null,
    beat: { n: beat.n, id: beat.id, title: beat.title, en: beat.en, dateLabel: beat.dateLabel, dateEn: beat.dateEn },
    sceneIndex: nextSceneIndex,
    sceneId: responseScene?.id || null,
    sceneCount: scenes.length,
    log: { jsonl: `/api/log/${sessionId}.jsonl`, md: `/api/log/${sessionId}.md`, file: `logs/sessions/${sessionId}.jsonl`, written: logged },
    meta: { version: APP_VERSION, model: 'canonical-script', usage: null, latency_ms: 0, key_source: KEY_SOURCE }
  });
}

async function handleStory(req, res) {
  const ip = req.socket.remoteAddress || 'unknown';
  if (rateLimited(ip, 40)) return json(res, 429, { ok: false, error: '请求太频繁，请稍后重试。' });
  let body;
  try { body = JSON.parse(await readBody(req) || '{}'); }
  catch (err) { return json(res, err.status || 400, { ok: false, error: err.message || 'invalid JSON' }); }

  const key = String(req.headers['x-deepseek-key'] || '').trim() || SERVER_KEY;
  if (!key) {
    return json(res, 401, {
      ok: false,
      code: 'NO_KEY',
      error: '叙事模式必须使用 DeepSeek。服务端未找到 API Key：请在设置中填入，或用 DEEPSEEK_API_KEY 启动。'
    });
  }

  const sessionId = safeSessionId(body.sessionId) || `th-${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}`;
  const lang = body.lang === 'en' ? 'en' : 'zh';
  const hearing = getHearing(body.hearingId, lang);
  const beats = hearing.beats;
  const contemptEnding = hearing.contempt;
  const role = body.role === 'senator' ? 'senator' : 'jensen';
  const playerId = role === 'senator' && CHARACTERS[body.playerId] ? body.playerId : (role === 'senator' ? 'warren' : 'jensen');
  const beatIndex = clamp(Number(body.beatIndex) || 0, 0, beats.length - 1);
  const beat = beats[beatIndex];
  const nextBeat = beats[beatIndex + 1] || null;
  const stateBefore = normalizeState(body.state);
  if (body.canonical === true && role === 'jensen') {
    return handleCanonicalStory(res, { body, sessionId, role, playerId, stateBefore });
  }
  if (hearing.locked) {
    return json(res, 400, {
      ok: false,
      code: 'HEARING_LOCKED',
      error: lang === 'en'
        ? 'The December 10 closed-door episode is a fixed public-record reconstruction. Free play is not available.'
        : '12月10日闭门会为固定公开记录重构，不开放即兴自由发挥。'
    });
  }
  const rawAction = String(body.action || '').trim();
  const action = (rawAction || (beatIndex === 0 ? '开庭' : '（沉默，等待对方继续。）')).slice(0, 1200);
  const justice = body.justice && JUSTICES[body.justice] ? body.justice : null;
  const prop = body.prop && STORY_FILES[body.prop] ? body.prop : null;
  const requestedHistorical = Boolean(body.historical);
  // Curated counsel cards are already authored legal moves. They do not need
  // the extra semantic judge (and skipping it keeps card-click turns fast).
  // Free-typed lines always go through the semantic judge.
  const fromAdvice = body.fromAdvice === true;
  const currentScene = body.diverged && Number.isFinite(Number(body.sceneIndex))
    ? canonicalScene(clamp(Number(body.sceneIndex), 0, CANONICAL_SCENES.length - 1))
    : null;
  const lastSpeaker = body.lastSpeaker && CHARACTERS[body.lastSpeaker] ? body.lastSpeaker : null;
  const currentSpeaker = lastSpeaker || currentScene?.speaker || BEATS[beatIndex]?.leadSenator || 'scott';
  const history = sanitizeHistory(body.history);
  const judgeContext = sanitizeJudgeContext(body.context);
  const isOpening = beatIndex === 0 && (action === '开庭' || action === '开场');
  // Primary judgment is semantic, with the current speaker's persona and the
  // recent dialogue in view. The keyword detector is no longer the gate: it
  // could not distinguish a procedural request from a real humiliation, and
  // it missed cross-turn contradictions entirely.
  let semantic = null;
  let judgeError = null;
  let judgeMs = 0;
  let judgeUsage = null;
  if (!isOpening && !fromAdvice) {
    const judgeStarted = Date.now();
    try {
      const judged = await callDeepSeek({
        key,
        messages: buildJudgeMessages({
          action,
          role,
          playerId,
          currentSpeaker,
          beatIndex,
          state: stateBefore,
          history,
          context: judgeContext,
          lang
        }),
        jsonMode: true,
        temperature: 0.1,
        maxTokens: 350,
        timeout: 20_000,
        model: 'deepseek-chat'
      });
      const parsedJudge = parseJSONLoose(judged.content);
      semantic = normalizeJudgeResult(parsedJudge, { currentSpeaker });
      judgeUsage = judged.usage || null;
    } catch (err) {
      judgeError = String(err?.message || err).slice(0, 300);
    }
    judgeMs = Date.now() - judgeStarted;
  }
  const outburstInfo = semantic?.outburst ? {
    type: semantic.type,
    label: semantic.label,
    base: Math.max(1, semantic.severity),
    target: semantic.target
  } : null;
  const outburst = Boolean(outburstInfo);
  const priorOutbursts = Math.max(Number(stateBefore.outbursts || 0), Number(semantic?.prior_outbursts) || 0);
  const outburstCount = Math.min(5, priorOutbursts + (outburst ? 1 : 0));
  const outburstSeverity = outburstInfo ? Math.min(5, Math.max(outburstInfo.base, outburstCount)) : 0;
  const outburstTarget = outburstInfo ? (CHARACTERS[outburstInfo.target] || CHARACTERS.scott) : null;
  const fromScene = currentScene;
  // A free hearing should not collapse into an ending after six beats. Keep
  // the final beat open for additional exchanges before the curtain falls.
  const freeAttempt = !isOpening && !requestedHistorical;
  const willContempt = Boolean(outburst && outburstCount >= 5);
  const extended = Boolean(freeAttempt && !nextBeat && !willContempt && stateBefore.turns < 24);
  const extendedContext = extended ? {
    turn: stateBefore.turns + 1,
    minTurns: 24,
    stage: stateBefore.turns <= 7 ? 'polite' : stateBefore.turns <= 15 ? 'sharp' : 'open'
  } : null;
  const promptNextBeat = extended ? beat : nextBeat;
  const sceneContext = fromScene ? {
    id: fromScene.id,
    question: [...fromScene.question].reverse().find((b) => b.type === 'dialogue')?.text || '',
    defaultAnswer: fromScene.defaultAnswer
  } : null;
  const outburstContext = outburstInfo ? {
    targetName: outburstTarget?.name || outburstInfo.target,
    type: outburstInfo.type,
    label: outburstInfo.label,
    severity: outburstSeverity,
    count: outburstCount,
    persona: String(outburstTarget?.persona || '').slice(0, 280),
    reason: semantic?.reason || '',
    reaction_direction: semantic?.reaction_direction || ''
  } : null;
  const messages = buildStoryMessages({ role, playerId, beatIndex, state: stateBefore, action, justice, prop, history, sceneContext, outburstContext, semanticContext: semantic, extendedContext, lang });

  const started = Date.now();
  let upstream = null;
  let parsed = null;
  let result = null;
  let degraded = false;
  let errorText = null;
  let translationRaw = '';
  let translationMs = 0;
  let translationError = null;
  try {
    upstream = await callDeepSeek({ key, messages, jsonMode: true, temperature: 0.88, maxTokens: 1400, timeout: 100_000, model: 'deepseek-chat' });
    parsed = parseJSONLoose(upstream.content);
    if (lang === 'en' && /[\u4e00-\u9fff]/.test(JSON.stringify(parsed))) {
      try {
        const t0 = Date.now();
        const translated = await callDeepSeek({
          key,
          messages: [
            { role: 'system', content: 'You are a professional translator. Translate every human-readable string value in the JSON to natural English. Preserve the JSON structure and every key. Do not translate speaker, justice, id, type, or file IDs. Do not add or remove blocks or suggestions. Keep proper names. Return only the JSON object.' },
            { role: 'user', content: JSON.stringify(parsed) }
          ],
          jsonMode: true,
          temperature: 0.2,
          maxTokens: 1800,
          timeout: 100_000
        });
        translationRaw = translated.content || '';
        const translatedParsed = parseJSONLoose(translationRaw);
        if (translatedParsed && typeof translatedParsed === 'object') parsed = translatedParsed;
        translationMs = Date.now() - t0;
      } catch (trErr) {
        translationError = String(trErr?.message || trErr).slice(0, 400);
      }
    }
    result = normalizeStoryResult(parsed, {
      beatIndex, nextBeat: promptNextBeat, role, requestedHistorical, state: stateBefore, lang
    });
  } catch (err) {
    degraded = true;
    errorText = String(err?.message || err).slice(0, 500);
    if (lang === 'en') {
      result = {
        blocks: [{ type: 'narration', text: 'The connection to DeepSeek failed. The record is paused; retry when the connection returns.' }],
        state_delta: { momentum: 0, fidelity: 0 },
        historical: false,
        unlocked_files: [],
        suggestions: [],
        ending: null,
        audit_note: 'AI unavailable; English fallback.',
        source: 'fallback'
      };
    } else {
      result = fallbackStoryResult({ beatIndex, nextBeat, state: stateBefore, role });
    }
  }

  if (extended && result) {
    result.unlocked_files = [...new Set([...(result.unlocked_files || []), ...Object.keys(STORY_FILES)])];
  }
  // The room reaction and the counsel reaction are two different things. The
  // model may write a great scene and still hand the player next-beat advice;
  // after an outburst, the bench must first help contain the damage.
  const counsel = outburst ? buildOutburstCounsel({
    advisors: (nextBeat?.advisors?.length ? nextBeat.advisors : beat.advisors) || [],
    justices: JUSTICES,
    targetName: outburstTarget?.name || (lang === 'en' ? 'the senator' : '议员'),
    topic: lang === 'en' ? beat.en : beat.title,
    type: outburstInfo?.type || 'hostility',
    count: outburstCount,
    lang
  }) : null;
  if (outburst) {
    const base = result.state_delta || {};
    result.outburst = true;
    result.counselReaction = counsel?.reaction || null;
    result.suggestions = counsel?.suggestions || [];
    result.state_delta = {
      ...base,
      fidelity: (Number(base.fidelity) || 0) - 4
    };
    if (degraded) {
      const targetName = outburstTarget?.name || '议员';
      result.blocks = [
        { type: 'narration', text: `${targetName}的动作停在半空。旁听席先安静了一秒，然后响起翻纸和快门声。主席 Scott 的手已经按在槌子上。` },
        ...(result.blocks || []),
        { type: 'dialogue', speaker: 'scott', text: 'The witness will refrain from that language. 这里是美国参议院，不是你可以随意撒野的地方。记录在案。' }
      ];
    }
  }

  // The engine's fidelity metric follows the player's choice of a
  // "按记录" advisory card, not the model's post-hoc interpretation.
  const historical = isOpening ? true : requestedHistorical;
  const stateAfter = applyStoryState(stateBefore, result, { historical, isOpening });
  if (outburst) {
    stateAfter.flags = [...new Set([...(stateAfter.flags || []), 'outburst'])].slice(-20);
    stateAfter.outbursts = Math.min(5, outburstCount);
  }
  const contempt = Boolean(outburst && stateAfter.outbursts >= 5);
  if (contempt) {
    result.ending = { ...contemptEnding.ending };
    result.blocks = [...(result.blocks || []), ...contemptEnding.blocks];
    result.suggestions = [];
    result.audit_note = `${result.audit_note || ''} 第五次出格触发藐视国会程序。`;
  }
  // The first free action is the consequence of leaving the record. Keep the
  // current beat on screen for that response; the next AI turn can advance.
  const nextBeatIndex = contempt
    ? BEATS.length
    : extended
      ? beatIndex
      : (body.diverged === true ? beatIndex : Math.min(BEATS.length, beatIndex + 1));
  const logEntry = {
    ts: new Date().toISOString(),
    sessionId,
    turn: isOpening ? 0 : stateBefore.turns + 1,
    beat: { index: beatIndex, n: beat.n, id: beat.id, title: beat.title },
    role,
    playerId,
    action,
    justice,
    prop,
    requestedHistorical,
    historical,
    aiHistorical: Boolean(result.historical),
    isOpening,
    extended,
    mode: 'free',
    lang,
    outburst,
    contempt,
    outburstType: outburstInfo?.type || null,
    outburstTarget: outburstInfo?.target || null,
    outburstTargetName: outburstTarget?.name || null,
    outburstSeverity,
    outbursts: stateAfter.outbursts || 0,
    counselReaction: result.counselReaction || null,
    semantic: judgeMeta(semantic),
    judgeSkipped: fromAdvice,
    judgeError,
    judgeMs,
    diverged: Boolean(body.diverged),
    fromSceneIndex: Number.isFinite(Number(body.sceneIndex)) ? Number(body.sceneIndex) : null,
    stateBefore,
    stateAfter,
    messages,
    rawContent: upstream?.content || '',
    translationContent: translationRaw,
    translationError,
    parsedContent: parsed,
    normalized: result,
    model: upstream?.model || 'deepseek-chat',
    usage: upstream?.usage || null,
    latency_ms: upstream ? (upstream.latency + translationMs) : (Date.now() - started),
    degraded,
    error: errorText
  };
  const logged = await appendLog(sessionId, logEntry);

  return json(res, 200, {
    ok: true,
    degraded,
    warning: degraded ? `AI 暂时不可用，已使用历史线保底：${errorText}` : null,
    sessionId,
    canonical: false,
    lang,
    extended,
    diverged: Boolean(body.diverged),
    outburst,
    contempt,
    outburstType: outburstInfo?.type || null,
    outburstTarget: outburstInfo?.target || null,
    outburstTargetName: outburstTarget?.name || null,
    outburstSeverity,
    counselReaction: result.counselReaction || null,
    semantic: judgeMeta(semantic),
    judge: { skipped: fromAdvice, latency_ms: judgeMs, error: judgeError, usage: judgeUsage },
    result,
    state: stateAfter,
    nextBeatIndex,
    nextBeat: nextBeat ? { n: nextBeat.n, id: nextBeat.id, title: nextBeat.title, en: nextBeat.en, dateLabel: nextBeat.dateLabel, dateEn: nextBeat.dateEn } : null,
    beat: { n: beat.n, id: beat.id, title: beat.title, en: beat.en, dateLabel: beat.dateLabel, dateEn: beat.dateEn },
    log: { jsonl: `/api/log/${sessionId}.jsonl`, md: `/api/log/${sessionId}.md`, file: `logs/sessions/${sessionId}.jsonl`, written: logged },
    meta: { version: APP_VERSION, model: upstream?.model || null, usage: upstream?.usage || null, latency_ms: upstream ? (upstream.latency + translationMs) : (Date.now() - started), judge_latency_ms: judgeMs, judge_error: judgeError, translated: Boolean(translationRaw), translation_ms: translationMs, key_source: KEY_SOURCE }
  });
}

/* ───────────────────────── logs ───────────────────────── */
function renderLogMarkdown(sessionId, entries) {
  const first = entries[0] || {};
  let out = `# 逆转听证会 · 会话日志\n\n`;
  out += `- **Session**: \`${sessionId}\`\n`;
  out += `- **角色**: ${first.role === 'senator' ? `参议员 ${CHARACTERS[first.playerId]?.name || first.playerId}` : '黄仁勋'}\n`;
  out += `- **创建**: ${first.ts || ''}\n`;
  out += `- **历史底本**: 2026-12-03 公开听证 + 2026-12-04 闭门记录\n`;
  const hasFree = entries.some((e) => e.mode === 'free');
  const hasRejoin = entries.some((e) => e.rejoin);
  const pathLabel = hasRejoin
    ? '记录重演 → 自由发挥 → 回到记录线'
    : (hasFree ? '记录重演 → 自由发挥（AI 接管）' : '记录重演（默认路径）');
  out += `- **路径**: ${pathLabel}\n`;
  out += `- **说明**: 本文件由服务端自动生成；包含每轮玩家行动、AI 提示词、原始输出和引擎归一化结果，便于倒查逻辑。\n\n`;
  out += `> 政治讽刺同人游戏。AI 生成内容为虚构演绎，不代表真实人物立场。\n\n---\n\n`;
  entries.forEach((e, i) => {
    out += `## ${i === 0 ? '开场' : `第 ${e.turn} 轮`} · 第 ${e.beat?.n || '?'} 幕 · ${e.beat?.title || ''}\n\n`;
    out += `- **时间**: ${e.ts}\n`;
    out += `- **玩家行动**: ${e.action}\n`;
    out += `- **来源**: ${e.mode === 'canonical' ? (e.rejoin ? '回到记录线 · 固定脚本' : '记录重演 · 固定脚本') : (e.justice ? `大法官建议（${JUSTICES[e.justice]?.name || e.justice}）` : '自由发挥')}${e.prop ? ` · 引用卷宗 ${e.prop}` : ''}\n`;
    out += `- **历史线（引擎）**: ${e.historical ? '是' : '否'}\n`;
    if (e.outburst) out += `- **出格行为**: 是 · 对象 ${e.outburstTargetName || '委员会'} · 累计 ${e.outbursts || 1} 次（主席警告/记录后果）\n`;
    out += `- **AI 自判**: ${e.mode === 'canonical' ? '固定脚本，无模型判断' : (e.aiHistorical ? '模型认为符合历史' : '模型认为发生偏离')}\n`;
    out += `- **状态**: momentum ${e.stateBefore?.momentum} → ${e.stateAfter?.momentum}；fidelity ${e.stateBefore?.fidelity} → ${e.stateAfter?.fidelity}\n`;
    out += `- **AI**: ${e.model === 'canonical-script' ? '固定脚本 · REPLAY' : `${e.model || 'unknown'} · ${e.latency_ms}ms · ${e.degraded ? 'DEGRADED' : 'LIVE'}`}\n`;
    if (e.error) out += `- **错误**: ${e.error}\n`;
    out += `\n### 叙事\n\n`;
    for (const b of (e.normalized?.blocks || [])) {
      if (b.type === 'narration') out += `${b.text}\n\n`;
      else out += `**${CHARACTERS[b.speaker]?.name || b.speaker}**：${b.text}\n\n`;
    }
    if (e.normalized?.suggestions?.length) {
      out += `### 给下一轮的顾问建议\n\n`;
      for (const s of e.normalized.suggestions) {
        out += `- **${JUSTICES[s.justice]?.name || s.justice}**（${s.label}${s.canonical ? ' · 默认路径' : (s.historical && !String(s.label || '').includes('按记录') ? ' · 按记录' : '')}）：${s.text}\n`;
      }
      out += `\n`;
    }
    if (e.normalized?.ending) {
      out += `### 结局\n\n**${e.normalized.ending.headline}**\n\n${e.normalized.ending.body}\n\n_${e.normalized.ending.outcome}_\n\n`;
    }
    out += `<details><summary>技术审计：提示词与原始输出</summary>\n\n`;
    out += `**audit_note**: ${e.normalized?.audit_note || ''}\n\n`;
    out += `**usage**: \`${JSON.stringify(e.usage || {})}\`\n\n`;
    if (e.mode === 'canonical') {
      out += `**script scene**: \`${e.sceneId || ''}\` · sceneIndex ${e.sceneIndex} · choice ${e.choice}\n\n`;
    } else {
      out += `**system prompt**\n\n~~~text\n${e.messages?.[0]?.content || ''}\n~~~\n\n`;
      out += `**user prompt**\n\n~~~text\n${e.messages?.[1]?.content || ''}\n~~~\n\n`;
      out += `**raw output**\n\n~~~json\n${e.rawContent || ''}\n~~~\n\n`;
    }
    out += `**normalized**\n\n~~~json\n${JSON.stringify(e.normalized || {}, null, 2)}\n~~~\n\n`;
    out += `</details>\n\n---\n\n`;
  });
  return out;
}

async function handleLog(req, res, pathname) {
  const m = pathname.match(/^\/api\/log\/([a-zA-Z0-9_-]{5,80})(?:(\.jsonl|\.md))?$/);
  if (!m) return json(res, 400, { ok: false, error: 'bad log id' });
  const id = m[1];
  const ext = m[2] || '.md';
  const file = path.join(LOG_DIR, `${id}.jsonl`);
  let raw;
  try { raw = await readFile(file, 'utf8'); }
  catch { return json(res, 404, { ok: false, error: 'log not found' }); }
  if (ext === '.jsonl') {
    res.writeHead(200, {
      'content-type': MIME['.jsonl'],
      'content-disposition': `attachment; filename="${id}.jsonl"`,
      'cache-control': 'no-store'
    });
    return res.end(raw);
  }
  const entries = raw.trim().split('\n').filter(Boolean).map((line) => {
    try { return JSON.parse(line); } catch { return null; }
  }).filter(Boolean);
  const md = renderLogMarkdown(id, entries);
  res.writeHead(200, {
    'content-type': MIME['.md'],
    'content-disposition': `attachment; filename="${id}.md"`,
    'cache-control': 'no-store'
  });
  return res.end(md);
}

async function handleLogList(req, res) {
  try {
    const files = (await readdir(LOG_DIR)).filter((f) => f.endsWith('.jsonl'));
    const items = [];
    for (const f of files.slice(-30).reverse()) {
      const s = await stat(path.join(LOG_DIR, f));
      items.push({ id: f.replace(/\.jsonl$/, ''), updated: s.mtime.toISOString(), size: s.size, jsonl: `/api/log/${f}`, md: `/api/log/${f.replace(/\.jsonl$/, '.md')}` });
    }
    return json(res, 200, { ok: true, logs: items });
  } catch {
    return json(res, 200, { ok: true, logs: [] });
  }
}

/* ───────────────────────── static ───────────────────────── */
async function serveStatic(req, res, pathname) {
  let rel = pathname === '/' ? '/index.html' : pathname;
  if (pathname.startsWith('/api/')) return json(res, 404, { ok: false, error: 'not found' });
  let decoded;
  try { decoded = decodeURIComponent(rel); }
  catch { return json(res, 400, { ok: false, error: 'bad path' }); }
  const file = path.resolve(PUBLIC, '.' + decoded);
  if (!file.startsWith(PUBLIC + path.sep) && file !== path.join(PUBLIC, 'index.html')) {
    return json(res, 403, { ok: false, error: 'forbidden' });
  }
  try {
    const s = await stat(file);
    if (!s.isFile()) throw new Error('not a file');
    const body = await readFile(file);
    const ext = path.extname(file).toLowerCase();
    const etag = `W/"${s.size.toString(16)}-${s.mtimeMs.toString(16)}"`;
    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304, { etag });
      return res.end();
    }
    res.writeHead(200, {
      'content-type': MIME[ext] || 'application/octet-stream',
      'content-length': body.length,
      'cache-control': ['.html', '.js', '.css'].includes(ext) ? 'no-cache' : 'public, max-age=300',
      etag,
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'same-origin'
    });
    return res.end(body);
  } catch {
    if (!path.extname(decoded)) {
      try {
        const body = await readFile(path.join(PUBLIC, 'index.html'));
        res.writeHead(200, { 'content-type': MIME['.html'], 'cache-control': 'no-cache' });
        return res.end(body);
      } catch {}
    }
    return json(res, 404, { ok: false, error: 'not found' });
  }
}

const server = http.createServer(async (req, res) => {
  const started = Date.now();
  res.on('finish', () => {
    if (process.env.DEBUG) console.log(`${req.method} ${req.url} ${res.statusCode} ${Date.now() - started}ms`);
  });
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    if (url.pathname === '/api/health') {
      return json(res, 200, {
        ok: true,
        service: 'turnaround-hearing',
        server_key: Boolean(SERVER_KEY),
        key_source: KEY_SOURCE,
        auth_required: Boolean(ACCESS_TOKEN),
        story: true,
        host: HOST,
        upstream: UPSTREAM.replace(/\/\/[^/]+/, '//***'),
        models: [...ALLOWED_MODELS],
        version: APP_VERSION
      });
    }
    if (url.pathname === '/api/llm' || url.pathname === '/api/story/turn' || url.pathname === '/api/log' || url.pathname.startsWith('/api/log/') || url.pathname.startsWith('/api/live')) {
      if (!hasAccess(req, url)) {
        return json(res, 401, {
          ok: false,
          code: 'AUTH_REQUIRED',
          error: '需要访问口令。请使用带 ?token=... 的游戏链接打开。'
        });
      }
    }
    if (url.pathname === '/api/live/status') {
      if (req.method !== 'GET') return json(res, 405, { ok: false, error: 'GET only' });
      return json(res, 200, { ok: true, ...liveSnapshot() });
    }
    if (url.pathname === '/api/live/events') {
      if (req.method !== 'GET') return json(res, 405, { ok: false, error: 'GET only' });
      res.writeHead(200, {
        'content-type': 'text/event-stream; charset=utf-8',
        'cache-control': 'no-cache, no-transform',
        connection: 'keep-alive',
        'x-accel-buffering': 'no'
      });
      res.write(`retry: 3000\n\n`);
      res.write(`data: ${JSON.stringify({ type: 'status', ...liveSnapshot() })}\n\n`);
      res.write(`data: ${JSON.stringify({ type: 'recent', items: liveRecent })}\n\n`);
      liveClients.add(res);
      req.on('close', () => liveClients.delete(res));
      return;
    }
    if (url.pathname === '/api/live/start') {
      if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'POST only' });
      let body = {};
      try { body = JSON.parse((await readBody(req)) || '{}'); } catch { return json(res, 400, { ok: false, error: 'invalid JSON' }); }
      const room = body.roomId || process.env.BILI_ROOM_ID || '';
      if (!room) return json(res, 400, { ok: false, error: 'roomId required (or set BILI_ROOM_ID)' });
      try {
        const status = await startLive(room);
        return json(res, 200, { ok: true, ...status });
      } catch (err) {
        return json(res, err?.status || 400, { ok: false, error: err?.message || String(err) });
      }
    }
    if (url.pathname === '/api/live/stop') {
      if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'POST only' });
      stopLive();
      return json(res, 200, { ok: true, ...liveSnapshot() });
    }
    if (url.pathname === '/api/live/simulate') {
      if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'POST only' });
      if (process.env.LIVE_ALLOW_SIMULATE !== '1') return json(res, 403, { ok: false, error: 'simulation disabled' });
      let body = {};
      try { body = JSON.parse((await readBody(req)) || '{}'); } catch { return json(res, 400, { ok: false, error: 'invalid JSON' }); }
      const item = pushLiveDanmaku({ text: body.text, user: body.user || 'test-viewer', uid: body.uid || 0 });
      if (!item) return json(res, 400, { ok: false, error: 'text required' });
      return json(res, 200, { ok: true, item });
    }
    if (url.pathname === '/api/llm') {
      if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'POST only' });
      return handleLLM(req, res);
    }
    if (url.pathname === '/api/story/turn') {
      if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'POST only' });
      return handleStory(req, res);
    }
    if (url.pathname === '/api/log') {
      if (req.method !== 'GET') return json(res, 405, { ok: false, error: 'GET only' });
      return handleLogList(req, res);
    }
    if (url.pathname.startsWith('/api/log/')) {
      if (req.method !== 'GET') return json(res, 405, { ok: false, error: 'GET only' });
      return handleLog(req, res, url.pathname);
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return json(res, 405, { ok: false, error: 'method not allowed' });
    }
    return serveStatic(req, res, url.pathname);
  } catch (err) {
    console.error('[server]', err?.message || err);
    return json(res, 500, { ok: false, error: 'internal error' });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`\n  逆转听证会 / TURNAROUND HEARING`);
  const displayHost = process.env.PUBLIC_HOST || (HOST === '0.0.0.0' ? '127.0.0.1' : HOST);
  console.log(`  http://${displayHost}:${PORT}${ACCESS_TOKEN ? `/?token=${ACCESS_TOKEN}` : ''}`);
  console.log(`  DeepSeek: ${SERVER_KEY ? `configured (${KEY_SOURCE})` : 'NOT configured'}`);
  console.log(`  Access: ${ACCESS_TOKEN ? 'token required' : 'open (localhost only)'}`);
  console.log(`  logs: ${LOG_DIR}`);
  console.log(`  upstream: ${UPSTREAM}\n`);
  const envRoom = String(process.env.BILI_ROOM_ID || '').trim();
  if (envRoom) {
    startLive(envRoom).catch((err) => console.error('[live]', err?.message || err));
  } else {
    console.log('  live: danmaku bridge idle (open /live.html?room=<Bilibili room id>)\n');
  }
});

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => { try { liveBridge?.stop(); } catch {} server.close(() => process.exit(0)); });
}
