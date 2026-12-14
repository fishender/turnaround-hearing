import {
  STORY, JUSTICES, STORY_FILES, FILE_FOLDERS,
  ROLE_OPTIONS, fileEvidence, pickEndingKey, OPENING_QUESTION
} from './story-data.js';
import { CHARACTERS, PLAYABLE_SENATORS, SOURCES } from './data.js';
import { HEARINGS, DEFAULT_HEARING, getHearing } from './hearings.js';
import { EVIDENCE_DETAIL_EN, EVIDENCE_SUMMARY_EN } from './evidence-en.js';
import { CHARACTER_ANALYSIS_EN } from './cast-en.js';
import { lawyerOptions, innerOptions, kindLabel, makeLawyerBranch, makeInnerBranch } from './demo-branches.js';
import { RECORDS, recordsFor, recordKindLabel, HEARING_RECORD_NOTE, FULL_RECORD_LINKS } from './record-ledger.js';
import { renderPortrait } from './portraits.js';
import { parseLiveCommand } from './live-commands.js';
import { audio } from './audio.js';
import * as ui from './ui.js';
import { loadSettings, saveSettings } from './store.js';
import { storyHealth, storyTurn, testModelKey } from './story-ai.js';
import { accessSuffix, getAccessToken, saveAccessToken } from './access.js';
import { applyI18n, beatTitle, fileFolderName, fileLabel, getLang, languageSelectHTML, momentumLabelI18n, roleLabel, setLang, t } from './i18n.js';

const qs = ui.qs;
const qsa = ui.qsa;

const INITIAL_STATE = { momentum: 0, fidelity: 100, turns: 0, outbursts: 0, flags: [], lastHistorical: false };

// A real Senate hearing runs for hours, with a lunch recess and several
// questioning rounds. The game is not real-time, but the clock and phase
// should communicate that span instead of pretending this is a 20-minute chat.
const DEMO_MODE = new URLSearchParams(location.search).get('demo') === '1';
const LIVE_MODE = new URLSearchParams(location.search).get('live') === '1';
const LIVE_AUTOSTART = new URLSearchParams(location.search).get('autostart');
const LIVE_HEARING = new URLSearchParams(location.search).get('hearing') === '1204' ? '1204' : '1210';
const LIVE_LOOP = new URLSearchParams(location.search).get('loop') !== '0';

const liveState = { es: null, last: 0, userLast: new Map(), endTimer: null };

const HEARING_CLOCK = [
  { turn: 0,  time: '10:00 AM', phase: '主席开场 / Opening' },
  { turn: 3,  time: '10:35 AM', phase: '设备与记录 / Devices' },
  { turn: 6,  time: '11:15 AM', phase: '安全许可 / Clearance' },
  { turn: 9,  time: '12:00 PM', phase: '午休 / Lunch recess' },
  { turn: 10, time: '1:00 PM',  phase: '新加坡账本 / Singapore' },
  { turn: 14, time: '1:50 PM',  phase: '走私 / Smuggling' },
  { turn: 18, time: '2:45 PM',  phase: '六天 / Six days' },
  { turn: 22, time: '3:45 PM',  phase: '最后陈述 / Closing' },
  { turn: 24, time: '4:30 PM',  phase: '休会 / Adjournment' }
];

function hearingSlot(turn) {
  const n = Math.max(0, Math.min(24, Number(turn) || 0));
  let slot = HEARING_CLOCK[0];
  for (const entry of HEARING_CLOCK) if (n >= entry.turn) slot = entry;
  return slot;
}

const INITIAL_HEARING = getHearing(DEFAULT_HEARING, 'zh');
const S = {
  hearingId: DEFAULT_HEARING,
  demoMode: DEMO_MODE,
  demoBranch: null,
  demoWarnings: 0,
  pack: INITIAL_HEARING,
  beats: INITIAL_HEARING.beats,
  scenes: INITIAL_HEARING.scenes,
  senatorRow: INITIAL_HEARING.senatorRow,
  locked: false,
  runId: 0,
  sessionId: null,
  role: 'jensen',
  playerId: 'jensen',
  lang: 'zh',
  beatIndex: 0,
  state: { ...INITIAL_STATE },
  transcript: [],
  history: [],
  suggestions: [],
  unlocked: new Set(),
  selectedFile: null,
  busy: false,
  started: false,
  ending: null,
  lastLog: null,
  lastMeta: null,
  lastSpeaker: null,
  canonicalMode: true,
  sceneIndex: 0,
  diverged: false,
  rejoined: false,
  autoPlay: false,
  autoTimer: null,
  extended: false,
  lastSceneId: null,
  lastReaction: null,
  lastReactionName: null,
  lastOutburst: false,
  counselReaction: null,
  witnessExpr: null,
  lastBlocks: [],
  lastDialogue: null,
  narration: [],
  keyGateDone: false,
  degraded: false,
  health: null,
  lastAttempt: null,
  loadingTimer: null,
  historyPinned: true,
  lastBreakShown: false
};

// The language switch must be effective before the player starts a story:
// settings, dossier and sources can all be opened from the title screen.
try { S.lang = getLang(); } catch {}

function esc(s) {
  return ui.escapeHtml(s);
}

function pickReaction(blocks, targetName = '') {
  const narrations = (blocks || []).filter((b) => b.type === 'narration' && b.text);
  if (!narrations.length) return '';
  const reactionWords = /(怒|震惊|僵|沉默|盯着|槌|警告|道歉|羞辱|哗然|凝|皱眉|冷|what|stunned|silence|gavel|warning|angry|furious|appalled)/i;
  const target = String(targetName || '').split(/\s+/).filter(Boolean)[0] || '';
  const preferred = (target && narrations.find((b) => b.text.includes(target) && reactionWords.test(b.text)))
    || narrations.find((b) => reactionWords.test(b.text))
    || narrations[0];
  const clean = preferred.text.replace(/\s+/g, ' ').trim();
  return clean.length > 190 ? `${clean.slice(0, 188)}…` : clean;
}

const EXPRESSION_LABELS = {
  neutral: '平静', determined: '逼视', angry: '冷怒', shocked: '震惊',
  smug: '冷笑', concerned: '凝重', tired: '疲惫'
};
const EXPRESSION_LABELS_EN = {
  neutral: 'Neutral', determined: 'Steely', angry: 'Cold fury', shocked: 'Shocked',
  smug: 'Smirk', concerned: 'Grim', tired: 'Exhausted'
};
const JENSEN_STATE_LABELS = {
  neutral: '镇定', concerned: '紧绷', angry: '强撑', tired: '疲惫', determined: '强硬'
};
const JENSEN_STATE_LABELS_EN = {
  neutral: 'Steady', concerned: 'Tense', angry: 'Holding it in', tired: 'Exhausted', determined: 'Defiant'
};

function jensenStateLabel(expr) {
  const map = S.lang === 'en' ? JENSEN_STATE_LABELS_EN : JENSEN_STATE_LABELS;
  return map[expr] || (S.lang === 'en' ? 'Steady' : '镇定');
}

function expressionLabel(expr) {
  const map = S.lang === 'en' ? EXPRESSION_LABELS_EN : EXPRESSION_LABELS;
  return map[expr] || (S.lang === 'en' ? 'Neutral' : '平静');
}

