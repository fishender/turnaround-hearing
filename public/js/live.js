import { parseLiveCommand, liveCommandLabel, LIVE_HELP } from './live-commands.js';

const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);
const token = params.get('token') || (() => { try { return localStorage.getItem('th.access.token') || ''; } catch { return ''; } })();
const hearing = params.get('hearing') === '1204' ? '1204' : '1210';
const auto = params.get('autostart') !== '0';
let currentRoom = params.get('room') || '';
let es = null;
const recent = [];

function apiHeaders(extra = {}) {
  return { ...extra, ...(token ? { 'x-access-token': token } : {}) };
}
async function startRoom(room) {
  const r = await fetch('/api/live/start', {
    method: 'POST',
    headers: apiHeaders({ 'content-type': 'application/json' }),
    body: JSON.stringify({ roomId: String(room).trim() })
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.ok) throw new Error(d.error || `HTTP ${r.status}`);
  currentRoom = String(room).trim();
  updateRoom();
}

function setStatus(state, text, room) {
  const dot = $('#status-dot');
  if (dot) dot.className = `is-${state || 'stopped'}`;
  const t = $('#status-text');
  if (t) t.textContent = text;
  if (room) { currentRoom = String(room); updateRoom(); }
}
function updateRoom() {
  const r = $('#room-text');
  if (r) r.textContent = currentRoom || '—';
  const input = $('#room-input');
  if (input && document.activeElement !== input) input.value = currentRoom || '';
}

const STATUS_TEXT = {
  connected: '已连接 B站弹幕',
  connecting: '正在连接 B站弹幕…',
  reconnecting: '连接中断，重连中…',
  error: '连接出错，正在重试',
  stopped: '未连接 · 输入房间号或使用环境变量'
};
function showStatus(d) {
  setStatus(d.state, STATUS_TEXT[d.state] || d.message || '等待连接', d.roomId || currentRoom);
  const clients = $('#room-clients');
  if (clients) clients.textContent = d.clients ? `${d.clients} 个页面在看` : '';
}

function addCommand(item) {
  const cmd = parseLiveCommand(item.text);
  if (!cmd || cmd.type === 'help') return;
  const row = { ...item, cmd, label: liveCommandLabel(cmd, 'zh') };
  recent.unshift(row);
  if (recent.length > 6) recent.length = 6;
  renderRecent();
  const latest = $('#latest-command');
  if (latest) latest.innerHTML = `<b>${esc(row.label)}</b> · ${esc(row.user || '观众')}：${esc(row.text)}`;
  const ticker = $('#ticker-latest');
  if (ticker) ticker.innerHTML = `收到弹幕：<b>${esc(row.text)}</b> → ${esc(row.label)}`;
}

function renderRecent() {
  const list = $('#recent-list');
  if (!list) return;
  if (!recent.length) { list.innerHTML = '<div class="ls-empty">等待观众弹幕…</div>'; return; }
  list.innerHTML = recent.map((r) => `<div class="ls-recent-item"><b>${esc(r.user || '观众')}</b><span>${esc(r.text)}</span><em>${esc(r.label)}</em></div>`).join('');
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function connectSSE() {
  try { es?.close(); } catch {}
  const q = new URLSearchParams();
  if (token) q.set('token', token);
  es = new EventSource(`/api/live/events?${q.toString()}`);
  es.onmessage = (ev) => {
    let d = null;
    try { d = JSON.parse(ev.data); } catch { return; }
    if (d.type === 'status') showStatus(d);
    else if (d.type === 'recent') { recent.length = 0; for (const item of d.items || []) { const cmd = parseLiveCommand(item.text); if (cmd && cmd.type !== 'help') recent.unshift({ ...item, cmd, label: liveCommandLabel(cmd, 'zh') }); } recent.length = Math.min(recent.length, 6); renderRecent(); }
    else if (d.type === 'danmaku') addCommand(d);
  };
  es.onerror = () => { setStatus('reconnecting', '弹幕事件流失联，浏览器会自动重连…'); };
}

function buildCommands() {
  const wrap = $('#command-list');
  if (!wrap) return;
  wrap.innerHTML = LIVE_HELP.map((h) => `<div class="ls-cmd"><kbd>${esc(h.keys)}</kbd><span>${esc(h.zh)}</span></div>`).join('');
}

function setFrame() {
  const frame = $('#game-frame');
  if (!frame) return;
  const q = new URLSearchParams({ demo: '1', live: '1', hearing, autostart: auto ? '1' : '0' });
  if (token) q.set('token', token);
  frame.src = `index.html?${q.toString()}`;
}

async function boot() {
  buildCommands();
  setFrame();
  updateRoom();
  if (currentRoom) {
    try { await startRoom(currentRoom); } catch (err) { setStatus('error', err.message || String(err)); }
  }
  connectSSE();
  $('#room-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const room = $('#room-input')?.value?.trim();
    if (!room) return;
    try { await startRoom(room); } catch (err) { setStatus('error', err.message || String(err)); }
  });
}
boot();
