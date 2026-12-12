import { CHARACTERS } from './data.js';
import { renderPortrait } from './portraits.js';
import { audio } from './audio.js';
import * as ui from './ui.js';
import { chatWithCharacter, chatFallback, isAIReady, getAIState } from './ai.js';

const qs = ui.qs;
const qsa = ui.qsa;

const histories = {};
let activeId = 'jensen';
let busy = false;
let initialized = false;

const LIST_ORDER = ['jensen', 'scott', 'warren', 'kennedy', 'banks', 'ricketts', 'cortez', 'gallego', 'britt', 'rounds', 'warnock', 'vanhollen', 'reed', 'blunt', 'alsobrooks', 'cramer'];

const SUGGESTIONS = {
  jensen: ['你后悔吗？', '你真的不知道她是间谍吗？', '你为什么回来？', '你想对国会说什么？'],
  scott: ['这场听证会改变了什么？', '你相信黄仁勋吗？', '你为什么让两党都开火？'],
  warren: ['你真正想要什么？', '你相信他会坐牢吗？', '25% 的抽成到底哪里有问题？'],
  kennedy: ['你觉得他在撒谎吗？', '为什么用 Elvis 的比喻？', '你最喜欢哪句证词？'],
  banks: ['中国真的拿到了芯片吗？', '你会传票董事会吗？', '你相信 NVIDIA 的合规吗？'],
  ricketts: ['董事会为什么反转？', '你相信总统干预了吗？', 'YCEO 还保得住吗？'],
  cortez: ['安全许可的漏洞在哪里？', '你觉得他为什么不说？', '你还会追问什么？'],
  gallego: ['你会怎么投？', '芯片和国家安全哪个更重要？', '你为什么不接受他的解释？'],
  britt: ['你为什么说“完全不可接受”？', '你相信他会改吗？', '你想对阿拉巴马选民说什么？'],
  rounds: ['时间线最关键的节点是哪一个？', '你觉得他在哪一天开始知道？', '你相信走私是系统性的吗？'],
  warnock: ['你今晚睡得着吗？', '这场听证会的道德问题是什么？', '你想对黄仁勋说什么？'],
  vanhollen: ['时间线哪里对不上？', '你相信有交换条件吗？', '下一步调查是什么？'],
  reed: ['你会要求刑事调查吗？', '他撒谎了吗？', '国家安全损失有多大？'],
  blunt: ['设备现在在哪里？', '律师建议能当挡箭牌吗？', '你还会追什么记录？'],
  alsobrooks: ['你知道什么，什么时候知道的？', '这够得上伪证吗？', '你相信董事会吗？'],
  cramer: ['他现在还有安全许可吗？', '你觉得他“疯了吗”？', '你会投什么？']
};

function ensureHistory(id) {
  if (!histories[id]) histories[id] = [];
  return histories[id];
}

function renderList() {
  const list = qs('#chat-list');
  if (!list) return;
  list.innerHTML = LIST_ORDER.map((id) => {
    const c = CHARACTERS[id];
    return `<button type="button" class="chat-person ${id === activeId ? 'is-active' : ''}" data-chat-id="${id}">
      <div class="portrait portrait--${c.party}">${renderPortrait(c, { expression: 'neutral' })}</div>
      <div><b>${c.name}</b><span>${c.party === 'W' ? '证人' : c.state} · ${c.party === 'R' ? 'R' : c.party === 'D' ? 'D' : 'W'}</span></div>
    </button>`;
  }).join('');
}

function renderHead() {
  const c = CHARACTERS[activeId];
  const head = qs('#chat-head');
  if (!head) return;
  head.innerHTML = `
    <div class="portrait portrait--${c.party}">${renderPortrait(c, { expression: 'determined' })}</div>
    <div class="chat-head-info"><b>${c.name}</b><span>${c.role} · 休息室 · OFF THE RECORD</span></div>
    <div class="chat-head-tags">${c.tags.slice(0, 3).map((t) => `<span class="tag">${ui.escapeHtml(t)}</span>`).join('')}</div>
    <button class="chat-chip" type="button" id="chat-clear" style="margin-left:8px">清空</button>`;
  qs('#chat-clear')?.addEventListener('click', () => {
    histories[activeId] = [];
    renderMessages();
    ui.toast('对话已清空。', 'info', 1500);
  });
}

function renderSuggestions() {
  const row = qs('#chat-suggestions');
  if (!row) return;
  const list = SUGGESTIONS[activeId] || SUGGESTIONS.jensen;
  row.innerHTML = list.map((t) => `<button type="button" class="chat-chip" data-suggest="${ui.escapeHtml(t)}">${ui.escapeHtml(t)}</button>`).join('');
}