function hashId(id) {
  let h = 0;
  for (const ch of String(id || '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

function activeExpression() {
  if (S.lastOutburst) return 'angry';
  // Being off the default record is not the same as being under attack.
  // Procedural advice, corrections and document requests still get a normal
  // hearing-room expression; only a real outburst or a collapsing position
  // should make the speaker look grim.
  if (Number(S.state.momentum) <= -2 || Number(S.state.fidelity) < 70) return 'concerned';
  return 'determined';
}

function seatExpression(id) {
  const list = ['neutral', 'concerned', 'smug', 'determined'];
  const h = hashId(id);
  if (S.lastOutburst) return 'shocked';
  return list[h % list.length];
}

function jensenExpression() {
  if (S.state.outbursts >= 2) return 'angry';
  if (S.state.outbursts >= 1) return 'concerned';
  if (S.state.fidelity < 70 || S.state.momentum <= -3) return 'tired';
  if (S.state.momentum <= -2) return 'concerned';
  return 'neutral';
}

function renderWitnessSelf() {
  const node = qs('#send-self-portrait');
  const label = qs('#send-self-state');
  const box = qs('#send-self');
  if (!node) return;
  const expr = jensenExpression();
  if (S.witnessExpr !== expr || !node.querySelector('.portrait-photo')) {
    node.innerHTML = `<div class="portrait portrait--W">${renderPortrait(CHARACTERS.jensen, { expression: expr, forcePhoto: true })}</div>`;
    S.witnessExpr = expr;
  }
  if (box) {
    box.dataset.expression = expr;
    box.setAttribute('aria-label', S.lang === 'en' ? `You · Jensen Huang · ${jensenStateLabel(expr)}` : `你 · 黄仁勋 · ${jensenStateLabel(expr)}`);
  }
  if (label) label.textContent = jensenStateLabel(expr);
}

function clearAutoTimer() {
  if (S.autoTimer) clearTimeout(S.autoTimer);
  S.autoTimer = null;
}

function queueAutoPlay(delay = 2600) {
  clearAutoTimer();
  if (!S.autoPlay || !S.canonicalMode || S.diverged || S.busy || S.ending) return;
  S.autoTimer = setTimeout(() => {
    S.autoTimer = null;
    if (!S.autoPlay || !S.canonicalMode || S.diverged || S.busy || S.ending) return;
    const card = S.suggestions.find((x) => x.canonical);
    if (!card) {
      S.autoPlay = false;
      renderHUD();
      return;
    }
    act(card.text, { justice: card.justice, historical: true, canonical: true });
  }, delay);
}

function playerName() {
  return S.role === 'jensen' ? CHARACTERS.jensen.name : (CHARACTERS[S.playerId]?.name || '参议员');
}

function speakerName(id) {
  if (!id) return '旁白';
  if (id === 'player') return playerName();
  if (id === 'clerk') return '书记员';
  if (id === 'narrator') return '旁白';
  return CHARACTERS[id]?.name || id;
}

function speakerRole(id) {
  if (id === 'player') return S.role === 'jensen' ? roleLabel('jensen') : roleLabel(S.playerId) || (S.lang === 'en' ? 'Senator' : '参议员');
  if (id === 'clerk') return S.lang === 'en' ? 'Committee record' : '委员会记录';
  if (id === 'narrator') return '';
  return roleLabel(id);
}

function aiLabel() {
  if (!S.health) return '检查连接…';
  if (S.health.server_key) return S.health.key_source === 'dsh-credentials' ? 'DeepSeek · DSH Key' : 'DeepSeek · ENV';
  if (loadSettings().apiKey) return 'DeepSeek · 本地 Key';
  return '需要 API Key';
}

function aiConfigured() {
  return Boolean(S.health?.server_key || loadSettings().apiKey);
}

function makeSessionId() {
  try {
    return `th-${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}`;
  } catch {
    return `th-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

function currentBeat() {
  return S.beats[Math.min(S.beatIndex, S.beats.length - 1)] || S.beats[0];
}

function momentumLabel(m) {
  return momentumLabelI18n(m);
}

function partyLabelFor(p) {
  if (S.lang !== 'en') return ui.partyLabel(p);
  return { R: 'Republican', D: 'Democrat', W: 'Witness', H: 'House', X: 'Executive', J: 'Judiciary' }[p] || p;
}

/* ══════════════════════════════════════════════════════════════
   boot
   ══════════════════════════════════════════════════════════════ */
function paintTitle() {
  const fig = qs('#title-figure');
  if (fig) fig.innerHTML = `<div class="portrait portrait--W">${renderPortrait(CHARACTERS.jensen, { expression: 'smug' })}</div>`;
  const base = qs('#story-historical-base');
  if (base) base.textContent = '历史底本：12/3 公开听证 + 12/4 闭门记录';
  const ticker = qs('.ticker-content');
  if (ticker && !ticker.dataset.dup) {
    ticker.dataset.dup = '1';
    ticker.innerHTML += ticker.innerHTML;
  }
}

function liveClock() {
  const start = new Date();
  start.setHours(9, 30, 0, 0);
  let seconds = 0;
  setInterval(() => {
    seconds += 1;
    const t = qs('#live-clock');
    if (t) {
      const d = new Date(start.getTime() + seconds * 1000);
      t.textContent = d.toLocaleTimeString('en-US', { hour12: false });
    }
  }, 1000);
}

let accessGateShown = false;

function openAccessGate() {
  if (accessGateShown) return;
  accessGateShown = true;
  const body = `
    <div class="story-settings-note">
      这个实例通过局域网开放，需要访问口令。请使用带 <code>?token=...</code> 的链接打开游戏；
      也可以在这里粘贴口令。
    </div>
    <div class="field">
      <label>访问口令 <small>ACCESS TOKEN</small></label>
      <input id="access-token" type="text" autocomplete="off" spellcheck="false" placeholder="access-token..." />
      <div class="hint">口令只用于本游戏的 API，不是 DeepSeek API Key。</div>
    </div>
    <div class="story-settings-actions">
      <button class="btn btn-primary" type="button" id="access-save">进入听证</button>
    </div>`;
  ui.openModal({
    title: '需要访问口令',
    subtitle: 'PRIVATE HEARING · TOKEN REQUIRED',
    body,
    className: 'modal--narrow',
    onMount(modal, close) {
      modal.querySelector('#access-save')?.addEventListener('click', async () => {
        const v = modal.querySelector('#access-token')?.value?.trim() || '';
        if (!v) return;
        saveAccessToken(v);
        accessGateShown = false;
        close();
        await refreshHealth(true);
        ui.toast('口令已保存。', 'good', 1800);
      });
    }
  });
}

async function refreshHealth(force = false) {
  S.health = await storyHealth();
  paintHealth();
  updateKeyGate();
  if (S.keyGateDone && S.health?.auth_required && !getAccessToken()) setTimeout(openAccessGate, 250);
  return S.health;
}

function paintVersion() {
  const v = S.health?.version ? `v${S.health.version}` : 'v—';
  for (const el of qsa('[data-app-version]')) el.textContent = v;
}

function paintHealth() {
  paintVersion();
  if (S.demoMode) {
    const badge = qs('#ai-badge');
    if (badge) { badge.className = 'ai-badge is-off'; badge.innerHTML = '<i></i> DEMO · 无 Key'; }
    return;
  }
  const configured = aiConfigured();
  const label = aiLabel();
  const badge = qs('#ai-badge');
  if (badge) {
    badge.className = `ai-badge ${configured ? 'is-on' : 'is-off'}`;
    badge.innerHTML = `<i></i>${esc(label)}`;
  }
  const ai = qs('#story-ai');
  const aiText = qs('#story-ai-label');
  if (ai) ai.classList.toggle('is-bad', !configured);
  if (aiText) aiText.textContent = configured ? 'DeepSeek' : 'NO KEY';
}

/* ══════════════════════════════════════════════════════════════
   start / turn
   ══════════════════════════════════════════════════════════════ */
async function requireAI() {
  if (!S.health) await refreshHealth();
  if (aiConfigured()) return true;
  ui.toast('自由发挥需要 DeepSeek。先配置 API Key；记录重演默认路径不消耗模型调用。', 'bad', 5000);
  openSettings(true);
  return false;
}

function resetStory(role, playerId, hearingId = DEFAULT_HEARING) {
  S.role = role === 'senator' ? 'senator' : 'jensen';
  S.lang = getLang();
  S.hearingId = HEARINGS[hearingId] ? hearingId : DEFAULT_HEARING;
  S.demoBranch = null;
  S.demoWarnings = 0;
  S.pack = getHearing(S.hearingId, S.lang);
  S.beats = S.pack.beats;
  S.scenes = S.pack.scenes;
  S.senatorRow = S.pack.senatorRow;
  S.locked = Boolean(S.pack.locked);
  S.playerId = S.role === 'senator' ? (CHARACTERS[playerId] ? playerId : 'warren') : 'jensen';
  S.sessionId = makeSessionId();
  S.beatIndex = 0;
  S.state = { ...INITIAL_STATE };
  S.transcript = [];
  S.history = [];
  S.suggestions = [];
  S.unlocked = new Set();
  S.selectedFile = null;
  S.busy = false;
  S.started = false;
  S.ending = null;
  S.lastLog = null;
  S.lastMeta = null;
  S.lastSpeaker = null;
  S.canonicalMode = S.role === 'jensen';
  S.sceneIndex = 0;
  S.diverged = false;
  S.rejoined = false;
  S.autoPlay = false;
  S.extended = false;
  clearAutoTimer();
  S.lastSceneId = null;
  S.lastReaction = null;
  S.lastReactionName = null;
  S.historyPinned = true;
  S.lastBreakShown = false;
  S.lastOutburst = false;
  S.counselReaction = null;
  S.witnessExpr = null;
  S.degraded = false;
  S.lastAttempt = null;
}

function startDemoHearing(hearingId = DEFAULT_HEARING) {
  if (S.busy) return;
  clearTimeout(liveState.endTimer);
  liveState.endTimer = null;
  resetStory('jensen', 'jensen', hearingId);
  S.demoMode = true;
  S.demoWarnings = 0;
  S.demoBranch = null;
  S.sessionId = `demo-${Date.now().toString(36)}`;
  S.started = true;
  S.busy = false;
  S.ending = null;
  S.canonicalMode = true;
  S.diverged = false;
  S.lastLog = null;
  ui.closeModal();
  ui.setScreen('story');
  audio.init();
  audio.setScene('hearing');
  try { audio.sfx('gavel'); } catch {}
  showDemoScene(0);
}

function showDemoScene(index) {
  const h = S.pack;
  const scene = h.scenes[index];
  if (!scene) {
    S.ending = h.ending.ending;
    showEnding(S.ending);
    return;
  }
  S.sceneIndex = index;
  S.beatIndex = scene.beatIndex;
  S.demoBranch = null;
  S.lastReaction = null;
  S.lastReactionName = null;
  S.lastOutburst = false;
  S.counselReaction = null;
  S.narration = (scene.question || []).filter((b) => b.type === 'narration').map((b) => b.text);
  const lastDialogue = [...(scene.question || [])].reverse().find((b) => b.type === 'dialogue')
    || { type: 'dialogue', speaker: scene.speaker, text: '' };
  S.lastDialogue = lastDialogue;
  S.lastSpeaker = lastDialogue.speaker || scene.speaker;
  S.state = {
    ...S.state,
    turns: index,
    fidelity: 100,
    momentum: Number(scene.stateDelta?.momentum) || 0,
    outbursts: S.demoWarnings,
    flags: []
  };
  for (const id of (scene.files || [])) {
    if (STORY_FILES[id]) S.unlocked.add(id);
  }
  S.transcript.push({
    kind: index === 0 ? 'opening' : 'turn',
    beat: S.beats[scene.beatIndex] || S.beats[0],
    blocks: scene.question,
    historical: true
  });
  renderAll();
}

function demoChoose(kind, index) {
  const scene = S.pack.scenes[S.sceneIndex];
  if (!scene) return;
  let branch = null;
  let warnings = S.demoWarnings;
  let choice = null;
  if (kind === 'lawyer') {
    choice = lawyerOptions(scene, S.lang)[index];
    if (!choice) return;
    branch = makeLawyerBranch(choice, scene, S.lang, S.hearingId);
  } else {
    choice = innerOptions(scene, S.hearingId, S.sceneIndex, S.lang)[index];
    if (!choice) return;
    const made = makeInnerBranch(choice, scene, S.lang, S.hearingId, warnings);
    branch = made.branch;
    warnings = made.warnings;
  }
  S.demoWarnings = warnings;
  S.demoBranch = branch;
  S.state = { ...S.state, outbursts: warnings, turns: Math.max(Number(S.state.turns) || 0, S.sceneIndex + 1) };
  const lastDialogue = [...(branch.blocks || [])].reverse().find((b) => b.type === 'dialogue');
  S.lastDialogue = lastDialogue || { type: 'dialogue', speaker: scene.speaker, text: '' };
  S.lastSpeaker = S.lastDialogue.speaker || scene.speaker;
  S.narration = (branch.blocks || []).filter((b) => b.type === 'narration').map((b) => b.text);
  S.lastReaction = null;
  S.lastReactionName = null;
  S.lastOutburst = Boolean(branch.warning);
  S.transcript.push({
    kind: 'player', text: branch.text, justice: choice.justice || null,
    beat: S.beats[S.beatIndex] || S.beats[0], historical: false
  });
  S.transcript.push({
    kind: 'turn', blocks: branch.blocks, historical: false,
    beat: S.beats[S.beatIndex] || S.beats[0]
  });
  renderAll();
  try {
    if (branch.warning) { audio.sfx('impact'); audio.sfx('gavel'); }
    else { audio.sfx('paper'); }
  } catch {}
}

function demoNext() {
  if (!S.demoBranch) return;
  const h = S.pack;
  if (S.sceneIndex >= h.scenes.length - 1) {
    S.ending = h.ending.ending;
    showEnding(S.ending);
    return;
  }
  showDemoScene(S.sceneIndex + 1);
}

function openDemoKey() {
  const en = S.lang === 'en';
  const body = `
    <div class="story-settings-note">
      <b>${t('demoKeyTitle')}</b><br />${t('demoKeyLead')}
    </div>
    <ul class="demo-key-list">
      <li>${t('demoKey1')}</li>
      <li>${t('demoKey2')}</li>
      <li>${t('demoKey3')}</li>
    </ul>
    <div class="story-settings-note">${t('demoKeyNote')}</div>
    <div class="story-settings-actions">
      <a class="btn btn-primary" href="https://github.com/fishender/turnaround-hearing" target="_blank" rel="noopener">${en ? 'Open GitHub' : '打开 GitHub'}</a>
      <button class="btn" type="button" data-close-demo-key>${t('demoKeyClose')}</button>
    </div>`;
  ui.openModal({
    title: t('demoKeyTitle'),
    subtitle: 'DEMO vs FULL VERSION',
    body,
    className: 'modal--narrow',
    onMount(modal, close) {
      modal.style.width = 'min(680px, 100%)';
      modal.querySelector('[data-close-demo-key]')?.addEventListener('click', close);
    }
  });
}

function liveToast(text, tone = 'info') {
  try { ui.toast(text, tone, 1800); } catch {}
}

function liveApplyDanmaku(msg) {
  if (!LIVE_MODE || !S.demoMode) return false;
  const cmd = parseLiveCommand(msg?.text || '');
  if (!cmd) return false;
  const now = Date.now();
  const uid = String(msg?.uid || msg?.user || '');
  if (cmd.type === 'help') {
    liveToast('弹幕指令：1-3 律师 / 4-6 心里话 / 发言 按记录 / N 下一幕 / R 重开');
    return true;
  }
  // One accepted command at a time; one viewer cannot spam the room.
  if (now - liveState.last < 800) return false;
  if (uid && now - (liveState.userLast.get(uid) || 0) < 2500) return false;
  if (cmd.type === 'restart') {
    liveState.last = now;
    if (uid) liveState.userLast.set(uid, now);
    startStory('jensen', 'jensen', S.hearingId || S.pack.id || '1210');
    return true;
  }
  if (!S.started || S.ending) return false;
  if (cmd.type === 'next') {
    if (!S.demoBranch) return false;
  } else if (S.demoBranch) {
    return false;
  }
  liveState.last = now;
  if (uid) liveState.userLast.set(uid, now);
  if (cmd.type === 'next') demoNext();
  else if (cmd.type === 'lawyer') demoChoose('lawyer', cmd.index);
  else if (cmd.type === 'inner') demoChoose('inner', cmd.index);
  else if (cmd.type === 'default') demoChoose('lawyer', 0);
  return true;
}

function connectLive() {
  if (!LIVE_MODE || typeof EventSource === 'undefined') return;
  try { liveState.es?.close(); } catch {}
  const q = new URLSearchParams();
  const token = getAccessToken();
  if (token) q.set('token', token);
  const es = new EventSource(`/api/live/events?${q.toString()}`);
  liveState.es = es;
  es.onmessage = (ev) => {
    let d = null;
    try { d = JSON.parse(ev.data); } catch { return; }
    if (d.type === 'danmaku') liveApplyDanmaku(d);
  };
}

async function startStory(role, playerId, hearingId = DEFAULT_HEARING) {
  if (S.busy) return;
  if (S.demoMode) { startDemoHearing(hearingId); return; }
  if (!S.keyGateDone) { showKeyGate(); return; }
  if (!(await requireAI())) return;
  S.runId += 1;
  const runId = S.runId;
  resetStory(role, playerId, hearingId);
  ui.closeModal();
  audio.init();
  audio.setScene('hearing');
  try { audio.sfx('gavel'); } catch {}
  ui.setScreen('story');
  renderAll();
  showLoading(true);
  startLoadingNotes();
  try {
    const payload = {
      sessionId: S.sessionId,
      hearingId: S.hearingId,
      role: S.role,
      playerId: S.playerId,
      beatIndex: 0,
      action: '开庭',
      state: S.state,
      history: [],
      justice: null,
      prop: null,
      historical: false,
      lang: S.lang
    };
    if (S.canonicalMode) {
      payload.canonical = true;
      payload.sceneIndex = 0;
      payload.opening = true;
      payload.choice = 'opening';
    }
    const data = await storyTurn(payload);
    if (runId !== S.runId) return;
    hideLoading();
    applyTurn(data, { opening: true, oldBeatIndex: 0, canonical: S.canonicalMode });
    focusComposer();
    setTimeout(focusComposer, 250);
    setTimeout(focusComposer, 700);
  } catch (err) {
    if (runId !== S.runId) return;
    hideLoading();
    S.busy = false;
    renderAll();
    showError(err, () => startStory(role, playerId, S.hearingId));
  }
}

function startLoadingNotes() {
  const notes = t('loading');
  let i = 0;
  const note = qs('#story-loading-note');
  if (note) note.textContent = notes[0];
  clearInterval(S.loadingTimer);
  S.loadingTimer = setInterval(() => {
    i = (i + 1) % notes.length;
    const n = qs('#story-loading-note');
    if (n) n.textContent = notes[i];
  }, 3600);
}

function showLoading(on) {
  const node = qs('#story-loading');
  if (!node) return;
  node.hidden = !on;
  if (on) {
    const title = qs('#story-loading-title');
    if (title) title.textContent = t('loadingTitle');
  }
}

function hideLoading() {
  clearInterval(S.loadingTimer);
  S.loadingTimer = null;
  showLoading(false);
}

function applyTurn(data, opts = {}) {
  const { opening = false, oldBeatIndex = 0, action = '', justice = null, historical = false, prop = null } = opts;
  if (!data?.result) {
    showError(new Error('AI 没有返回可用内容'), () => startStory(S.role, S.playerId, S.hearingId));
    return;
  }
  S.sessionId = data.sessionId || S.sessionId;
  if (data.hearingId) {
    S.hearingId = HEARINGS[data.hearingId] ? data.hearingId : S.hearingId;
    S.pack = getHearing(S.hearingId, S.lang);
    S.beats = S.pack.beats;
    S.scenes = S.pack.scenes;
    S.senatorRow = S.pack.senatorRow;
    S.locked = Boolean(S.pack.locked);
  }
  S.lastLog = data.log || S.lastLog;
  S.lastMeta = data.meta || null;
  S.degraded = Boolean(data.degraded);
  S.extended = Boolean(data.extended);
  S.busy = false;
  S.started = true;

  if (data.canonical === true) {
    S.canonicalMode = true;
    S.sceneIndex = Number.isFinite(Number(data.sceneIndex)) ? Number(data.sceneIndex) : S.sceneIndex;
    S.lastSceneId = data.sceneId || S.lastSceneId;
    S.diverged = false;
  } else if (S.canonicalMode) {
    // Server answered through the AI branch: the player has left the record.
    S.diverged = true;
    S.autoPlay = false;
    clearAutoTimer();
  }

  const beat = S.beats[oldBeatIndex] || S.beats[0];
  const blocks = data.result.blocks || [];
  S.lastBlocks = blocks;
  S.narration = blocks.filter((b) => b.type === 'narration').map((b) => b.text);
  let lastDialogue = [...blocks].reverse().find((b) => b.type === 'dialogue');
  // Some models put the key question inside a narration paragraph. Never let
  // the speech bubble disappear just because there was no explicit dialogue
  // block: extract the last quoted sentence, or fall back to the last
  // narration paragraph spoken by the lead senator/chair.
  if (!lastDialogue) {
    const narrations = blocks.filter((b) => b.type === 'narration').map((b) => b.text).filter(Boolean);
    const lastNarration = narrations[narrations.length - 1] || '';
    const quote = lastNarration.match(/[“"]([^”"]{15,420})[”"]/);
    if (quote) {
      lastDialogue = { type: 'dialogue', speaker: beat.leadSenator || 'scott', text: quote[1] };
    } else if (lastNarration) {
      lastDialogue = { type: 'dialogue', speaker: beat.leadSenator || 'scott', text: lastNarration.slice(0, 360) };
    }
  }
  const isOpponentSpeaker = (id) => S.role === 'jensen'
    ? (id === 'jensen' || id === 'player')
    : (id === 'jensen');
  if (lastDialogue && isOpponentSpeaker(lastDialogue.speaker)) {
    // Models often end the scene on the witness's answer. In the witness POV
    // the useful thing to show is the senator who asked the question.
    const questionerLines = blocks.filter((b) => b.type === 'dialogue' && !isOpponentSpeaker(b.speaker));
    const lastQuestion = [...questionerLines].reverse().find((b) => /[?？]/.test(b.text || ''));
    if (lastQuestion) lastDialogue = lastQuestion;
    else if (questionerLines.length) lastDialogue = questionerLines[questionerLines.length - 1];
  }
  if (opening) {
    // In witness POV the first thing on screen must be the chair asking the
    // question. Keep the model's question when it wrote one; otherwise use the
    // canonical opening question instead of Jensen's reply.
    if (S.role === 'jensen') {
      const sp = lastDialogue?.speaker;
      const text = lastDialogue?.text || '';
      const usableOpening = /[?？]/.test(text)
        && (S.lang === 'en' ? text.length <= 900 : (/[\u4e00-\u9fff]/.test(text) && text.length <= 260));
      if (!lastDialogue || isOpponentSpeaker(sp) || !usableOpening) {
        lastDialogue = S.lang === 'en'
          ? { type: 'dialogue', speaker: 'scott', text: 'Mr. Huang, the House transcript says you believe you fell asleep in Shanghai in 2024 with your devices present. On December 3 you told the Senate you did not believe Alice Huang had unmonitored access. Do you want to correct that?' }
          : { type: 'dialogue', ...OPENING_QUESTION };
      }
    }
    S.lastDialogue = lastDialogue;
    S.lastSpeaker = lastDialogue ? lastDialogue.speaker : 'scott';
  } else if (lastDialogue) {
    S.lastDialogue = lastDialogue;
    S.lastSpeaker = lastDialogue.speaker === 'player' ? (S.role === 'jensen' ? 'jensen' : S.playerId) : lastDialogue.speaker;
  }

  if (opening) {
    S.transcript.push({ kind: 'opening', beat, blocks, historical: true });
    S.history.push({ beat: '开场', action: '开庭', summary: (blocks.find((b) => b.type === 'narration')?.text || '').slice(0, 300), historical: true });
  } else {
    const engineHistorical = Boolean(data.state?.lastHistorical ?? historical);
    S.transcript.push({
      kind: 'turn', beat, blocks,
      action, justice, historical: engineHistorical, prop
    });
    S.history.push({
      beat: beat.title,
      action,
      summary: (blocks.find((b) => b.type === 'narration')?.text || '').slice(0, 300),
      historical: engineHistorical
    });
    S.history = S.history.slice(-8);
  }

  const prevOutbursts = Number(S.state.outbursts || 0);
  S.state = data.state || S.state;
  S.lastReaction = (!opening && Boolean(data.outburst)) ? pickReaction(blocks, data.outburstTargetName) : null;
  S.lastReactionName = S.lastReaction ? (data.outburstTargetName || '') : '';
  const outburst = Boolean(data.outburst) || Number(S.state.outbursts || 0) > prevOutbursts;
  S.lastOutburst = Boolean(data.outburst);
  S.counselReaction = (!opening && data.outburst)
    ? (data.result?.counselReaction || data.counselReaction || null)
    : null;
  if (data.outburst && data.outburstTarget) {
    const targetLines = blocks.filter((b) => b.type === 'dialogue' && b.speaker === data.outburstTarget);
    // Show the target's immediate warning/condemnation, not the calmer
    // "back to business" question that may come after it.
    const targetLine = targetLines.find((b) => /(警告|道歉|收回|记录|藐视|不能|不许|请你|warning|apolog|withdraw|contempt|record|out of order|gavel)/i.test(b.text || ''))
      || targetLines[0];
    if (targetLine) {
      S.lastDialogue = targetLine;
      S.lastSpeaker = targetLine.speaker;
    }
  } else if (data.semantic?.goofy && data.semantic.target) {
    // A joke must be visible, not buried under the chair's follow-up. Keep
    // the first in-character response to the absurd premise in the main
    // subtitle.
    const firstReply = blocks.find((b) => b.type === 'dialogue' && b.speaker === data.semantic.target);
    if (firstReply) {
      S.lastDialogue = firstReply;
      S.lastSpeaker = firstReply.speaker;
    }
  }
  S.beatIndex = Number.isFinite(data.nextBeatIndex) ? data.nextBeatIndex : Math.min(S.beats.length, oldBeatIndex + 1);
  S.suggestions = Array.isArray(data.result.suggestions) ? data.result.suggestions : [];
  if (S.pack.locked) S.suggestions = S.suggestions.filter((x) => x && x.canonical).slice(0, 1);
  for (const id of (data.result.unlocked_files || [])) {
    if (STORY_FILES[id]) S.unlocked.add(id);
  }
  S.lastAttempt = null;
  renderAll();
  try {
    if (outburst) {
      audio.sfx('impact');
      audio.sfx('camera');
      setTimeout(() => { try { audio.sfx('gasp'); } catch {} }, 120);
      if (Number(S.state.outbursts || 0) >= 3) setTimeout(() => { try { audio.sfx('heartbeat'); } catch {} }, 700);
    } else if (data.semantic?.contradiction) {
      audio.sfx('impact');
    } else if (data.semantic?.goofy) {
      audio.sfx('murmur');
    } else {
      audio.sfx('paper');
    }
  } catch {}
  const hearingTurn = Number(S.state.turns || 0);
  if (!S.lastBreakShown && S.diverged && hearingTurn >= 9 && hearingTurn < 14) {
    S.lastBreakShown = true;
    ui.toast(S.lang === 'en' ? '12:00 PM · Lunch recess. The hearing resumes at 1:00 PM.' : '12:00 · 午休 1 小时。下午 1:00 继续听证。', 'info', 5200);
  }
  if (outburst) {
    ui.damageFx();
    const warningText = `${Number(S.state.outbursts || 1)}/5`;
    const contemptText = data.contempt ? ' · 藐视程序启动' : '';
    ui.toast(`现场后果：警告 ${warningText}${contemptText} · 历史线 ${Math.round(S.state.fidelity)}%`, 'bad', 5200);
  } else if (S.degraded) {
    ui.toast(data.warning || 'AI 暂时不可用，已使用历史线保底。', 'bad', 5200);
  } else {
    try { audio.sfx('ding'); } catch {}
  }
  if (data.result.ending || S.beatIndex >= S.beats.length) {
    S.ending = data.result.ending;
    setTimeout(() => showEnding(S.ending), 900);
  }
  if (S.autoPlay && !S.diverged && !S.ending) queueAutoPlay();
}

function judgeContextForTurn() {
  return S.transcript.slice(-6).map((t) => ({
    action: String(t.action || t.text || (t.kind === 'opening' ? '开庭' : '')).slice(0, 450),
    historical: Boolean(t.historical),
    lines: (t.blocks || [])
      .filter((b) => b.type === 'dialogue')
      .slice(-5)
      .map((b) => ({
        speaker: String(b.speaker || '').slice(0, 30),
        text: String(b.text || '').slice(0, 500)
      }))
  }));
}

async function sendTurn({ text, justice = null, historical = false, prop = null, oldBeat = S.beatIndex, appendPlayer = true, canonical = false }) {
  if (S.busy) return;
  if (S.pack.locked && !canonical) {
    ui.toast(S.lang === 'en'
      ? 'This closed-door episode is a fixed public-record reconstruction. Use the record card.'
      : '闭门会为固定公开记录重构，请使用“按公开记录”卡继续。', 'info', 4000);
    return;
  }
  const useCanonical = Boolean(canonical) && S.canonicalMode && !S.diverged;
  const firstDeviation = !useCanonical && S.canonicalMode && !S.diverged;
  if (!useCanonical && S.canonicalMode) {
    S.diverged = true;
    S.autoPlay = false;
    clearAutoTimer();
  }
  const runId = S.runId;
  const contextSpeaker = S.lastSpeaker && S.lastSpeaker !== 'player' ? S.lastSpeaker : null;
  S.busy = true;
  S.lastAttempt = { text, justice, historical, prop, oldBeat, canonical: useCanonical };
  if (appendPlayer) {
    S.transcript.push({
      kind: 'player', text, justice, historical: useCanonical || historical, prop,
      beat: S.beats[oldBeat] || S.beats[0]
    });
    S.lastDialogue = { type: 'dialogue', speaker: 'player', text };
    S.lastSpeaker = 'player';
  }
  S.transcript = S.transcript.filter((t) => t.kind !== 'error');
  renderAll();
  try {
    const data = await storyTurn({
      sessionId: S.sessionId,
      hearingId: S.hearingId,
      role: S.role,
      playerId: S.playerId,
      beatIndex: oldBeat,
      action: text,
      state: S.state,
      history: S.history,
      justice,
      fromAdvice: Boolean(justice),
      prop,
      historical: useCanonical ? true : historical,
      canonical: useCanonical,
      sceneIndex: S.sceneIndex,
      choice: useCanonical ? 'default' : 'free',
      opening: false,
      diverged: firstDeviation,
      lastSpeaker: contextSpeaker,
      context: judgeContextForTurn(),
      lang: S.lang
    });
    if (runId !== S.runId) return;
    applyTurn(data, { opening: false, oldBeatIndex: oldBeat, action: text, justice, historical, prop, canonical: useCanonical });
  } catch (err) {
    if (runId !== S.runId) return;
    S.busy = false;
    S.transcript.push({ kind: 'error', text: `记录中断：${err.message}` });
    renderAll();
    showError(err, () => retryLastTurn());
  }
}

function retryLastTurn() {
  const a = S.lastAttempt;
  if (!a) return;
  sendTurn({ ...a, appendPlayer: false });
}

function toggleAutoPlay() {
  if (S.role !== 'jensen' || S.diverged || S.ending) return;
  S.autoPlay = !S.autoPlay;
  if (S.autoPlay) queueAutoPlay(1000);
  else clearAutoTimer();
  renderHUD();
  if (S.autoPlay) ui.toast(`${S.pack.meta.title}：按固定脚本推进。随时可以点“暂停”或直接输入。`, 'info', 3600);
}

function canRejoin() {
  return !S.demoMode && !S.pack.locked && S.role === 'jensen' && S.canonicalMode && S.diverged && !S.ending && S.sceneIndex < S.scenes.length - 1;
}

function rejoinTargetIndex() {
  const later = S.scenes.findIndex((s, i) => i > S.sceneIndex && s.beatIndex >= S.beatIndex);
  if (later >= 0) return later;
  return Math.max(0, Math.min(S.sceneIndex + 1, S.scenes.length - 1));
}

function openRejoinConfirm() {
  if (!canRejoin()) return;
  const target = rejoinTargetIndex();
  const scene = S.scenes[target];
  const beat = S.beats[scene.beatIndex] || S.beats[0];
  ui.openModal({
    title: '回到记录线？',
    subtitle: 'REJOIN THE RECORD',
    className: 'rejoin-modal',
    body: `<div class="rejoin-panel">
      <p>你会放弃当前自由分支，从 <b>第 ${target + 1} 幕 · ${esc(beat.title)}</b> 的固定问句继续。</p>
      <p>之前造成的偏离不会清零；历史线会保留损伤，但后面的记录仍按 12/4 脚本推进。</p>
      <div class="rejoin-actions">
        <button class="btn btn-primary" type="button" data-rejoin-yes>回到记录线</button>
        <button class="btn" type="button" data-rejoin-no>继续自由发挥</button>
      </div>
    </div>`,
    onMount(modal, close) {
      modal.querySelector('[data-rejoin-yes]')?.addEventListener('click', () => {
        close();
        rejoinCanonical();
      });
      modal.querySelector('[data-rejoin-no]')?.addEventListener('click', close);
    }
  });
}

async function rejoinCanonical() {
  if (!canRejoin() || S.busy) return;
  const target = rejoinTargetIndex();
  const runId = S.runId;
  S.autoPlay = false;
  clearAutoTimer();
  S.busy = true;
  renderAll();
  try {
    const data = await storyTurn({
      sessionId: S.sessionId,
      hearingId: S.hearingId,
      role: S.role,
      playerId: S.playerId,
      beatIndex: S.beatIndex,
      action: '回到记录线',
      state: S.state,
      history: S.history,
      justice: null,
      prop: null,
      historical: true,
      canonical: true,
      rejoin: true,
      sceneIndex: target,
      choice: 'rejoin',
      opening: false,
      diverged: false,
      lang: S.lang
    });
    if (runId !== S.runId) return;
    S.rejoined = true;
    applyTurn(data, {
      opening: false,
      oldBeatIndex: S.beatIndex,
      action: '回到记录线',
      justice: null,
      historical: true,
      prop: null
    });
    renderAll();
    ui.toast(`已回到记录线 · 从第 ${target + 1} 幕继续。`, 'good', 3600);
  } catch (err) {
    if (runId !== S.runId) return;
    S.busy = false;
    renderAll();
    showError(err, () => rejoinCanonical());
  }
}

function act(text, opts = {}) {
  if (S.busy || !S.started || S.ending) return;
  let action = String(text || '').trim();
  const prop = opts.prop ?? S.selectedFile;
  if (!action && prop) {
    const f = STORY_FILES[prop];
    action = f ? (S.lang === 'en' ? `I enter ${f.fileNo} ${fileLabel(f)} into the hearing record and ask the clerk to read the key passage.` : `我把《${f.fileNo} ${f.label}》列入本次听证记录，并要求书记员宣读关键段落。`) : (S.lang === 'en' ? 'I ask that this document be entered into the record.' : '请把这份文件列入记录。');
  }
  if (!action && !prop) {
    // Empty submit = take the default path. In record mode that is the
    // canonical "按记录" card; in free mode it is the first justice card.
    const fallback = S.suggestions.find((x) => x.canonical) || S.suggestions[0];
    if (fallback?.text) {
      act(fallback.text, {
        justice: fallback.justice,
        historical: Boolean(fallback.historical),
        canonical: Boolean(fallback.canonical)
      });
      return;
    }
  }
  if (!action && !prop) {
    ui.toast('说点什么，或者点一张律师的卡片。', 'info', 2200);
    return;
  }
  S.selectedFile = null;
  renderSelectedFile();
  const input = qs('#story-input');
  if (input) input.value = '';
  sendTurn({
    text: action,
    justice: opts.justice || null,
    historical: Boolean(opts.historical),
    prop,
    oldBeat: S.beatIndex,
    appendPlayer: true,
    canonical: Boolean(opts.canonical)
  });
}

/* ══════════════════════════════════════════════════════════════
   render
   ══════════════════════════════════════════════════════════════ */

function focusComposer() {
  if (!S.started || S.busy || S.ending || S.autoPlay) return;
  if (document.body.classList.contains('modal-open')) return;
  const screen = qs('#screen-story');
  if (!screen || !screen.classList.contains('is-active')) return;
  const loading = qs('#story-loading');
  if (loading && !loading.hidden) return;
  const input = qs('#story-input');
  if (!input || input.disabled) return;
  const active = document.activeElement;
  // The hidden key-gate input may still technically own focus after starting;
  // that must not block the composer. Only a visible modal field should win.
  if (active && active !== input && active.matches('input,textarea,select') && active.closest('#modal-root')) return;
  try { if (window.getSelection()?.toString()) return; } catch {}
  requestAnimationFrame(() => {
    try { input.focus({ preventScroll: true }); } catch { try { input.focus(); } catch {} }
  });
}

function historyName(id) {
  if (id === 'player') return S.lang === 'en' ? 'You' : '你';
  if (id === 'jensen') return S.lang === 'en' ? 'Jensen Huang' : '黄仁勋';
  return speakerName(id);
}

function renderHistory() {
  const list = qs('#history-list');
  if (!list) return;
  const oldTop = list.scrollTop;
  const nearBottom = list.scrollHeight - list.scrollTop - list.clientHeight < 30;
  const items = [];
  for (const t of S.transcript) {
    if (t.kind === 'player' && t.text) {
      items.push({ who: 'player', name: historyName('player'), text: t.text });
      continue;
    }
    if ((t.kind === 'opening' || t.kind === 'turn') && Array.isArray(t.blocks)) {
      for (const b of t.blocks) {
        if (b.type === 'dialogue' && b.text) {
          items.push({ who: b.speaker, name: historyName(b.speaker), text: b.text });
        }
      }
    }
  }
  const visible = items.slice(-40);
  const count = qs('#history-count');
  if (count) count.textContent = `LIVE · ${visible.length}`;
  list.innerHTML = visible.map((m) => {
    const cls = m.who === 'player' || m.who === 'jensen' ? ' is-you' : '';
    return `<div class="history-item${cls}"><b>${esc(m.name)}</b><p title="${esc(m.text)}">${esc(m.text)}</p></div>`;
  }).join('');
  const shouldPin = S.historyPinned || nearBottom;
  requestAnimationFrame(() => {
    if (!list.isConnected) return;
    if (shouldPin) list.scrollTop = list.scrollHeight;
    else list.scrollTop = oldTop;
  });
}

function renderAll() {
  renderHUD();
  renderWitnessSelf();
  renderSenators();
  renderSpeech();
  renderScene();
  renderAdvice();
  renderShelf();
  renderSelectedFile();
  renderHistory();
  focusComposer();
}

function renderHUD() {
  if (!qs('#screen-story')) return;
  const shown = S.beatIndex >= S.beats.length ? S.beats[S.beats.length - 1] : S.beats[Math.max(0, Math.min(S.beatIndex, S.beats.length - 1))];
  qs('#story-beat-num').textContent = S.lang === 'en' ? `Act ${shown.n}` : `第 ${shown.n} 幕`;
  qs('#story-beat-title').textContent = beatTitle(shown);
  qs('#story-beat-en').textContent = shown.en;
  const locked = Boolean(S.pack.locked);
  const demo = Boolean(S.demoMode);
  const storyScreen = qs('#screen-story');
  if (storyScreen) {
    storyScreen.classList.toggle('is-closed-door', locked);
    storyScreen.classList.toggle('is-demo', demo);
  }
  const demoBanner = qs('#demo-banner');
  if (demoBanner) {
    demoBanner.hidden = !demo;
    if (demo) {
      const dbTitle = qs('#demo-banner-title');
      const dbText = qs('#demo-banner-text');
      const dbBtn = qs('#demo-key-open');
      if (dbTitle) dbTitle.textContent = t('demoBannerTitle');
      if (dbText) dbText.textContent = t('demoBannerText');
      if (dbBtn) dbBtn.textContent = t('demoKeyCta');
    }
  }
  const live = qs('#story-live');
  if (live) live.textContent = S.pack.liveLabel || (S.lang === 'en' ? 'LIVE' : '直播');
  const date = qs('#story-date');
  if (date) date.textContent = S.pack.dateLabel || '';
  const clock = qs('#story-clock');
  if (clock) {
    if (S.pack.clock) {
      const idx = Math.max(0, Math.min(S.pack.clock.length - 1, S.sceneIndex));
      clock.textContent = S.pack.clock[idx];
      clock.title = S.lang === 'en' ? 'Closed session · approx. 3 hours' : '闭门会 · 约 3 小时';
    } else {
      const clockTurn = S.diverged
        ? Math.max(Number(S.state.turns) || 0, Math.min(24, S.sceneIndex * 2))
        : (S.sceneIndex >= S.scenes.length - 1 ? 24 : Math.min(24, S.sceneIndex * 2));
      const slot = hearingSlot(clockTurn);
      clock.textContent = slot.time;
      clock.title = slot.phase;
    }
  }
  qs('#story-fidelity').textContent = `${Math.round(S.state.fidelity)}%`;
  qs('#story-momentum').textContent = momentumLabel(S.state.momentum);
  qs('#story-file-count').textContent = String(S.unlocked.size);

  const mode = qs('#story-mode');
  const modeLabel = qs('#story-mode-label');
  if (mode && modeLabel) {
    if (demo) {
      mode.dataset.mode = 'demo';
      const progress = `${Math.min(S.scenes.length, S.sceneIndex + 1)}/${S.scenes.length}`;
      modeLabel.textContent = `${t('demoMode')} · ${progress}`;
    } else if (locked) {
      mode.dataset.mode = 'closed';
      const progress = `${Math.min(S.scenes.length, S.sceneIndex + 1)}/${S.scenes.length}`;
      modeLabel.textContent = `${S.lang === 'en' ? 'Closed reconstruction' : '闭门重构'} · ${progress}`;
    } else if (S.role !== 'jensen') {
      mode.dataset.mode = 'free';
      modeLabel.textContent = S.lang === 'en' ? 'Questioning' : '质询模式';
    } else if (S.canonicalMode && !S.diverged) {
      mode.dataset.mode = 'canonical';
      const progress = `${Math.min(S.scenes.length, S.sceneIndex + 1)}/${S.scenes.length}`;
      modeLabel.textContent = `${t('recordReplay')} · ${progress}${S.rejoined ? ` · ${t('rejoinedMode')}` : ''}`;
    } else {
      mode.dataset.mode = 'free';
      const turn = Number(S.state.turns || 0) + 1;
      modeLabel.textContent = S.extended
        ? (S.lang === 'en' ? `Extended hearing · round ${turn}` : `延长听证 · 第 ${turn} 轮`)
        : (S.lang === 'en' ? `Free play · round ${turn}` : `自由发挥 · 第 ${turn} 轮`);
    }
  }

  const rejoin = qs('#story-rejoin');
  if (rejoin) {
    const show = canRejoin();
    rejoin.hidden = !show;
    rejoin.disabled = S.busy;
    rejoin.title = show ? (S.lang === 'en' ? `Rejoin the scripted record at scene ${rejoinTargetIndex() + 1}` : `从第 ${rejoinTargetIndex() + 1} 幕继续固定脚本`) : '';
  }

  const warnings = qs('#story-warnings');
  const warningCount = qs('#story-warning-count');
  if (warnings && warningCount) {
    const n = Number(S.state.outbursts || 0);
    warnings.hidden = (!demo && locked) || n <= 0;
    warningCount.textContent = `${n}/5`;
    const pips = qs('#story-warning-pips');
    if (pips) pips.innerHTML = Array.from({ length: 5 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
    warnings.title = S.lang === 'en' ? 'Warnings accumulate; the fifth opens contempt proceedings' : '累计警告；第 5 次将启动藐视国会程序';
  }

  const auto = qs('#story-autoplay');
  if (auto) {
    auto.hidden = demo || S.role !== 'jensen' || S.diverged;
    auto.disabled = S.diverged || Boolean(S.ending);
    auto.textContent = S.autoPlay ? t('pause') : t('autoplay');
    auto.classList.toggle('is-on', S.autoPlay);
    auto.setAttribute('aria-pressed', String(S.autoPlay));
  }

  const label = qs('#story-input-label');
  const storyInput = qs('#story-input');
  const send = qs('#story-send');
  if (label) label.textContent = demo
    ? t(S.pack.locked ? 'demoInputLabelClosed' : 'demoInputLabel')
    : (locked
      ? (S.lang === 'en' ? 'Closed record' : '闭门记录')
      : (S.diverged ? (S.lang === 'en' ? 'Free play' : '自由发挥') : t('inputLabel')));
  if (storyInput) {
    storyInput.placeholder = demo
      ? t('demoInputPlaceholder')
      : (locked
        ? t('placeholderClosed')
        : (S.diverged
          ? t('placeholderFree')
          : (S.rejoined ? t('placeholderRejoined') : t('placeholderCanonical'))));
    storyInput.disabled = S.busy || Boolean(S.ending) || locked || demo;
  }
  if (send) {
    send.disabled = S.busy || Boolean(S.ending) || (!demo && locked);
    if (demo) {
      send.textContent = S.demoBranch ? t('demoNext') : t('send');
      send.title = S.demoBranch ? t('demoBranch') : t('demoSendHint');
    } else {
      send.textContent = t('send');
      send.title = '';
    }
  }
  paintHealth();
}

function renderSenators() {
  const row = qs('#senator-row');
  if (!row) return;
  row.classList.toggle('is-outburst', Boolean(S.lastOutburst));
  const ids = [...S.senatorRow];
  if (S.role === 'senator' && !ids.includes(S.playerId)) ids.splice(2, 0, S.playerId);
  const active = S.lastSpeaker && S.lastSpeaker !== 'jensen' && S.lastSpeaker !== 'player' ? S.lastSpeaker : null;
  if (active && CHARACTERS[active] && !ids.includes(active)) ids.push(active);
  if (active) {
    // The speaker grows and moves to the middle of the line, so no side
    // panel ever covers the person currently asking the question.
    const others = ids.filter((id) => id !== active);
    const mid = Math.floor(others.length / 2);
    ids.splice(0, ids.length, ...others.slice(0, mid), active, ...others.slice(mid));
  }
  row.innerHTML = ids.map((id) => {
    const c = CHARACTERS[id];
    if (!c) return '';
    const isActive = id === active;
    const expr = isActive ? activeExpression() : seatExpression(id);
    return `<div class="senator ${isActive ? 'is-active is-speaking-glow' : ''}" data-senator-seat="${id}" data-expression="${expr}">
      <div class="portrait portrait--${c.party}">${renderPortrait(c, { expression: expr })}</div>
      <div class="senator-name">${esc(c.name)}</div>
    </div>`;
  }).join('');
  if (active) {
    const el = row.querySelector(`[data-senator-seat="${active}"]`);
    if (el && window.innerWidth <= 820) {
      row.scrollLeft = Math.max(0, el.offsetLeft - row.clientWidth / 2 + el.offsetWidth / 2);
    }
  }
}

function renderSpeech() {
  const node = qs('#speech-bubble');
  if (!node) return;
  const d = S.lastDialogue;
  if (!d || !d.text) {
    node.hidden = true;
    const r = qs('#speech-reaction');
    if (r) r.hidden = true;
    return;
  }
  node.hidden = false;
  const reactionNode = qs('#speech-reaction');
  if (reactionNode) {
    reactionNode.hidden = !S.lastReaction;
    const tone = expressionLabel(S.lastOutburst ? 'angry' : 'concerned');
    reactionNode.innerHTML = S.lastReaction
      ? `<b>${t('reaction')}${S.lastReactionName ? ` · ${esc(S.lastReactionName)}` : ''} · ${tone}</b><span>${esc(S.lastReaction)}</span>`
      : '';
  }
  const isYou = S.role === 'jensen'
    ? (d.speaker === 'jensen' || d.speaker === 'player')
    : (d.speaker === 'player' || d.speaker === S.playerId);
  node.classList.toggle('is-you', isYou);
  node.classList.toggle('is-question', !isYou);
  qs('#speech-name').textContent = isYou
    ? (S.lang === 'en' ? `You · ${playerName()}` : `你 · ${playerName()}`)
    : `${speakerName(d.speaker)} · ${speakerRole(d.speaker) || '参议员'}`;
  qs('#speech-text').textContent = d.text;
}

function renderScene() {
  const node = qs('#scene-text');
  if (!node) return;
  const sceneLabel = qs('.scene-label');
  if (sceneLabel) sceneLabel.textContent = S.pack.locked ? S.pack.meta.sceneLabel : t('sceneLabel');
  const statement = qs('#scene-statement');
  if (statement) {
    statement.hidden = !S.pack.meta?.quote;
    statement.textContent = S.lang === 'en' ? 'Written statement' : '书面声明';
  }
  const recordBtn = qs('#scene-record');
  if (recordBtn) {
    const scene = S.scenes[S.sceneIndex];
    recordBtn.hidden = !recordsFor(S.hearingId, scene?.id).length;
    recordBtn.textContent = S.lang === 'en' ? 'Public record' : '公开记录';
  }
  const text = S.narration.slice(-2).join(' ').trim() || currentBeat().scene || '';
  node.textContent = text.length > 320 ? text.slice(0, 318) + '…' : text;
}

function demoLawyerLabel(option) {
  if (!option.canonical) return option.label || '';
  const detail = String(option.label || '')
    .replace(/^按(公开)?记录\s*·\s*/, '')
    .replace(/^On the (public )?record\s*·\s*/, '')
    .trim();
  const base = t(S.pack.locked ? 'demoDefaultClosed' : 'demoDefault');
  return detail ? `${base} · ${detail}` : base;
}

function renderDemoAdvice(wrap, hint) {
  const input = qs('#story-input');
  const send = qs('#story-send');
  if (input) input.disabled = true;
  if (send) {
    send.disabled = S.busy || Boolean(S.ending);
    send.textContent = S.demoBranch ? t('demoNext') : t('send');
    send.title = S.demoBranch ? t('demoBranch') : t('demoSendHint');
  }
  if (hint) hint.textContent = S.demoBranch ? t('demoBranch') : t(S.pack.locked ? 'demoAdviceHintClosed' : 'demoAdviceHint');
  const h = S.pack;
  const scene = h.scenes[S.sceneIndex];
  if (!scene) {
    wrap.innerHTML = `<div class="advice-empty">${t('adviceEmpty')}</div>`;
    return;
  }
  if (S.demoBranch) {
    wrap.innerHTML = `<div class="advice-section-label">${t('demoBranch')}</div>
      <button class="advice-card demo-next" type="button" data-demo-next>
        <div class="advice-headline"><div class="advice-copy"><div class="advice-name"><b>${t('demoNext')}</b></div><div class="advice-label">${t('demoBannerTitle')}</div></div><div class="advice-warn">→</div></div>
        <div class="advice-text">${t('demoBranchKey')}</div>
      </button>
      <button class="advice-card demo-next" type="button" data-demo-key>
        <div class="advice-copy"><div class="advice-name"><b>${t('demoKeyCta')}</b></div><div class="advice-label">KEY</div></div>
        <div class="advice-text">${t('demoKeyLead')}</div>
      </button>`;
    wrap.scrollTop = 0;
    return;
  }
  const lawyers = lawyerOptions(scene, S.lang);
  const inner = innerOptions(scene, S.hearingId, S.sceneIndex, S.lang);
  const lawyerCards = lawyers.map((x, i) => {
    const j = JUSTICES[x.justice];
    return `<button class="advice-card${x.canonical ? ' is-canonical' : ''}" type="button" data-demo-choice="lawyer:${i}">
      <div class="advice-headline">
        <div class="justice-portrait"><div class="portrait portrait--J">${j ? renderPortrait(j, { expression: x.canonical ? 'determined' : 'concerned' }) : ''}</div></div>
        <div class="advice-copy">
          <div class="advice-name"><b>${esc(j?.name || 'Counsel')}</b>${S.lang === 'en' ? '' : `<span>${esc(j?.cn || '')}</span>`}</div>
          <div class="advice-label">${esc(demoLawyerLabel(x))}</div>
        </div>
      </div>
      <div class="advice-text">${esc(x.text || '')}</div>
    </button>`;
  }).join('');
  const innerCards = inner.map((x, i) => `<button class="advice-card is-inner" type="button" data-demo-choice="inner:${i}">
    <div class="advice-headline">
      <div class="advice-copy">
        <div class="advice-name"><b>${t('demoInner')}</b><span>${esc(kindLabel(x.kind, S.lang))}</span></div>
        <div class="advice-label">${t('demoInnerHint')}</div>
      </div>
      <div class="advice-warn">⚠</div>
    </div>
    <div class="advice-text">“${esc(x.text)}”</div>
  </button>`).join('');
  wrap.innerHTML = `<div class="advice-section-label">${t('demoLawyer')}</div>${lawyerCards}
    <div class="advice-section-label is-inner">${t('demoInner')}</div>${innerCards}`;
  wrap.scrollTop = 0;
}

function renderAdvice() {
  const wrap = qs('#advice-list');
  if (!wrap) return;
  wrap.classList.toggle('demo-advice', Boolean(S.demoMode));
  const hint = qs('#advice-hint');
  if (S.demoMode) { renderDemoAdvice(wrap, hint); return; }
  if (hint) hint.textContent = S.pack.locked
    ? t('adviceHintClosed')
    : (S.counselReaction
      ? (S.lang === 'en' ? 'Damage control first · then answer' : '先处理刚才的出格 · 再回答')
      : (S.role !== 'jensen'
        ? t('questioningMode')
        : (S.diverged ? t('adviceHintFree')
          : (S.rejoined ? t('adviceHintRejoined') : t('adviceHint')))));
  const input = qs('#story-input');
  const send = qs('#story-send');
  if (input) input.disabled = S.busy || Boolean(S.ending) || S.pack.locked;
  if (send) send.disabled = S.busy || Boolean(S.ending) || S.pack.locked;
  if (S.ending) {
    wrap.innerHTML = `<div class="advice-empty">${t('adviceOver')}</div>`;
    return;
  }
  if (S.busy) {
    wrap.innerHTML = `<div class="advice-empty">${t('adviceBusy')}</div>`;
    return;
  }
  if (!S.suggestions.length) {
    wrap.innerHTML = `<div class="advice-empty">${t('adviceEmpty')}</div>`;
    return;
  }
  const reaction = S.counselReaction && JUSTICES[S.counselReaction.justice]
    ? (() => {
        const r = S.counselReaction;
        const j = JUSTICES[r.justice];
        return `<div class="advice-reaction" id="advice-reaction" role="status">
          <div class="justice-portrait"><div class="portrait portrait--J">${renderPortrait(j, { expression: 'concerned' })}</div></div>
          <div class="ar-copy">
            <div class="ar-kicker"><span>${esc(t('counselReaction'))}</span> · <b>${esc(j.name)}</b><em>${esc(r.label || '')}</em></div>
            <p>${esc(r.text || '')}</p>
          </div>
        </div>`;
      })()
    : '';
  const closedNote = S.pack.locked
    ? `<div class="advice-locked-note">${esc(t('adviceLockedNote'))}</div>`
    : '';
  wrap.innerHTML = reaction + closedNote + S.suggestions.map((x, i) => {
    const j = JUSTICES[x.justice];
    if (!j) return '';
    const hist = x.historical ? ' is-historical' : '';
    const canonical = x.canonical ? ' is-canonical' : '';
    const meta = S.pack.locked ? t('adviceClosed') : (x.canonical ? t('adviceDefault') : t('adviceFree'));
    const label = String(x.label || '建议').replace(/^按记录\s*·\s*/, '');
    return `<button class="advice-card${hist}${canonical}" type="button" data-advice-index="${i}">
      <div class="advice-headline">
        <div class="justice-portrait"><div class="portrait portrait--J">${renderPortrait(j, { expression: x.historical || x.canonical ? 'determined' : 'concerned' })}</div></div>
        <div class="advice-copy">
          <div class="advice-name"><b>${esc(j.name)}</b>${S.lang === 'en' ? '' : `<span>${esc(j.cn)}</span>`}</div>
          <div class="advice-label">${meta} · ${esc(label)}</div>
        </div>
      </div>
      <div class="advice-text">${esc(x.text)}</div>
      ${x.canonical && !S.pack.locked ? `<div class="advice-default">${t('adviceDefaultNote')}</div>` : ''}
    </button>`;
  }).join('');
  qsa('[data-advice-index]', wrap).forEach((card) => {
    card.addEventListener('click', () => {
      const x = S.suggestions[Number(card.dataset.adviceIndex)];
      if (!x) return;
      act(x.text, { justice: x.justice, historical: x.historical, canonical: Boolean(x.canonical) });
    });
  });
}

function renderShelf() {
  const wrap = qs('#shelf-files');
  if (!wrap) return;
  const beat = currentBeat();
  let ids = (beat.files || []).filter((id) => S.unlocked.has(id) && STORY_FILES[id]);
  if (!ids.length) ids = [...S.unlocked].filter((id) => STORY_FILES[id]).slice(-5);
  ids = ids.slice(0, 6);
  if (!ids.length) {
    wrap.innerHTML = `<div class="shelf-empty">${t('shelfEmpty')}</div>`;
    return;
  }
  wrap.innerHTML = ids.map((id) => {
    const f = STORY_FILES[id];
    return `<button class="shelf-file" type="button" data-shelf-file="${id}">
      <span class="sf-no">${esc(f.fileNo)} · ${esc(fileFolderName(f.folder))}</span>
      <span class="sf-title">${esc(fileLabel(f))}</span>
    </button>`;
  }).join('');
  qsa('[data-shelf-file]', wrap).forEach((btn) => btn.addEventListener('click', () => openFile(btn.dataset.shelfFile)));
}

function renderSelectedFile() {
  const node = qs('#story-selected-file');
  if (!node) return;
  if (!S.selectedFile || !STORY_FILES[S.selectedFile]) {
    node.hidden = true;
    node.innerHTML = '';
    return;
  }
  const f = STORY_FILES[S.selectedFile];
  node.hidden = false;
  node.innerHTML = `<span>${S.lang === 'en' ? 'Cited' : '引用'}：${esc(f.fileNo)}《${esc(fileLabel(f))}》</span><button type="button" aria-label="取消引用">×</button>`;
  node.querySelector('button')?.addEventListener('click', () => {
    S.selectedFile = null;
    renderSelectedFile();
  });
}

function blockHTML(b) {
  if (b.type === 'dialogue') {
    return `<div class="story-quote"><b>${esc(speakerName(b.speaker))}</b><p>${esc(b.text)}</p></div>`;
  }
  return `<p class="story-p">${esc(b.text)}</p>`;
}

function openRecord() {
  const en = S.lang === 'en';
  if (!S.transcript.length) {
    ui.openModal({
      title: en ? 'Hearing record' : '听证实录',
      subtitle: en ? 'THE RECORD · nothing yet' : 'THE RECORD · 还没有内容',
      body: `<div class="prop-empty">${en ? 'The clerk has not started the record yet.' : '书记员还没有开始记录。'}</div>`,
      className: 'modal--narrow'
    });
    return;
  }
  let html = '';
  for (const t of S.transcript) {
    if (t.kind === 'player') {
      const src = t.justice
        ? (en ? `From ${JUSTICES[t.justice]?.name || 'counsel'}'s advice` : `取自 ${JUSTICES[t.justice]?.name || '律师'} 的建议`)
        : (en ? 'Free play' : '自由发挥');
      html += `<div class="story-player-action"><b>${en ? 'You' : '你'} · ${esc(src)}${t.historical ? (en ? ' · on the record' : ' · 按记录') : ''}</b>${esc(t.text)}</div>`;
      continue;
    }
    if (t.kind === 'error') {
      html += `<div class="record-entry"><div class="record-marker">${en ? 'RECORD INTERRUPTED' : '记录中断'}</div><p class="story-p">${esc(t.text)}</p></div>`;
      continue;
    }
    const marker = t.kind === 'opening'
      ? `${en ? 'Opening' : '开场'} · ${esc(en ? beatTitle(t.beat) : t.beat.title)}`
      : (en
        ? `Act ${t.beat.n} · ${esc(beatTitle(t.beat))} / ${esc(beatDateLabel(t.beat))}`
        : `第 ${t.beat.n} 幕 · ${esc(t.beat.title)} / ${esc(t.beat.dateLabel)}`);
    html += `<div class="record-entry"><div class="record-marker">${marker}</div>`;
    for (const b of t.blocks || []) html += blockHTML(b);
    html += '</div>';
  }
  ui.openModal({
    title: en ? 'Hearing record' : '听证实录',
    subtitle: en ? 'THE FULL RECORD · every exchange, not just the current question' : 'THE FULL RECORD · 主画面只保留当前问题，这里是全部往来',
    body: `<div class="record-scroll">${html}</div>`,
    headRight: '<span class="tag tag--gold">FULL RECORD</span>',
    onMount(modal) { modal.style.width = 'min(880px, 100%)'; }
  });
}

function beatDateLabel(beat) {
  if (!beat) return '';
  if (S.lang !== 'en') return beat.dateLabel || '';
  if (beat.dateEn) return beat.dateEn;
  const part = /下午/.test(beat.dateLabel) ? 'Afternoon' : /傍晚/.test(beat.dateLabel) ? 'Evening' : 'Morning';
  return `December 4 · ${part}`;
}

/* ══════════════════════════════════════════════════════════════
   props / files
   ══════════════════════════════════════════════════════════════ */
function openFiles() {
  if (!S.unlocked.size) {
    ui.openModal({
      title: S.lang === 'en' ? 'Files' : '卷宗',
      subtitle: S.lang === 'en' ? 'PROPS · no files unlocked' : 'PROPS · 还没有解锁文件',
      body: S.lang === 'en' ? '<div class="prop-empty">The clerk has not put any files on your table yet.<br /><br />Advance the hearing and the archive will fill in.</div>' : `<div class="prop-empty">书记员还没有把文件放到你桌上。<br /><br />先在听证中往前推进，卷宗会一页页出现。</div>`,
      className: 'modal--narrow'
    });
    return;
  }
  const ids = [...S.unlocked].filter((id) => STORY_FILES[id]);
  let folder = FILE_FOLDERS.find((f) => ids.some((id) => STORY_FILES[id].folder === f)) || FILE_FOLDERS[0];
  const body = document.createElement('div');
  body.className = 'prop-layout';
  const folders = document.createElement('div');
  folders.className = 'prop-folders';
  const grid = document.createElement('div');
  grid.className = 'prop-grid';
  body.append(folders, grid);

  const render = () => {
    folders.innerHTML = FILE_FOLDERS.map((f) => {
      const count = ids.filter((id) => STORY_FILES[id].folder === f).length;
      return `<button type="button" class="prop-folder ${f === folder ? 'is-active' : ''}" data-folder="${esc(f)}"><span>${esc(fileFolderName(f))}</span><b>${count}</b></button>`;
    }).join('');
    const list = ids.filter((id) => STORY_FILES[id].folder === folder);
    grid.innerHTML = list.length ? list.map((id) => {
      const f = STORY_FILES[id];
      const e = fileEvidence(id);
      return `<button type="button" class="prop-card" data-file="${id}">
        <div class="prop-no">${esc(f.fileNo)} · ${esc(fileFolderName(f.folder))}</div>
        <b>${esc(fileLabel(f))}</b>
        <p>${esc(S.lang === 'en' ? (EVIDENCE_SUMMARY_EN[e?.id] || e?.summary || f.note || '') : (e?.summary || f.note || ''))}</p>
        <span class="prop-stamp">${esc(f.stamp || '')}</span>
      </button>`;
    }).join('') : `<div class="prop-empty" style="grid-column:1/-1">${S.lang === 'en' ? 'This folder is empty.' : '这个文件夹还是空的。'}</div>`;
    qsa('[data-folder]', folders).forEach((btn) => btn.addEventListener('click', () => { folder = btn.dataset.folder; render(); }));
    qsa('[data-file]', grid).forEach((btn) => btn.addEventListener('click', () => openFile(btn.dataset.file)));
  };
  render();
  ui.openModal({
    title: S.lang === 'en' ? 'Files' : '卷宗',
    subtitle: S.lang === 'en' ? 'PROPS & FILES · background facts live in the archive' : 'PROPS & FILES · 背景事实只在文件里，叙事不替你念完',
    body,
    headRight: `<span class="tag tag--gold">${ids.length} FILES</span>`,
    onMount(modal) { modal.style.width = 'min(1040px, 100%)'; },
    onClose() { setTimeout(focusComposer, 0); }
  });
}

function openFile(id) {
  try { audio.sfx('paper'); } catch {}
  const f = STORY_FILES[id];
  const e = fileEvidence(id);
  if (!f || !e) return;
  const body = document.createElement('div');
  body.className = 'story-doc';
  body.innerHTML = `
    <div class="story-doc-head">
      <div><span>UNITED STATES SENATE · COMMITTEE ON BANKING</span><b>${esc(fileFolderName(f.folder))}</b></div>
      <div class="story-doc-stamp">${esc(f.stamp || 'CONFIDENTIAL')}</div>
    </div>
    <h3>${esc(f.fileNo)} · ${esc(fileLabel(f))}</h3>
    <div class="doc-en">${esc(e.en)} · ${esc(e.date)}</div>
    <div class="doc-body">${esc(S.lang === 'en' ? (EVIDENCE_DETAIL_EN[e.id] || e.detail) : e.detail)}</div>
    ${e.quote ? `<div class="doc-quote">${esc(e.quote)}</div>` : ''}
    <div class="doc-source">SOURCE：${esc(e.source)}<br />${S.lang === 'en' ? 'In-game text is dramatized; see Sources for the public reporting.' : '游戏内为戏剧化演绎；公开报道原文见「资料来源」。'}</div>
    <div class="doc-actions">
      <button class="btn btn-primary" type="button" id="doc-cite">${S.lang === 'en' ? 'Cite in response' : '引用到发言'}</button>
      <button class="btn" type="button" id="doc-back">${S.lang === 'en' ? 'Back to files' : '返回卷宗'}</button>
    </div>`;
  ui.openModal({
    title: S.lang === 'en' ? 'A document' : '一份卷宗',
    subtitle: S.lang === 'en' ? 'ON THE RECORD · read it, or put it on the table' : 'ON THE RECORD · 你可以读它，也可以把它放在桌上',
    body,
    className: 'modal--narrow',
    onClose() { setTimeout(focusComposer, 0); },
    onMount(modal, close) {
      modal.style.width = 'min(760px, 100%)';
      body.querySelector('#doc-cite')?.addEventListener('click', () => {
        S.selectedFile = id;
        close();
        renderSelectedFile();
        ui.toast(S.lang === 'en' ? `Cited ${f.fileNo}. Now write your response.` : `已引用《${f.fileNo} ${f.label}》。现在写下你要说的话。`, 'good', 3200);
        qs('#story-input')?.focus();
      });
      body.querySelector('#doc-back')?.addEventListener('click', () => { close(); openFiles(); });
    }
  });
}

/* ══════════════════════════════════════════════════════════════
   role picker / settings / log / dossier / sources
   ══════════════════════════════════════════════════════════════ */
function openSenatorPicker() {
  const body = document.createElement('div');
  body.innerHTML = `<div class="role-picker">${PLAYABLE_SENATORS.map((id) => {
    const c = CHARACTERS[id];
    return `<button class="role-pick-card" type="button" data-pick-senator="${id}">
      <div class="portrait portrait--${c.party}">${renderPortrait(c, { expression: 'determined' })}</div>
      <b>${esc(c.name)}</b><span>${esc(c.state)} · ${esc(partyLabelFor(c.party))}</span>
      <em>${esc(c.tags.slice(0, 3).join(' · '))}</em>
    </button>`;
  }).join('')}</div>`;
  ui.openModal({
    title: S.lang === 'en' ? 'Choose your senator' : '选择你的参议员',
    subtitle: S.lang === 'en' ? '8 real senators · different questioning styles · each changes the narrative tone' : '8 位真实参议员 · 不同质询风格 · 都会影响叙事语气',
    body,
    headRight: '<span class="tag tag--gold">REAL NAMES</span>',
    onMount(modal, close) {
      modal.style.width = 'min(980px, 100%)';
      qsa('[data-pick-senator]', body).forEach((btn) => btn.addEventListener('click', () => {
        close();
        startStory('senator', btn.dataset.pickSenator);
      }));
    }
  });
}

async function openSettings(forceKey = false) {
  if (S.demoMode) { openDemoKey(); return; }
  await refreshHealth(true);
  const en = S.lang === 'en';
  const s = loadSettings();
  const configured = aiConfigured();
  const body = `
    <div class="story-settings-note">
      ${languageSelectHTML(getLang())}
    </div>
    <div class="story-settings-grid">
      <div>
        <div class="story-settings-note">
          <b>${en ? 'Free play uses DeepSeek; the record replay does not call the model.' : '自由发挥需要 DeepSeek；记录重演默认路径不调用模型。'}</b><br />
          ${en ? 'Status' : '当前状态'}：<b>${configured ? (en ? 'Connected' : '已连接') : (en ? 'Not connected' : '未连接')}</b><br />
          ${en ? 'Key source' : 'Key 来源'}：<b>${esc(S.health?.key_source === 'dsh-credentials' ? (en ? 'Local DSH credential' : 'DSH 本地凭据') : S.health?.key_source === 'env' ? (en ? 'Server environment' : '服务端环境变量') : s.apiKey ? (en ? 'Browser local' : '浏览器本地') : (en ? 'Not configured' : '未配置'))}</b><br />
          ${en ? 'Version' : '版本'}：<b>v${esc(S.health?.version || '—')}</b><br />
          ${en ? 'The server key never reaches the browser; a local key is used only for this browser’s proxy requests.' : '服务端 Key 不会发送到浏览器；本地 Key 只用于本机代理请求。'}
        </div>
        <div class="field">
          <label>${en ? 'Local API key' : '本地 API Key'} <small>OPTIONAL OVERRIDE</small></label>
          <input id="story-key" type="password" autocomplete="off" spellcheck="false" placeholder="${S.health?.server_key ? (en ? 'Server key configured (leave blank)' : '服务端已配置（可留空）') : 'sk-...'}" />
          <div class="hint">${en ? 'Leave blank if the server key is configured. Clear it on a shared computer.' : '如果服务端已配置，留空即可。公共电脑请用后清除。'}</div>
        </div>
        <div class="story-settings-actions">
          <button class="btn" type="button" id="story-test">${en ? 'Test connection' : '测试连接'}</button>
          <button class="btn btn-primary" type="button" id="story-save">${en ? 'Save' : '保存'}</button>
          <button class="btn btn-ghost" type="button" id="story-clear-key">${en ? 'Clear local key' : '清除本地 Key'}</button>
        </div>
        <div class="story-test" id="story-test-result"></div>
      </div>
      <div>
        <div class="story-settings-note">
          <b>${en ? 'Model' : '模型'}</b>：deepseek-chat / deepseek-flash（${en ? 'narrative, not reasoner' : '叙事生成，非 reasoner 深度思考'}）<br />
          ${en ? 'Semantic judge' : '语义裁判'}：deepseek-chat（${en ? 'fast classification, not reasoner' : '快速判定，非 reasoner'}）<br />
          ${en ? 'Each turn: 3–4 short narrative blocks + 3 counsel suggestions + state changes.' : '每轮生成：3–4 段短叙事 + 3 条律师建议 + 状态变化。'}<br />
          ${en ? 'The server records the full prompt, raw output and normalized result for audit.' : '服务端会记录完整提示词、原始输出和归一化结果，方便倒查逻辑。'}
        </div>
        <div class="switch-row">
          <div class="switch-text"><b>${en ? 'Mute' : '静音'}</b><span>${en ? 'Turn off synthesized BGM and gavel sounds.' : '关闭合成 BGM 与法槌音效。'}</span></div>
          <label class="switch"><input id="story-muted" type="checkbox" ${s.muted ? 'checked' : ''} /><i></i></label>
        </div>
        <div class="story-settings-actions">
          <button class="btn btn-ghost" type="button" id="story-open-dossier">${en ? 'Cast & Counsel' : '人物档案'}</button>
          <button class="btn btn-ghost" type="button" id="story-open-sources">${en ? 'Sources' : '资料来源'}</button>
          <a class="btn btn-ghost" href="classic.html">${en ? 'Classic testimony' : '经典证词模式'}</a>
        </div>
        <div class="story-test" style="margin-top:12px">${en ? 'Server log directory' : '服务端日志目录'}：<code>logs/sessions/</code></div>
      </div>
    </div>`;
  ui.openModal({
    title: forceKey ? (S.lang === 'en' ? 'DeepSeek connection required' : '需要 DeepSeek 连接') : (S.lang === 'en' ? 'Settings' : '设置'),
    subtitle: forceKey ? 'NARRATIVE MODE REQUIRES A LIVE MODEL' : 'CONFIG · NARRATIVE MODE',
    body,
    onMount(modal, close) {
      modal.style.width = 'min(900px, 100%)';
      const input = modal.querySelector('#story-key');
      const testEl = modal.querySelector('#story-test-result');
      const muted = modal.querySelector('#story-muted');
      modal.querySelector('#story-test')?.addEventListener('click', async () => {
        const incoming = input.value.trim();
        if (incoming) saveSettings({ apiKey: incoming });
        testEl.className = 'story-test';
        testEl.textContent = en ? 'Connecting to DeepSeek…' : '正在连接 DeepSeek…';
        try {
          const r = await testModelKey();
          testEl.className = 'story-test ok';
          testEl.textContent = en ? `Connected · ${r.latency_ms || '?'}ms · ${r.model || ''} · ${String(r.content || '').slice(0, 30)}` : `连接成功 · ${r.latency_ms || '?'}ms · ${r.model || ''} · ${String(r.content || '').slice(0, 30)}`;
          await refreshHealth(true);
        } catch (err) {
          testEl.className = 'story-test bad';
          testEl.textContent = en ? `Connection failed: ${err.message}` : `连接失败：${err.message}`;
        }
      });
      modal.querySelector('#story-save')?.addEventListener('click', async () => {
        const incoming = input.value.trim();
        const langSel = modal.querySelector('#story-lang');
        if (langSel && langSel.value !== getLang()) {
          saveSettings({ lang: langSel.value });
          setLang(langSel.value);
          return;
        }
        const patch = { muted: muted.checked };
        if (incoming) patch.apiKey = incoming;
        saveSettings(patch);
        audio.setMuted(muted.checked);
        await refreshHealth(true);
        ui.toast(S.lang === 'en' ? 'Settings saved.' : '设置已保存。', 'good', 1800);
        close();
      });
      modal.querySelector('#story-clear-key')?.addEventListener('click', async () => {
        saveSettings({ apiKey: '' });
        input.value = '';
        testEl.className = 'story-test';
        testEl.textContent = en ? 'Local key cleared. A server key, if present, is still available.' : '本地 Key 已清除。服务端 Key（如果有）仍然可用。';
        await refreshHealth(true);
      });
      modal.querySelector('#story-open-dossier')?.addEventListener('click', () => { close(); openDossier(); });
      modal.querySelector('#story-open-sources')?.addEventListener('click', () => { close(); openSources(); });
    }
  });
}

function openPublicRecord() {
  const en = S.lang === 'en';
  const scene = S.scenes[S.sceneIndex];
  const records = recordsFor(S.hearingId, scene?.id);
  const note = HEARING_RECORD_NOTE[S.hearingId] || HEARING_RECORD_NOTE['1204'];
  const full = FULL_RECORD_LINKS[S.hearingId];
  const body = `
    <div class="record-scene-head">
      <div><b>${en ? 'PUBLIC RECORD' : '公开记录'}</b><span>${esc(scene?.id || '—')} · ${en ? 'verified anchors' : '已核对锚点'} ${records.length}</span></div>
      <span class="tag tag--gold">${records.length} SOURCES</span>
    </div>
    <div class="record-scene-note">${esc(en ? note.en : note.zh)}</div>
    <div class="public-record-list">
      ${records.length ? records.map((r) => `
        <article class="public-record-item is-${esc(r.kind)}">
          <div class="pr-head"><span class="pr-kind">${esc(recordKindLabel(r.kind, S.lang))}</span><span class="pr-date">${esc(r.date)}</span></div>
          <blockquote>${esc(en ? r.en : r.zh)}</blockquote>
          <div class="pr-venue">${esc(en ? r.venueEn : r.venueZh)}</div>
          <div class="pr-source">${esc(r.source)} · <a href="${esc(r.url)}" target="_blank" rel="noopener">${en ? 'Open source' : '打开来源'} ↗</a></div>
          <p class="pr-note">${esc(en ? r.noteEn : r.noteZh)}</p>
        </article>`).join('') : `<div class="prop-empty">${en ? 'No public-record anchor for this scene yet.' : '这一幕还没有登记公开记录锚点。'}</div>`}
    </div>
    <div class="record-recon">${en
      ? 'Everything not listed above is dramatization. Chinese quotations are in-game translations; the English source text controls. The December 10 in-room Q&A has no public transcript.'
      : '未列出的对话均为戏剧化演绎。中文引文为游戏内翻译，英文原句为准。12/10 闭门问答没有公开 transcript。'}${full ? ` <a href="${esc(full.url)}" target="_blank" rel="noopener">${esc(en ? full.labelEn : full.labelZh)} ↗</a>` : ''}</div>`;
  ui.openModal({
    title: en ? 'Public record behind this scene' : '本幕公开记录',
    subtitle: 'PUBLIC RECORD LEDGER · NOT A TRANSCRIPT',
    body,
    className: 'modal--narrow',
    onMount(modal) { modal.style.width = 'min(880px, 100%)'; }
  });
}

function openOpeningStatement() {
  const q = S.pack.meta?.quote;
  if (!q?.text) return;
  const en = S.lang === 'en';
  const body = `
    <div class="opening-quote">
      <div class="oq-mark" aria-hidden="true">“</div>
      <blockquote>${esc(q.text)}</blockquote>
      <div class="oq-source">${esc(q.source)}</div>
      <p class="oq-note">${esc(q.note)}</p>
    </div>
    <div class="story-settings-actions">
      <button class="btn btn-primary" type="button" data-close-statement>${en ? 'Back to the SCIF' : '返回闭门会'}</button>
    </div>`;
  ui.openModal({
    title: en ? 'Written opening statement' : '书面开场陈述',
    subtitle: 'HPSCI · DECEMBER 10, 2026 · PUBLIC RECORD',
    body,
    className: 'modal--narrow',
    onMount(modal, close) {
      modal.style.width = 'min(760px, 100%)';
      modal.querySelector('[data-close-statement]')?.addEventListener('click', close);
    }
  });
}

function openLog() {
  const en = S.lang === 'en';
  const entries = S.transcript.filter((t) => t.kind === 'player' || t.kind === 'turn' || t.kind === 'opening');
  const body = `
    <div class="story-settings-note">
      ${en ? 'Session' : '本局会话'}：<b>${esc(S.sessionId || (en ? 'not started' : '尚未开庭'))}</b><br />
      ${en ? 'Role' : '角色'}：<b>${esc(playerName())}</b> · ${en ? 'Historical line' : '历史线'} <b>${Math.round(S.state.fidelity)}%</b> · ${en ? 'Momentum' : '局势'} <b>${esc(momentumLabel(S.state.momentum))}</b><br />
      ${en
        ? 'The server writes each player action, the full prompt, the raw model output and the normalized result to JSONL. The Markdown file is the readable version.'
        : '服务端已把每一轮的玩家行动、完整提示词、AI 原始输出和引擎归一化结果写入 JSONL；Markdown 是可直接阅读的版本。'}
    </div>
    <div class="story-log-meta">
      <span class="tag tag--gold">${S.state.turns || 0} TURNS</span>
      <span class="tag">${S.unlocked.size} FILES</span>
      <span class="tag">${esc(aiLabel())}</span>
    </div>
    <div class="story-log-list">
      ${entries.length ? entries.slice(-10).map((t) => {
        if (t.kind === 'player') {
          return `<div class="log-turn"><div class="log-turn-head">${en ? 'Your action' : '你的行动'} <span>${esc(en ? beatTitle(t.beat) : (t.beat?.title || ''))}</span></div><p>${esc(t.text || '')}</p></div>`;
        }
        const firstNarration = (t.blocks || []).find((b) => b.type === 'narration')?.text || '';
        const label = t.kind === 'opening' ? (en ? 'Opening' : '开场') : (en ? `Act ${t.beat?.n || '?'}` : `第 ${t.beat?.n || '?'} 幕`);
        return `<div class="log-turn"><div class="log-turn-head">${label} <span>${esc(en ? beatTitle(t.beat) : (t.beat?.title || ''))}</span></div><p>${esc(firstNarration.slice(0, 220))}</p></div>`;
      }).join('') : `<div class="prop-empty">${en ? 'No hearing record yet.' : '还没有开庭记录。'}</div>`}
    </div>
    <div class="divider"></div>
    <div class="log-links">
      ${S.lastLog ? `<a class="btn" href="${S.lastLog.md}${accessSuffix()}" download>${en ? 'Download Markdown log' : '下载 Markdown 日志'}</a>
      <a class="btn" href="${S.lastLog.jsonl}${accessSuffix()}" download>${en ? 'Download JSONL audit log' : '下载 JSONL 审计日志'}</a>` : `<span class="story-test">${en ? 'A log is written after the hearing starts.' : '开庭后生成日志。'}</span>`}
    </div>
    ${S.lastLog ? `<div class="log-note">${en ? 'Server file' : '服务端文件'}：<code>${esc(S.lastLog.file)}</code><br />${en ? 'The log contains the full system/user prompt and raw model output; it never contains the API key.' : '日志包含完整 system/user prompt 与 raw model output；不包含 API Key。'}</div>` : ''}`;
  ui.openModal({
    title: en ? 'Hearing log' : '听证日志',
    subtitle: en ? 'AUDIT LOG · verify how each turn followed the character brief' : 'AUDIT LOG · 方便倒查每一轮叙事是否按人物设定推进',
    body,
    headRight: S.lastLog ? '<span class="tag tag--green">WRITTEN</span>' : '<span class="tag">NO LOG YET</span>',
    onMount(modal) { modal.style.width = 'min(860px, 100%)'; }
  });
}

function openDossier() {
  const en = S.lang === 'en';
  const chars = Object.values(CHARACTERS).sort((a, b) => a.order - b.order);
  const body = `
    <div class="story-settings-note">${en
      ? 'Real names and public roles. Character notes are based on public profiles, committee roles, and reporting on the December 3, 2026 hearing. Dialogue is fictional role-play. Full prompts: PERSONAS.md.'
      : '真实姓名与公开身份；人物分析基于公开形象、委员会角色与 2026-12-03 听证会报道。台词为游戏化虚构。完整提示词见 PERSONAS.md。'}</div>
    <div class="dossier-section-label">${en ? 'THE CAST' : '参议员与证人 / THE CAST'}</div>
    <div class="story-dossier-grid">
      ${chars.map((c) => {
        const anchor = RECORDS.find((r) => r.speaker === c.id && (r.kind === 'quote' || r.kind === 'aftermath'));
        return `<div class="story-dossier-card">
        <div class="portrait portrait--${c.party}">${renderPortrait(c, { expression: 'neutral' })}</div>
        <b>${esc(en ? (c.en || c.name) : c.name)}</b><span>${c.party === 'W' ? (en ? 'Witness' : '证人') : esc(c.state)} · ${esc(partyLabelFor(c.party))}</span>
        <em>${esc((en ? (CHARACTER_ANALYSIS_EN[c.id] || c.roleEn || c.analysis) : c.analysis || '').slice(0, 150))}…</em>
        ${anchor ? `<div class="dossier-anchor"><span>${en ? 'PUBLIC RECORD' : '公开记录'} · ${esc(anchor.date)}</span>“${esc((en ? anchor.en : anchor.zh).slice(0, 130))}…”</div>` : (c.quote ? `<div class="dossier-anchor"><span>${en ? 'PUBLIC PROFILE' : '公开人物资料'}</span>“${esc(c.quote.slice(0, 130))}…”</div>` : '')}
      </div>`;
      }).join('')}
    </div>
    <div class="dossier-section-label">${en ? 'DEFENSE COUNSEL (REAL PEOPLE, ROLE-PLAY)' : '辩护律师顾问席 / DEFENSE COUNSEL（真实人物，角色扮演）'}</div>
    <div class="story-dossier-grid">
      ${Object.values(JUSTICES).map((j) => `<div class="story-dossier-card">
        <div class="portrait portrait--J">${renderPortrait(j, { expression: 'neutral' })}</div>
        <b>${esc(j.name)}</b><span>${esc(en ? (j.roleEn || j.role) : (j.cn + ' · ' + j.short))}</span>
        <em>${esc(((en ? j.roleEn : j.short) || '').slice(0, 60))}…</em>
      </div>`).join('')}
    </div>
    <div class="story-settings-note" style="margin-top:12px">${esc(en ? (STORY.benchDisclaimerEn || STORY.benchDisclaimer) : STORY.benchDisclaimer)}</div>`;
  ui.openModal({
    title: en ? 'Cast & Counsel' : '人物档案',
    subtitle: en ? 'CAST DOSSIER · real names, roles and counsel' : 'CAST DOSSIER · 真实姓名、人物性格与律师顾问',
    body,
    headRight: '<span class="tag tag--gold">REAL NAMES · SATIRE</span>',
    onMount(modal) { modal.style.width = 'min(1180px, 100%)'; }
  });
}

function openAboutBench() {
  const en = S.lang === 'en';
  const body = `
    <div class="story-settings-note">${esc(en ? (STORY.benchDisclaimerEn || STORY.benchDisclaimer) : STORY.benchDisclaimer)}</div>
    <div class="story-settings-note">
      ${en
        ? 'The bench is made up of the five defense lawyers reported to be advising Huang: Levy on congressional procedure, Brown on trial and crisis, Reisner on SEC/regulatory matters, Haag on national security and export controls, and Fischman on financial crime and records. Their in-game lines are fictional role-play, not their actual views; they do not decide the case. “On the record” marks the action matching the real hearing timeline.'
        : '顾问席由公开报道中黄仁勋的五位辩护律师组成：Levy 的国会调查程序、Brown 的庭审危机、Reisner 的 SEC/监管、Haag 的国安/出口管制、Fischman 的金融犯罪/记录。游戏中的台词与建议是虚构角色扮演，不代表他们本人观点；他们不会对本案作出裁决，只给当事人行动建议。标签“按记录”表示该行动对应真实听证会的历史走向。'}
    </div>
    <div class="story-dossier-grid">
      ${Object.values(JUSTICES).map((j) => `<div class="story-dossier-card">
        <div class="portrait portrait--J">${renderPortrait(j, { expression: 'neutral' })}</div>
        <b>${esc(j.name)}</b><span>${esc(en ? (j.roleEn || j.short) : (j.cn + ' · ' + j.short))}</span>
        <em>${esc(((en ? j.shortEn : j.persona) || '').slice(0, 72))}…</em>
      </div>`).join('')}
    </div>`;
  ui.openModal({
    title: en ? 'About counsel' : '关于律师顾问席',
    subtitle: 'ABOUT THE ADVISORY BENCH · ROLE-PLAY',
    body,
    onMount(modal) { modal.style.width = 'min(980px, 100%)'; }
  });
}

function openSources() {
  const en = S.lang === 'en';
  const body = `
    ${S.pack.locked ? `<div class="story-settings-note" style="border-color:rgba(216,87,74,.55)">
      <b>${en ? 'THIS EPISODE' : '本章节说明'}</b><br />${esc(S.pack.meta.sourceNote || '')}
    </div>` : ''}
    <div class="story-settings-note" style="border-color:rgba(216,87,74,.35)">
      <b>${en ? 'FACT vs FICTION' : '先看事实边界 / FACT vs FICTION'}</b><br />
      ${en
        ? `<b>Real:</b> the December 1 House closed-door interview (nearly 12 hours); the December 3 Senate Banking Committee hearing (about 3 hours); the December 4 release of the House transcript; 138 “I do not recall” and 122 “I don’t know”; Huang’s resignation and November 23 reinstatement; the real names and biographies of the five defense lawyers.<br />
           <b>Fictional:</b> the December 4 Senate “continuation” itself, player actions, in-game questions and dialogue, counsel advice, warnings/removal, endings. In the real world there was no December 4 continuation hearing.`
        : `<b>真实：</b>2026-12-01 众议院闭门访谈（近 12 小时）；2026-12-03 参议院银行委员会公开听证（约 3 小时）；2026-12-04 众议院闭门记录公开；138 次“I do not recall”、122 次“I don’t know”；黄仁勋辞职、特朗普发帖、董事会 11/23 复职；五位辩护律师的真实姓名与履历。<br />
           <b>虚构：</b>12/04 的黄仁勋参议院“续会”本身、玩家行动、游戏内提问与对白、律师建议、警告/清场后果、结局。真实世界在 12/4 没有这场续会；本作是架空推演。`}
    </div>
    <div class="story-settings-note" style="border-color:rgba(216,87,74,.35)">
      <b>${en ? 'Disclaimer' : '免责声明'}</b><br />${esc(en ? (STORY.disclaimerEn || STORY.disclaimer) : STORY.disclaimer)}
    </div>
    <div class="story-settings-note">${esc(en ? (STORY.historicalBaseEn || STORY.historicalBase) : STORY.historicalBase)}</div>
    <div class="dossier-section-label">${en ? 'PUBLIC REPORTING / SOURCES' : '公开报道 / SOURCES'}</div>
    <div class="source-list">
      ${SOURCES.map((s) => `<div class="source-item"><a href="${s.url}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a>${en ? `<p>${esc(s.noteEn || 'Public reporting; see the linked source.')}</p>` : `<p>${esc(s.note)}</p>`}</div>`).join('')}
    </div>
    <div class="dossier-section-label">${en ? 'DATES' : '日期说明'}</div>
    <div class="story-settings-note">
      ${en
        ? 'Real: the December 3 Senate hearing, the December 1 House interview, and the December 4 transcript release. The December 4 “continuation” in this game is alternate history, not a real hearing; player actions and AI consequences are fictional.'
        : '真实：12 月 3 日参议院公开听证、12 月 1 日众议院闭门访谈、12 月 4 日记录公开。本作的 12 月 4 日“续会”是架空的，不是真实发生的听证会；玩家行动与 AI 后果均为虚构。'}
    </div>
    <div class="dossier-section-label">${en ? 'PORTRAITS / CREDITS' : '人物照片 / PORTRAITS'}</div>
    <div class="story-settings-note">
      ${en
        ? 'Senators: official Congress.gov portraits (public domain); Alsobrooks: VotersRight / unitedstates images. Defense counsel: public reporting / firm portraits, rights remain with the photographers and firms; in-game role-play. Jensen Huang: NVIDIA Newsroom headshot (© NVIDIA, editorial/commentary use). Full credits: <a href="PHOTO_CREDITS.md" target="_blank" rel="noopener noreferrer">PHOTO_CREDITS.md</a>.'
        : '参议员：Congress.gov 官方肖像（公有领域）；Alsobrooks：VotersRight / unitedstates images 官方肖像。辩护律师顾问：公开报道/律所肖像，版权归原摄影师/律所，游戏内为虚构角色扮演。黄仁勋：NVIDIA Newsroom 新闻头像（© NVIDIA，用于评论/同人展示）。完整来源与授权说明见 <a href="PHOTO_CREDITS.md" target="_blank" rel="noopener noreferrer">PHOTO_CREDITS.md</a>。'}
    </div>`;
  ui.openModal({
    title: en ? 'Sources & Disclaimer' : '资料来源与免责声明',
    subtitle: 'THE RECORD · SOURCES & DISCLAIMER',
    body,
    onMount(modal) { modal.style.width = 'min(860px, 100%)'; }
  });
}

/* ══════════════════════════════════════════════════════════════
   ending
   ══════════════════════════════════════════════════════════════ */
function canContinueCanonical() {
  return !S.demoMode
    && !S.pack.locked
    && S.canonicalMode
    && !S.diverged
    && S.role === 'jensen'
    && Number(S.state.turns || 0) < 24
    && Number(S.state.outbursts || 0) < 5;
}

function continueHearing() {
  if (!canContinueCanonical()) return;
  clearAutoTimer();
  S.autoPlay = false;
  S.ending = null;
  S.diverged = true;
  S.historyPinned = true;
  S.lastBreakShown = true;
  ui.setScreen('story');
  renderAll();
  const cueName = qs('#speech-name');
  const cueText = qs('#speech-text');
  const bubble = qs('#speech-bubble');
  if (cueName) cueName.textContent = S.lang === 'en' ? 'Chairman Tim Scott' : '主席 Tim Scott';
  if (cueText) cueText.textContent = S.lang === 'en'
    ? 'The record is complete. The gavel has not fallen. The chairman looks at you: “Do you have anything else to say?”'
    : '记录走完了。槌子没有落下。主席看着你：“你还有话要说吗？”';
  bubble?.classList.add('is-question');
  qs('#speech-reaction')?.setAttribute('hidden', '');
  ui.toast(S.lang === 'en'
    ? 'The record is over. The hearing is not. Free play continues to at least round 24.'
    : '记录走完了，听证会还没结束。自由发挥至少到第 24 轮。', 'info', 6000);
  setTimeout(focusComposer, 30);
}

function showEnding(ending) {
  const e = {
    ...(ending || {
      headline: '听证会休会',
      body: '没有判决，只有记录。委员会继续调查，NVIDIA 继续存在。',
      outcome: '未定'
    })
  };
  if (S.rejoined) e.outcome = `${e.outcome || ''}${e.outcome ? ' · ' : ''}中途归队`;
  qs('#ending-date').textContent = S.pack.locked
    ? 'WASHINGTON, D.C. · DECEMBER 10, 2026 · FINAL EDITION'
    : 'WASHINGTON, D.C. · DECEMBER 4, 2026 · FINAL EDITION';
  qs('#ending-case').textContent = S.pack.locked
    ? 'HPSCI / 2026.12.10 / CLOSED'
    : 'S. HRG. 119-1203 / 2026.12.04';
  qs('#ending-headline').textContent = e.headline;
  qs('#ending-body').textContent = e.body;
  qs('#ending-outcome').textContent = e.outcome || 'FINAL EDITION';
  const lastDialogue = [...S.transcript].reverse()
    .flatMap((t) => t.blocks || [])
    .find((b) => b.type === 'dialogue');
  const endingQuote = e.quote || lastDialogue;
  qs('#ending-quote').textContent = endingQuote
    ? `${speakerName(endingQuote.speaker)}：${endingQuote.text}`
    : STORY.subtitle;
  const st = t('endingStats');
  const endStats = [
    [`${Math.round(S.state.fidelity)}%`, st.fidelity],
    [momentumLabel(S.state.momentum), st.momentum],
    [`${S.state.turns || 0}`, st.turns],
    [`${S.unlocked.size}`, st.files]
  ];
  if (Number(S.state.outbursts || 0) > 0) endStats.push([`${S.state.outbursts}`, st.warnings]);
  qs('#ending-stats').innerHTML = endStats
    .map(([v, l]) => `<div class="ending-stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
  const continueBtn = qs('#ending-continue');
  if (continueBtn) {
    if (S.demoMode) {
      continueBtn.hidden = false;
      continueBtn.textContent = t('demoKeyCta');
      continueBtn.title = t('demoKeyLead');
    } else {
      const canContinue = canContinueCanonical();
      continueBtn.hidden = !canContinue;
      continueBtn.textContent = S.lang === 'en'
        ? 'Continue the hearing · free play'
        : '继续听证 · 自由发挥';
      continueBtn.title = S.lang === 'en'
        ? 'Leave the fixed record and keep going to at least round 24'
        : '离开固定记录，至少推到第 24 轮';
    }
  }
  const links = qs('#ending-log-links');
  if (links) {
    links.innerHTML = S.lastLog
      ? `<a class="btn" href="${S.lastLog.md}${accessSuffix()}" download>${t('downloadMd')}</a>
         <a class="btn" href="${S.lastLog.jsonl}${accessSuffix()}" download>${t('downloadJsonl')}</a>
         <code>${esc(S.lastLog.file)}</code>`
      : `<span class="story-test">${t('noLog')}</span>`;
  }
  S.ending = e;
  const endingNote = qs('.ending-note');
  if (endingNote && S.demoMode) endingNote.textContent = t('demoEndingNote');
  ui.closeModal();
  ui.setScreen('ending');
  audio.setScene('verdict');
  if (LIVE_MODE && LIVE_LOOP && S.demoMode) {
    clearTimeout(liveState.endTimer);
    liveState.endTimer = setTimeout(() => {
      if (LIVE_MODE && S.ending) startStory('jensen', 'jensen', S.hearingId || '1210');
    }, 15000);
  }
  try { audio.sfx('verdict'); } catch {}
}

function goTitle() {
  S.runId += 1;
  S.busy = false;
  S.started = false;
  S.ending = null;
  S.autoPlay = false;
  clearAutoTimer();
  clearTimeout(liveState.endTimer);
  liveState.endTimer = null;
  hideLoading();
  ui.closeModal();
  ui.setScreen('title');
  audio.setScene('title');
  if (!S.demoMode) refreshHealth(true);
}

function showError(err, retry) {
  const body = `
    <div class="gameover-panel">
      <div class="gameover-kicker">SIGNAL LOST · 叙事暂停</div>
      <h2>书记员没有听清</h2>
      <p>${esc(err.message || String(err))}<br /><br />本轮还没有被记录。你可以重试，或回到标题。服务端日志会保留这次失败的请求。</p>
      <div class="gameover-actions">
        <button class="btn btn-primary" type="button" id="story-retry">重试本轮</button>
        <button class="btn" type="button" id="story-error-title">回到标题</button>
      </div>
    </div>`;
  ui.openModal({ title: '叙事暂停', subtitle: 'THE RECORD IS WAITING', body, className: 'modal--narrow' });
  qs('#story-retry')?.addEventListener('click', () => { ui.closeModal(); retry?.(); });
  qs('#story-error-title')?.addEventListener('click', () => { ui.closeModal(); goTitle(); });
}

/* ══════════════════════════════════════════════════════════════
   events
   ══════════════════════════════════════════════════════════════ */
function showKeyGate() {
  const gate = qs('#key-gate');
  if (gate) gate.hidden = false;
}

function updateKeyGate() {
  const gate = qs('#key-gate');
  if (!gate || S.keyGateDone) return;
  const status = qs('#key-gate-status');
  const start = qs('#key-gate-start');
  const input = qs('#key-gate-input');
  if (!status) return;
  const serverKey = Boolean(S.health?.server_key);
  const localKey = Boolean(loadSettings().apiKey);
  const typed = Boolean(input?.value?.trim());
  if (serverKey) {
    status.className = 'key-status is-ok';
    status.textContent = t('keyReady', { label: aiLabel() });
    start.disabled = false;
    start.textContent = t('keyStartServer');
  } else if (localKey) {
    status.className = 'key-status is-ok';
    status.textContent = t('keyLocal', { label: aiLabel() });
    start.disabled = false;
    start.textContent = t('keyStartLocal');
  } else {
    status.className = 'key-status is-bad';
    status.textContent = t('keyMissing');
    start.disabled = !typed;
    start.textContent = t('keyStart');
  }
  if (typed && !serverKey && !localKey) {
    start.disabled = false;
    start.textContent = t('keyStartTyped');
  }
}

function initKeyGate() {
  const gate = qs('#key-gate');
  if (!gate) return;
  const input = qs('#key-gate-input');
  const start = qs('#key-gate-start');
  const test = qs('#key-gate-test');
  const result = qs('#key-gate-result');
  input?.addEventListener('input', updateKeyGate);
  test?.addEventListener('click', async () => {
    const v = input.value.trim();
    if (v) saveSettings({ apiKey: v });
    if (!(S.health?.server_key || loadSettings().apiKey)) {
      result.className = 'key-result bad';
      result.textContent = t('keyTestFirst');
      return;
    }
    result.className = 'key-result';
    result.textContent = t('keyTesting');
    try {
      const r = await testModelKey();
      result.className = 'key-result ok';
      result.textContent = t('keyTestOk', { ms: r.latency_ms || '?', model: r.model || '' });
      await refreshHealth(true);
    } catch (err) {
      result.className = 'key-result bad';
      result.textContent = t('keyTestFail', { err: err.message });
    }
  });
  start?.addEventListener('click', async () => {
    const v = input.value.trim();
    if (v) saveSettings({ apiKey: v });
    if (!(S.health?.server_key || loadSettings().apiKey)) {
      result.className = 'key-result bad';
      result.textContent = t('keyNoKeyGate');
      return;
    }
    S.keyGateDone = true;
    gate.hidden = true;
    await refreshHealth(true);
    paintHealth();
    ui.toast(t('keySavedToast'), 'good', 1600);
  });
  updateKeyGate();
}

function bind() {
  document.addEventListener('click', (e) => {
    const classicLink = e.target.closest('a[href="classic.html"]');
    if (classicLink && S.demoMode) {
      e.preventDefault();
      openDemoKey();
      return;
    }
    if (e.target.closest('#demo-title-key') || e.target.closest('#demo-key-open') || e.target.closest('[data-demo-key]')) {
      e.preventDefault();
      openDemoKey();
      return;
    }
    const demoChoice = e.target.closest('[data-demo-choice]');
    if (demoChoice) {
      e.preventDefault();
      const [kind, index] = String(demoChoice.dataset.demoChoice || '').split(':');
      demoChoose(kind, Number(index));
      return;
    }
    if (e.target.closest('[data-demo-next]')) {
      e.preventDefault();
      demoNext();
      return;
    }
    const langBtn = e.target.closest('[data-lang]');
    if (langBtn) { setLang(langBtn.dataset.lang); return; }
    const langToggle = e.target.closest('[data-lang-toggle]');
    if (langToggle) { setLang(getLang() === 'en' ? 'zh' : 'en'); return; }
    const hearingStart = e.target.closest('[data-start-hearing]');
    if (hearingStart) {
      e.preventDefault();
      startStory('jensen', 'jensen', hearingStart.dataset.startHearing || DEFAULT_HEARING);
      return;
    }
    const start = e.target.closest('[data-start-role]');
    if (start) {
      e.preventDefault();
      if (start.dataset.startRole === 'senator') openSenatorPicker();
      else startStory('jensen', 'jensen');
      return;
    }
    const back = e.target.closest('[data-back-title]');
    if (back) { goTitle(); return; }
    const story = e.target.closest('[data-story]');
    if (story) {
      e.preventDefault();
      const kind = story.dataset.story;
      if (kind === 'files') openFiles();
      else if (kind === 'record') openRecord();
      else if (kind === 'statement') openOpeningStatement();
      else if (kind === 'public-record') openPublicRecord();
      else if (kind === 'log') openLog();
      else if (kind === 'settings') openSettings();
      else if (kind === 'dossier') openDossier();
      else if (kind === 'about-bench') openAboutBench();
      else if (kind === 'sources') openSources();
      return;
    }
    if (e.target.closest('#ending-continue')) {
      if (S.demoMode) openDemoKey();
      else continueHearing();
      return;
    }
    if (e.target.closest('#ending-replay')) {
      startStory(S.role, S.playerId, S.hearingId);
      return;
    }
    if (e.target.closest('#story-autoplay')) {
      toggleAutoPlay();
      return;
    }
    if (e.target.closest('#story-rejoin')) {
      openRejoinConfirm();
      return;
    }
  });

  qs('#history-list')?.addEventListener('scroll', () => {
    const list = qs('#history-list');
    if (list) S.historyPinned = list.scrollHeight - list.scrollTop - list.clientHeight < 30;
  });
  qs('#history-collapse')?.addEventListener('click', () => {
    const panel = qs('#story-history');
    if (!panel) return;
    panel.classList.toggle('is-collapsed');
    const btn = qs('#history-collapse');
    if (btn) btn.setAttribute('aria-label', panel.classList.contains('is-collapsed') ? '展开对话记录' : '收起对话记录');
  });

  qs('#story-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (S.demoMode) {
      if (S.demoBranch) demoNext();
      else demoChoose('lawyer', 0);
      return;
    }
    const input = qs('#story-input');
    act(input?.value || '');
  });
  qs('#story-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      act(e.target.value || '');
    }
  });
  qs('#story-loading-cancel')?.addEventListener('click', goTitle);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && qs('#story-loading')?.hidden === false) goTitle();
  });
}

/* ══════════════════════════════════════════════════════════════
   init
   ══════════════════════════════════════════════════════════════ */
async function loadDemoVersion() {
  try {
    const r = await fetch('version.json', { cache: 'no-store' });
    if (!r.ok) return;
    const p = await r.json();
    if (p.version) {
      S.health = { ...(S.health || {}), version: p.version };
      paintVersion();
    }
  } catch {}
}

applyI18n();
paintTitle();
audio.setMuted(Boolean(loadSettings().muted));
bind();
if (S.demoMode) {
  const gate = qs('#key-gate');
  if (gate) gate.hidden = true;
  const titleKey = qs('#demo-title-key');
  if (titleKey) titleKey.hidden = false;
  S.keyGateDone = true;
  S.health = { ok: true, demo: true, server_key: false, key_source: 'demo', version: '—' };
  paintHealth();
  loadDemoVersion();
} else {
  initKeyGate();
  liveClock();
  refreshHealth(true);
}
audio.setScene('title');
if (LIVE_MODE) {
  connectLive();
  if (LIVE_AUTOSTART && LIVE_AUTOSTART !== '0') {
    setTimeout(() => {
      if (!S.started && !S.ending) startStory('jensen', 'jensen', LIVE_HEARING);
    }, 600);
  }
}