function messageHTML(msg) {
  const c = CHARACTERS[activeId];
  if (msg.role === 'user') {
    return `<div class="chat-msg chat-msg--player">
      <div class="chat-msg-bubble"><div class="chat-msg-name">YOU</div>${ui.escapeHtml(msg.content)}</div>
    </div>`;
  }
  return `<div class="chat-msg">
    <div class="chat-msg-avatar"><div class="portrait portrait--${c.party}">${renderPortrait(c, { expression: 'neutral' })}</div></div>
    <div class="chat-msg-bubble"><div class="chat-msg-name">${ui.escapeHtml(c.name)}</div>${ui.escapeHtml(msg.content)}</div>
  </div>`;
}

function renderMessages() {
  const box = qs('#chat-messages');
  if (!box) return;
  const hist = ensureHistory(activeId);
  if (!hist.length) {
    const c = CHARACTERS[activeId];
    box.innerHTML = `<div class="chat-empty"><b>${c.name} 正在等你开口。</b>${ui.escapeHtml(c.quote)}<br /><br />这里没有摄像机。问一个不会上新闻的问题。</div>`;
    return;
  }
  box.innerHTML = hist.map(messageHTML).join('');
  box.scrollTop = box.scrollHeight;
}

function renderAll() {
  renderList();
  renderHead();
  renderSuggestions();
  renderMessages();
}

function appendMessage(role, content) {
  const hist = ensureHistory(activeId);
  hist.push({ role, content });
  if (hist.length > 24) hist.splice(0, hist.length - 24);
  renderMessages();
}

async function send(text) {
  const message = String(text || '').trim();
  if (!message || busy) return;
  const c = CHARACTERS[activeId];
  const history = ensureHistory(activeId).slice(-10);
  appendMessage('user', message);
  busy = true;
  const sendBtn = qs('#chat-send');
  if (sendBtn) sendBtn.disabled = true;
  const box = qs('#chat-messages');
  const typing = ui.el('div', 'chat-msg is-typing');
  typing.innerHTML = `
    <div class="chat-msg-avatar"><div class="portrait portrait--${c.party}">${renderPortrait(c, { expression: 'smug' })}</div></div>
    <div class="chat-msg-bubble"><div class="chat-msg-name">${ui.escapeHtml(c.name)}</div>正在想怎么回答…</div>`;
  box.appendChild(typing);
  box.scrollTop = box.scrollHeight;
  let answer;
  let fromAI = false;
  try {
    if (!isAIReady()) throw new Error('AI 未连接');
    const res = await chatWithCharacter({ characterId: activeId, history, userText: message });
    answer = res.text;
    fromAI = true;
  } catch (err) {
    answer = chatFallback(activeId, message);
    if (err.message !== 'AI 未连接') ui.toast(`AI 对谈失败，已使用预写台词：${err.message}`, 'bad', 3600);
  }
  typing.remove();
  const hist = ensureHistory(activeId);
  hist.push({ role: 'assistant', content: answer });
  if (hist.length > 24) hist.splice(0, hist.length - 24);
  // typewriter into the new bubble
  const msg = ui.el('div', 'chat-msg');
  msg.innerHTML = `
    <div class="chat-msg-avatar"><div class="portrait portrait--${c.party}">${renderPortrait(c, { expression: 'neutral' })}</div></div>
    <div class="chat-msg-bubble"><div class="chat-msg-name">${ui.escapeHtml(c.name)}${fromAI ? ' · AI' : ' · 预写'}</div><span class="chat-text"></span></div>`;
  box.appendChild(msg);
  box.scrollTop = box.scrollHeight;
  const textEl = msg.querySelector('.chat-text');
  await ui.typewriter(textEl, answer, { speed: 12, sound: false });
  box.scrollTop = box.scrollHeight;
  busy = false;
  if (sendBtn) sendBtn.disabled = false;
}

export function initChat() {
  if (initialized) return;
  initialized = true;
  qs('#chat-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-chat-id]');
    if (!btn) return;
    activeId = btn.dataset.chatId;
    try { audio.sfx('select'); } catch {}
    renderAll();
  });
  qs('#chat-suggestions')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-suggest]');
    if (!btn) return;
    const input = qs('#chat-input');
    if (input) input.value = btn.dataset.suggest;
    send(btn.dataset.suggest);
    if (input) input.value = '';
  });
  qs('#chat-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = qs('#chat-input');
    const value = input?.value || '';
    if (input) input.value = '';
    send(value);
  });
  renderAll();
}

export function openChat(characterId = null) {
  initChat();
  if (characterId && CHARACTERS[characterId]) activeId = characterId;
  renderAll();
  ui.setScreen('chat');
  audio.setScene('chat');
  const st = getAIState();
  if (!st.configured) {
    ui.toast('AI 未连接：先使用预写对谈。在设置中填入 DeepSeek Key 可实时生成。', 'info', 4200);
  }
}
