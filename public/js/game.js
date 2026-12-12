import {
  CASE, CHARACTERS, EVIDENCE, EVIDENCE_BY_ID, ACTS, MODES, DIFFICULTIES,
  FINAL_STRIKE, ENDINGS, PASSIVES
} from './data.js';
import { renderPortrait } from './portraits.js';
import { audio } from './audio.js';
import * as ui from './ui.js';
import {
  generateTestimony, generateVerdict, isAIReady, getAIState, checkHealth
} from './ai.js';
import { loadSettings, recordBest } from './store.js';

const qs = ui.qs;
const qsa = ui.qsa;

function deferred() {
  let resolve, reject;
  const promise = new Promise((res, rej) => { resolve = res; reject = rej; });
  return { promise, resolve, reject };
}

const S = {
  active: false,
  phase: 'idle',
  mode: 'senator',
  playerId: 'warren',
  difficulty: 'rehearsal',
  hp: 5,
  maxHp: 5,
  opponentHp: 3,
  maxOpponentHp: 3,
  actIndex: 0,
  score: 0,
  breaks: 0,
  presses: 0,
  wrongs: 0,
  hints: 0,
  startedAt: 0,
  selected: 0,
  pressed: new Set(),
  used: new Set(),
  testimony: null,
  testimonyPromise: null,
  skipDeferred: null,
  token: 0,
  currentAct: null,
  leftChar: null,
  rightChar: null,
  leftExpr: 'neutral',
  rightExpr: 'neutral',
  finalCorrect: false,
  finished: false,
  advanceResolve: null,
  lastSpeaker: null,
  passiveUsed: {},
  recordFilter: 'all',
  recordSelected: null
};

let bound = false;
let timerId = null;
let timerLeft = 300;
let recordEls = null;

const el = ui.el;

/* ══════════════════════════════════════════════════════════════
   helpers
   ══════════════════════════════════════════════════════════════ */
function diff() {
  return DIFFICULTIES[S.difficulty] || DIFFICULTIES.rehearsal;
}

function playerChar() {
  return CHARACTERS[S.playerId] || CHARACTERS.jensen;
}

function localTestimony(act) {
  return {
    scene: act.fallback.scene,
    statements: act.fallback.statements.map((s, i) => ({ ...s, id: i + 1, safe: false })),
    breakLine: act.fallback.breakLine,
    wrongReactions: [...act.fallback.wrongReactions],
    hint: act.fallback.hint,
    source: 'local'
  };
}

function witnessIdForAct(act) {
  return S.mode === 'senator' ? 'jensen' : act.witness;
}

function witnessCharForAct(act) {
  return CHARACTERS[witnessIdForAct(act)];
}

function baseLeftChar(act) {
  return S.mode === 'senator' ? playerChar() : CHARACTERS[act.witness];
}

function rankFor(score) {
  const total = score + S.hp * 40 - S.wrongs * 15;
  if (S.hp <= 0) return { rank: 'C', total };
  if (S.breaks >= 3 && S.finalCorrect && total >= 600) return { rank: 'S', total };
  if (total >= 470) return { rank: 'A', total };
  if (total >= 330) return { rank: 'B', total };
  return { rank: 'C', total };
}

/* ══════════════════════════════════════════════════════════════
   briefing
   ══════════════════════════════════════════════════════════════ */
function renderBrief() {
  const mode = MODES[S.mode];
  const player = playerChar();
  const diffData = diff();
  qs('#brief-headline').textContent = S.mode === 'jensen' ? 'THE WITNESS.' : 'THE SIX DAYS.';
  qs('#brief-deck').textContent = S.mode === 'jensen'
    ? 'He came back in six days. Now he has to explain why — under oath, on live television.'
    : 'A CEO, a spy scandal, and a board that reversed itself in six days. The Senate wants answers.';
  qs('#brief-lede').textContent = S.mode === 'jensen'
    ? '黄仁勋走进 Hart 216 时，闪光灯几乎没有停过。11 月 12 日，他因一段与 Alice Huang 的关系辞去 NVIDIA CEO；11 月 17 日，董事会说“不打算让他回来”；11 月 22 日，特朗普发了一条帖子；11 月 23 日，他回来了。今天，他要在宣誓后解释这 11 天。'
    : '黄仁勋走进 Hart 216 时，闪光灯几乎没有停过。11 月 12 日，他因一段与 Alice Huang 的关系辞去 NVIDIA CEO；11 月 17 日，董事会说“不打算让他回来”；11 月 22 日，特朗普发了一条帖子；11 月 23 日，他回来了。今天，参议院银行委员会要问的不是他的婚姻，而是国家安全。';
  qs('#brief-mission-text').textContent = S.mode === 'jensen'
    ? `你是黄仁勋。面对三位参议员的车轮战，用证物把“有罪叙事”拆成“合理怀疑”。你有 ${diffData.hp} 点公众信任。`
    : `你是${player.name}。找出证词中的矛盾，出示证物，击穿证人的防线。你有 ${diffData.hp} 点质询威信。`;
  const card = qs('#brief-player-card');
  card.className = 'side-card';
  card.innerHTML = `
    <div class="side-label">你的角色 <small>YOU ARE</small></div>
    <div class="brief-player">
      <div class="portrait portrait--${player.party}">${renderPortrait(player, { expression: 'determined' })}</div>
      <div><b>${player.name}</b><span>${player.role}</span></div>
    </div>`;
  const ai = getAIState();
  const aiEl = qs('#brief-ai-status');
  if (aiEl) {
    aiEl.className = `ai-badge ${ai.configured ? 'is-on' : 'is-off'}`;
    aiEl.innerHTML = `<i></i>${ui.escapeHtml(ai.label)}`;
  }
}

/* ══════════════════════════════════════════════════════════════
   stage rendering
   ══════════════════════════════════════════════════════════════ */
function renderActor(slot, char, expression = 'neutral') {
  const node = qs(slot === 'left' ? '#actor-committee' : '#actor-witness');
  if (!node || !char) return;
  node.dataset.char = char.id;
  node.innerHTML = `
    <div class="actor-portrait">${renderPortrait(char, { expression })}</div>
    <div class="actor-tag">
      <b>${ui.escapeHtml(char.name)}</b>
      <span>${ui.escapeHtml(char.shortRole || char.role)}</span>
    </div>`;
}

function setActive(slot) {
  qs('#actor-committee').classList.toggle('is-active', slot === 'left');
  qs('#actor-witness').classList.toggle('is-active', slot === 'right');
  qs('#actor-committee').classList.remove('is-talking');
  qs('#actor-witness').classList.remove('is-talking');
}

function restoreLeft() {
  const act = S.currentAct;
  if (!act) return;
  const base = baseLeftChar(act);
  S.leftChar = base;
  S.leftExpr = 'neutral';
  renderActor('left', base, 'neutral');
  setActive(S.mode === 'senator' ? 'right' : 'left');
}

function setTalking(slot, on) {
  if (!slot) return;
  qs(slot === 'left' ? '#actor-committee' : '#actor-witness')?.classList.toggle('is-talking', on);
  const portrait = qs(slot === 'left' ? '#actor-committee .portrait-svg' : '#actor-witness .portrait-svg');
  if (portrait) portrait.classList.toggle('is-talking', on);
}

function setExpr(slot, expr) {
  if (slot === 'left') {
    S.leftExpr = expr;
    renderActor('left', S.leftChar, expr);
    setActive('left');
  } else if (slot === 'right') {
    S.rightExpr = expr;
    renderActor('right', S.rightChar, expr);
    setActive('right');
  }
}

function setupActors(act) {
  qs('#stage').classList.toggle('stage--jensen', S.mode === 'jensen');
  S.leftChar = baseLeftChar(act);
  S.rightChar = CHARACTERS.jensen;
  S.leftExpr = 'neutral';
  S.rightExpr = 'neutral';
  renderActor('left', S.leftChar, 'neutral');
  renderActor('right', S.rightChar, 'neutral');
  setActive(null);
}

function lowerThird(name, role) {
  const n = qs('#lt-name');
  const r = qs('#lt-role');
  if (n) n.textContent = name;
  if (r) r.textContent = role;
}

function speakerInfo(speaker) {
  if (speaker === 'clerk') {
    return { id: 'clerk', name: '委员会书记员', role: '记录 · OFF THE RECORD', party: 'X', char: null };
  }
  if (speaker === 'narrator') {
    return { id: 'narrator', name: '旁白', role: '', party: 'X', char: null };
  }
  let id = speaker;
  if (speaker === 'player') id = S.mode === 'jensen' ? 'jensen' : S.playerId;
  const char = CHARACTERS[id];
  return { id, name: char?.name || id, role: char?.role || '', party: char?.party || 'X', char };
}

function showSpeaker(speaker) {
  const info = speakerInfo(speaker);
  const nameEl = qs('#dialogue-name-text');
  const roleEl = qs('#dialogue-role-text');
  const partyEl = qs('#dialogue-party');
  const nameplate = qs('#dialogue-name');
  nameEl.textContent = info.name;
  roleEl.textContent = info.role;
  partyEl.textContent = info.party;
  partyEl.classList.toggle('is-hidden', info.party === 'X');
  partyEl.style.background = ui.partyColor(info.party);
  partyEl.style.boxShadow = `0 0 12px ${ui.partyColor(info.party)}`;
  nameplate.style.setProperty('--party', ui.partyColor(info.party));
  lowerThird(info.name, info.role);

  if (!info.char) {
    setActive(null);
    return null;
  }
  if (info.id === 'jensen') {
    if (S.rightChar?.id !== 'jensen') { S.rightChar = CHARACTERS.jensen; renderActor('right', S.rightChar, S.rightExpr); }
    setActive('right');
    return 'right';
  }
  // senator / other character on the committee side
  if (S.leftChar?.id !== info.id) {
    S.leftChar = info.char;
    renderActor('left', S.leftChar, 'neutral');
  }
  setActive('left');
  return 'left';
}

/* ══════════════════════════════════════════════════════════════
   dialogue
   ══════════════════════════════════════════════════════════════ */
function waitAdvance() {
  return new Promise((resolve) => {
    S.advanceResolve = resolve;
  });
}

export function advanceDialogue() {
  if (ui.isTyping()) {
    ui.skipTyping();
    return;
  }
  if (S.advanceResolve) {
    const r = S.advanceResolve;
    S.advanceResolve = null;
    r();
  }
}

function cancelDialogue() {
  ui.skipTyping();
  if (S.advanceResolve) {
    const r = S.advanceResolve;
    S.advanceResolve = null;
    r();
  }
  const next = qs('#dialogue-next');
  if (next) next.hidden = true;
}

async function showLine(line, token) {
  if (token != null && token !== S.token) return;
  const slot = showSpeaker(line.speaker);
  const textEl = qs('#dialogue-text');
  const next = qs('#dialogue-next');
  const progress = qs('#dialogue-progress');
  if (progress) progress.hidden = true;
  next.hidden = true;
  const expr = line.expression || (line.speaker === 'jensen' ? 'neutral' : 'neutral');
  if (slot) {
    setExpr(slot, expr);
    setTalking(slot, true);
  }
  const text = String(line.text ?? '');
  await ui.typewriter(textEl, text, { speed: line.speed || 15, sound: true });
  if (token != null && token !== S.token) return;
  if (slot) setTalking(slot, false);
  next.hidden = false;
  if (line.auto) {
    await ui.sleep(line.auto === true ? 900 : line.auto);
    if (token != null && token !== S.token) return;
    if (S.advanceResolve) { const r = S.advanceResolve; S.advanceResolve = null; r(); }
    return;
  }
  await waitAdvance();
}

async function playSequence(lines, token = S.token) {
  for (const line of lines) {
    if (token !== S.token) return false;
    await showLine(line, token);
  }
  return token === S.token;
}

function setDialogueStatic(speaker, text) {
  cancelDialogue();
  showSpeaker(speaker);
  const textEl = qs('#dialogue-text');
  textEl.textContent = text;
  const next = qs('#dialogue-next');
  next.hidden = true;
}

/* ══════════════════════════════════════════════════════════════
   HUD / timer
   ══════════════════════════════════════════════════════════════ */
function updateHUD() {
  const mode = MODES[S.mode];
  const hpLabel = S.mode === 'jensen' ? '公众信任' : '质询威信';
  const oppLabel = S.mode === 'jensen' ? '委员会攻势' : '证人防线';
  qs('#hud-player-label').textContent = hpLabel;
  qs('#hud-opponent-label').textContent = oppLabel;
  qs('#hud-player-val').textContent = `${Math.max(0, S.hp)} / ${S.maxHp}`;
  qs('#hud-opponent-val').textContent = `${S.opponentHp} / ${S.maxOpponentHp}`;
  qs('#hud-player-pips').innerHTML = ui.pipsHTML(Math.max(0, S.hp), S.maxHp, S.hp <= 2);
  qs('#hud-opponent-pips').innerHTML = ui.pipsHTML(S.opponentHp, S.maxOpponentHp);
  const act = S.currentAct;
  if (act) {
    qs('#hud-act-num').textContent = `ACT ${act.act}`;
    qs('#hud-act-title').textContent = act.title;
    qs('#hud-act-en').textContent = act.en;
  }
  qs('#hud-timer').textContent = formatClock(timerLeft);
  qs('#hud-timer').classList.toggle('is-low', timerLeft <= 60);
}

function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function startTimer() {
  stopTimer();
  timerLeft = 300;
  updateHUD();
  timerId = setInterval(() => {
    timerLeft -= 1;
    if (timerLeft <= 0) {
      timerLeft = 0;
      stopTimer();
      qs('#hud-timer').textContent = 'OVERTIME';
      qs('#hud-timer').classList.add('is-low');
      return;
    }
    updateHUD();
  }, 1000);
}
function stopTimer() {
  if (timerId) clearInterval(timerId);
  timerId = null;
}

/* ══════════════════════════════════════════════════════════════
   cross-examination
   ══════════════════════════════════════════════════════════════ */
function showCrossUI(on) {
  const panel = qs('#testimony-panel');
  const bar = qs('#actionbar');
  const final = qs('#final-strike');
  if (panel) panel.hidden = !on;
  if (bar) bar.hidden = !on;
  qs('#screen-game')?.classList.toggle('is-cross', Boolean(on));
  if (final && on) final.hidden = true;
}

function setFinalMode(on) {
  qs('#dialogue').hidden = on;
  qs('#stage-lowerthird').hidden = on;
  if (on) {
    qs('#testimony-panel').hidden = true;
    qs('#actionbar').hidden = true;
    qs('#screen-game').classList.remove('is-cross');
  }
}

function prepareTestimony(t, act) {
  if (S.mode === 'senator' && S.playerId === 'cortez') {
    const idx = (act.targetIndex + 1) % 4;
    t.statements[idx].safe = true;
  }
  return t;
}

async function ensureTestimony(token) {
  if (S.testimony) return S.testimony;
  if (!S.testimonyPromise) {
    S.testimony = prepareTestimony(localTestimony(S.currentAct), S.currentAct);
    return S.testimony;
  }
  const aiReady = isAIReady();
  if (aiReady) {
    qs('#thinking').hidden = false;
    qs('#thinking').querySelector('span').textContent = 'AI 导演正在整理证词…';
  }
  try {
    const raced = await Promise.race([S.testimonyPromise, S.skipDeferred.promise]);
    if (token !== S.token) return null;
    if (raced === 'skip') {
      S.testimony = prepareTestimony(localTestimony(S.currentAct), S.currentAct);
      return S.testimony;
    }
    if (raced && raced.ok === false) throw raced.error;
    const result = raced?.ok ? raced.value : raced;
    if (result) {
      S.testimony = prepareTestimony(result, S.currentAct);
      if (result.source === 'ai') ui.toast(`AI 导演生成证词 · ${result.latency ? result.latency + 'ms' : '完成'}`, 'good', 2200);
    }
  } catch (err) {
    if (token !== S.token) return null;
    S.testimony = prepareTestimony(localTestimony(S.currentAct), S.currentAct);
    ui.toast(`AI 生成失败，已切换到预写证词：${err.message}`, 'bad', 3600);
  } finally {
    if (token === S.token) qs('#thinking').hidden = true;
  }
  return S.testimony;
}

function renderTestimony() {
  const t = S.testimony;
  const act = S.currentAct;
  if (!t || !act) return;
  const witness = witnessCharForAct(act);
  qs('#testimony-witness').textContent = witness.name;
  qs('#testimony-sub').textContent = S.mode === 'jensen' ? '指控 · 交叉质证' : '证词 · 交叉质询';
  qs('#testimony-badge').textContent = `${t.statements.length} STATEMENTS`;
  const list = qs('#testimony-list');
  list.innerHTML = t.statements.map((s, i) => {
    const selected = i === S.selected ? 'is-selected' : '';
    const pressed = S.pressed.has(i) ? 'is-pressed' : '';
    const safe = s.safe ? '<span class="statement-mark statement-mark--safe">已排除 · 可信</span>' : (S.pressed.has(i) ? '<span class="statement-mark">已追问</span>' : '');
    return `<button class="statement ${selected} ${pressed}" type="button" data-index="${i}" aria-pressed="${i === S.selected}">
      <span class="statement-num">${i + 1}</span>
      <span class="statement-text">${ui.escapeHtml(s.text)}</span>
      <span class="statement-meta"><span class="statement-tone">${ui.escapeHtml(s.tone || '陈述')}</span>${safe}</span>
    </button>`;
  }).join('');
  qsa('.statement', list).forEach((btn) => {
    btn.addEventListener('click', () => selectStatement(Number(btn.dataset.index)));
  });
  const selected = t.statements[S.selected];
  if (selected) setDialogueStatic(witnessIdForAct(act), selected.text);
}

function selectStatement(i) {
  if (S.phase !== 'cross') return;
  S.selected = i;
  try { audio.sfx('click'); } catch {}
  renderTestimony();
}

function showBanner(title, sub = '', duration = 1800) {
  const node = qs('#stage-banner');
  if (!node) return;
  node.innerHTML = `${ui.escapeHtml(title)}${sub ? `<small>${ui.escapeHtml(sub)}</small>` : ''}`;
  node.hidden = false;
  clearTimeout(showBanner._t);
  showBanner._t = setTimeout(() => { node.hidden = true; }, duration);
}

async function beginAct(index) {
  if (!ACTS[S.mode]?.[index]) return;
  cancelDialogue();
  S.token += 1;
  const token = S.token;
  S.actIndex = index;
  S.currentAct = ACTS[S.mode][index];
  S.selected = 0;
  S.pressed = new Set();
  S.testimony = null;
  S.testimonyPromise = null;
  S.skipDeferred = deferred();
  S.phase = 'intro';
  S.finished = false;
  setFinalMode(false);
  showCrossUI(false);
  qs('#final-strike').hidden = true;
  qs('#thinking').hidden = true;
  setupActors(S.currentAct);
  updateHUD();
  startTimer();
  showBanner(`ACT ${S.currentAct.act} · ${S.currentAct.title}`, S.currentAct.en, 2400);

  // kick off AI generation immediately, so it is warm by the end of the intro
  if (isAIReady()) {
    S.testimonyPromise = generateTestimony({ mode: S.mode, actIndex: index, playerId: S.playerId })
      .then((value) => ({ ok: true, value }))
      .catch((error) => ({ ok: false, error }));
  }

  await playSequence(S.currentAct.intro, token);
  if (token !== S.token) return;

  const t = await ensureTestimony(token);
  if (token !== S.token || !t) return;

  S.phase = 'cross';
  showCrossUI(true);
  restoreLeft();
  renderTestimony();
  qs('#dialogue-next').hidden = true;
  const witness = witnessCharForAct(S.currentAct);
  if (S.mode === 'jensen') {
    setActive('left');
    setDialogueStatic(witnessIdForAct(S.currentAct), `第 ${S.actIndex + 1} 幕。${S.currentAct.objective}。`);
  } else {
    setActive('right');
    setDialogueStatic('jensen', `第 ${S.actIndex + 1} 幕。${S.currentAct.objective}。`);
  }
  lowerThird(witness.name, witness.role);
}

/* ══════════════════════════════════════════════════════════════
   actions
   ══════════════════════════════════════════════════════════════ */
async function pressSelected() {
  if (S.phase !== 'cross' || !S.testimony) return;
  const i = S.selected;
  const st = S.testimony.statements[i];
  if (!st) return;
  S.phase = 'press';
  S.pressed.add(i);
  S.presses += 1;
  S.score += 10;
  showCrossUI(false);
  try { audio.sfx('select'); } catch {}
  const token = S.token;
  const witnessId = witnessIdForAct(S.currentAct);
  const playerSpeaker = S.mode === 'jensen' ? 'jensen' : 'player';
  await playSequence([
    { speaker: playerSpeaker, text: st.press, expression: 'determined' },
    { speaker: witnessId, text: st.response, expression: S.mode === 'senator' ? 'smug' : 'angry' }
  ], token);
  if (token !== S.token) return;
  S.phase = 'cross';
  showCrossUI(true);
  restoreLeft();
  renderTestimony();
  if (i === S.currentAct.targetIndex && !S.passiveUsed.clueToast) {
    S.passiveUsed.clueToast = true;
    ui.toast('你感觉这条证词有点不对劲。也许该看看法庭记录里的某份文件。', 'info', 3800);
  }
}

async function presentEvidence(id) {
  if (S.phase !== 'cross') {
    ui.toast('现在不是出示证物的时候。', 'info');
    return;
  }
  const act = S.currentAct;
  if (!act) return;
  closeRecord();
  const evidence = EVIDENCE_BY_ID[id];
  if (!evidence) return;
  if (id === act.breakEvidence) {
    await correctBreak(evidence);
  } else {
    await wrongPresent(evidence);
  }
}

async function wrongPresent(evidence) {
  const act = S.currentAct;
  const token = S.token;
  const penalty = diff().penalty;
  let saved = false;
  let saveKind = '';
  if (S.mode === 'senator' && S.playerId === 'kennedy' && !S.passiveUsed.wrongShield) {
    S.passiveUsed.wrongShield = true;
    saved = true;
    saveKind = '陪审团的笑声';
  } else if (S.mode === 'senator' && S.playerId === 'gallego' && !S.passiveUsed.freeRetry) {
    S.passiveUsed.freeRetry = true;
    saved = true;
    saveKind = '老兵直球';
  }
  if (!saved) {
    S.hp -= penalty;
    S.score -= 20;
  }
  S.wrongs += 1;
  S.phase = 'wrong';
  showCrossUI(false);
  updateHUD();
  ui.sustainedFx();
  ui.damageFx();
  const witnessId = witnessIdForAct(act);
  const witness = witnessCharForAct(act);
  const slot = S.mode === 'jensen' ? 'left' : 'right';
  setExpr(slot, 'smug');
  const wrongLine = S.testimony?.wrongReactions?.[S.wrongs % (S.testimony.wrongReactions.length || 1)] || '这不是矛盾。';
  const playerSpeaker = S.mode === 'jensen' ? 'jensen' : 'player';
  await playSequence([
    { speaker: playerSpeaker, text: `OBJECTION! 这份证物可以证明——`, expression: 'angry', speed: 12 },
    { speaker: witnessId, text: wrongLine, expression: 'smug' },
    { speaker: 'clerk', text: saved ? `${saveKind}：本次异议记录在案，但不扣信誉。` : `异议无效。${penalty} 点${S.mode === 'jensen' ? '公众信任' : '质询威信'}被扣除。` }
  ], token);
  if (token !== S.token) return;
  if (S.hp <= 0) {
    gameOver();
    return;
  }
  S.phase = 'cross';
  showCrossUI(true);
  restoreLeft();
  renderTestimony();
  updateHUD();
}

async function correctBreak(evidence) {
  const act = S.currentAct;
  const token = S.token;
  S.phase = 'break';
  S.breaks += 1;
  S.opponentHp = Math.max(0, S.opponentHp - 1);
  S.score += 100;
  const timerBonus = Math.floor(timerLeft / 10);
  S.score += timerBonus;
  S.used.add(evidence.id);
  stopTimer();
  showCrossUI(false);
  ui.objectionFx();
  ui.flash('white');
  ui.shake();
  const witnessId = witnessIdForAct(act);
  const slot = S.mode === 'jensen' ? 'left' : 'right';
  setExpr(slot, 'shock');
  const witness = witnessCharForAct(act);
  S.phase = 'break';
  updateHUD();
  ui.toast(`击穿防线！+100 · 时间奖励 +${timerBonus}`, 'good', 2600);
  const st = S.testimony?.statements?.[act.targetIndex];
  const short = st?.text ? st.text.slice(0, 38) + (st.text.length > 38 ? '…' : '') : act.focus;
  const playerSpeaker = S.mode === 'jensen' ? 'jensen' : 'player';
  const objection = S.mode === 'jensen'
    ? `OBJECTION! 你说“${short}”。但这份记录不是这么写的。${evidence.title}——它直接推翻了你的推断。`
    : `OBJECTION! 你说“${short}”。但${evidence.title}——它直接推翻了这条证词。`;
  const aftermath = (S.testimony?.breakLine ? [{ speaker: witnessId, text: S.testimony.breakLine, expression: 'shock' }] : [])
    .concat(act.fallback.aftermath || []);
  await ui.sleep(620);
  await playSequence([{ speaker: playerSpeaker, text: objection, expression: 'determined', speed: 12 }, ...aftermath], token);
  if (token !== S.token) return;
  await playSequence(act.outro || [], token);
  if (token !== S.token) return;

  if (S.actIndex < 2) {
    await beginAct(S.actIndex + 1);
  } else {
    startFinalStrike();
  }
}

async function hint() {
  if (S.phase !== 'cross' || !S.testimony) {
    ui.toast('只能在交叉质询阶段请求提示。', 'info');
    return;
  }
  S.hints += 1;
  let cost = diff().hintPenalty;
  if (S.mode === 'senator' && S.playerId === 'warren' && !S.passiveUsed.freeHint) {
    S.passiveUsed.freeHint = true;
    cost = 0;
  }
  if (cost > 0) S.score -= cost;
  let text = S.testimony.hint || S.currentAct.fallback.hint;
  if (S.mode === 'senator' && S.playerId === 'rounds') {
    const ev = EVIDENCE_BY_ID[S.currentAct.breakEvidence];
    text += `（日期冲突：证词的核心说法与 ${ev.date} 的记录对不上。）`;
  }
  const act = S.currentAct;
  const body = `
    <div style="font-family:var(--font-serif);font-size:14px;line-height:1.9;color:#ded6c5">
      ${ui.escapeHtml(text)}
    </div>
    <div class="divider"></div>
    <div style="font-size:10px;line-height:1.7;color:var(--muted)">
      提示不是答案。真正的矛盾需要你在法庭记录里找到对应的证物。
      ${cost ? `<br />本次提示扣除 ${cost} 分。` : '<br />Warren 的教授笔记：本次提示免费。'}
    </div>`;
  ui.openModal({
    title: '书记员的提示',
    subtitle: 'CLERK’S NOTE · 不记入公开记录',
    body,
    className: 'modal--narrow',
    headRight: `<span class="tag tag--gold">${cost ? `-${cost} 分` : 'FREE'}</span>`
  });
  try { audio.sfx('ding'); } catch {}
}

/* ══════════════════════════════════════════════════════════════
   evidence drawer
   ══════════════════════════════════════════════════════════════ */
function categoryFor(kind) {
  if (['document', 'legal', 'financial'].includes(kind)) return 'paper';
  if (['testimony', 'quote'].includes(kind)) return 'words';
  if (['photo', 'video', 'news'].includes(kind)) return 'media';
  if (kind === 'timeline') return 'timeline';
  return 'other';
}

function recordCardHTML(e) {
  const used = S.used.has(e.id) ? 'is-used' : '';
  return `<button class="record-card ${used}" type="button" data-evidence="${e.id}">
    <div class="record-card-top"><span class="record-kind">${ui.kindLabel[e.kind] || '证物'} · ${e.id}</span><span class="record-date">${e.date}</span></div>
    ${ui.icon(e.kind)}
    <b>${ui.escapeHtml(e.title)}</b>
    <p>${ui.escapeHtml(e.summary)}</p>
    <span class="record-stamp">${ui.escapeHtml(e.stamp || '')}</span>
  </button>`;
}

function ensureDrawer() {
  if (qs('#evidence-drawer')) return;
  const drawer = document.createElement('div');
  drawer.id = 'evidence-drawer';
  drawer.className = 'drawer';
  drawer.innerHTML = `
    <div class="drawer-head">
      <div class="drawer-title"><b>法庭记录</b><span>COURT RECORD · ${EVIDENCE.length} EXHIBITS</span></div>
      <div class="drawer-filters" id="record-filters">
        <button type="button" class="drawer-filter is-active" data-filter="all">全部</button>
        <button type="button" class="drawer-filter" data-filter="paper">文件 / 财务</button>
        <button type="button" class="drawer-filter" data-filter="words">证词 / 引语</button>
        <button type="button" class="drawer-filter" data-filter="media">影像 / 报道</button>
        <button type="button" class="drawer-filter" data-filter="timeline">时间线</button>
      </div>
      <button class="icon-btn drawer-close" type="button" aria-label="关闭">×</button>
    </div>
    <div class="drawer-body">
      <div class="record-grid" id="record-grid"></div>
      <div class="record-detail" id="record-detail"></div>
    </div>
    <div class="drawer-foot">
      <div class="selected-hint" id="record-selected-hint">选择一份证物，阅读详情。</div>
      <div class="spacer"></div>
      <button class="btn btn-present" type="button" id="btn-present-now" disabled><span>出示此证物</span><kbd>E</kbd></button>
    </div>`;
  document.body.appendChild(drawer);
  drawer.querySelector('.drawer-close').addEventListener('click', closeRecord);
  drawer.querySelector('#record-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    S.recordFilter = btn.dataset.filter;
    drawer.querySelectorAll('.drawer-filter').forEach((b) => b.classList.toggle('is-active', b === btn));
    renderRecord();
  });
  drawer.querySelector('#record-grid').addEventListener('click', (e) => {
    const card = e.target.closest('[data-evidence]');
    if (!card) return;
    S.recordSelected = card.dataset.evidence;
    renderRecord();
    try { audio.sfx('click'); } catch {}
  });
  drawer.querySelector('#btn-present-now').addEventListener('click', () => {
    if (S.recordSelected) presentEvidence(S.recordSelected);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeRecord();
  });
  recordEls = { drawer };
}

function renderRecord() {
  ensureDrawer();
  const grid = qs('#record-grid');
  const detail = qs('#record-detail');
  if (!grid || !detail) return;
  const filter = S.recordFilter || 'all';
  const list = EVIDENCE.filter((e) => filter === 'all' || categoryFor(e.kind) === filter);
  grid.innerHTML = list.map(recordCardHTML).join('');
  const selected = EVIDENCE_BY_ID[S.recordSelected];
  const canPresent = S.phase === 'cross';
  const presentBtn = qs('#btn-present-now');
  if (presentBtn) {
    presentBtn.disabled = !selected || !canPresent;
    presentBtn.querySelector('span').textContent = canPresent ? '出示此证物' : '仅质询阶段可出示';
  }
  const hint = qs('#record-selected-hint');
  if (hint) hint.innerHTML = selected ? `已选择：<b>${ui.escapeHtml(selected.title)}</b>` : '选择一份证物，阅读详情。';
  if (!selected) {
    detail.innerHTML = `<div class="record-detail-empty">法庭记录里躺着 24 份证物。<br />有些能击穿证词，有些只会浪费委员会的时间。</div>`;
    return;
  }
  detail.innerHTML = `
    <h3>${ui.escapeHtml(selected.title)}</h3>
    <div class="rd-en">${ui.escapeHtml(selected.en)} · ${ui.escapeHtml(selected.date)}</div>
    <div class="rd-meta">
      <span class="tag tag--gold">${ui.kindLabel[selected.kind] || '证物'}</span>
      <span class="tag">${ui.escapeHtml(selected.stamp || '')}</span>
      ${S.used.has(selected.id) ? '<span class="tag tag--green">已出示</span>' : ''}
    </div>
    <div class="rd-summary">${ui.escapeHtml(selected.summary)}</div>
    <div class="rd-detail">${ui.escapeHtml(selected.detail)}</div>
    ${selected.quote ? `<div class="rd-quote">${ui.escapeHtml(selected.quote)}</div>` : ''}
    <div class="rd-source">SOURCE：${ui.escapeHtml(selected.source)}<br />游戏内为戏剧化演绎；公开报道原文请见「资料来源」。</div>
    <button class="btn btn-present" type="button" id="btn-present-detail" ${canPresent ? '' : 'disabled'}><span>${canPresent ? '出示此证物' : '仅质询阶段可出示'}</span><kbd>E</kbd></button>`;
  const btn = qs('#btn-present-detail');
  if (btn) btn.addEventListener('click', () => presentEvidence(selected.id));
}

export function openRecord() {
  ensureDrawer();
  S.recordSelected = S.recordSelected || null;
  S.recordFilter = S.recordFilter || 'all';
  renderRecord();
  qs('#evidence-drawer').classList.add('is-open');
  try { audio.sfx('whoosh'); } catch {}
}

export function closeRecord() {
  qs('#evidence-drawer')?.classList.remove('is-open');
}

/* ══════════════════════════════════════════════════════════════
   final strike
   ══════════════════════════════════════════════════════════════ */
function startFinalStrike() {
  cancelDialogue();
  S.phase = 'final';
  stopTimer();
  setFinalMode(true);
  showCrossUI(false);
  qs('#testimony-panel').hidden = true;
  qs('#final-strike').hidden = false;
  qs('#final-question').textContent = FINAL_STRIKE[S.mode].question;
  const wrap = qs('#final-options');
  wrap.innerHTML = FINAL_STRIKE[S.mode].options.map((id) => {
    const e = EVIDENCE_BY_ID[id];
    return `<button type="button" class="final-option" data-final="${id}">
      <span class="rec-kind">${ui.kindLabel[e.kind] || '证物'} · ${e.id}</span>
      <b>${ui.escapeHtml(e.title)}</b>
      <small>${ui.escapeHtml(e.summary.slice(0, 78))}…</small>
    </button>`;
  }).join('');
  wrap.querySelectorAll('[data-final]').forEach((btn) => {
    btn.addEventListener('click', () => resolveFinal(btn.dataset.final));
  });
  setActive(null);
  setDialogueStatic('narrator', '全场安静。主席敲槌。你只有一次机会。');
  try { audio.sfx('gavel'); } catch {}
}

async function resolveFinal(id) {
  if (S.phase !== 'final') return;
  S.phase = 'final-resolve';
  qs('#final-strike').hidden = true;
  setFinalMode(false);
  const correct = id === FINAL_STRIKE[S.mode].correct;
  S.finalCorrect = correct;
  const token = S.token;
  const final = FINAL_STRIKE[S.mode];
  if (correct) {
    S.score += 150;
    ui.objectionFx();
    ui.flash('white');
    ui.shake();
    await ui.sleep(620);
    await playSequence(final.success, token);
  } else {
    S.hp -= diff().penalty;
    S.score -= 30;
    ui.damageFx();
    await playSequence(final.failure, token);
  }
  if (token !== S.token) return;
  if (S.hp <= 0) {
    gameOver();
    return;
  }
  await finishGame();
}

/* ══════════════════════════════════════════════════════════════
   verdict
   ══════════════════════════════════════════════════════════════ */
function fallbackQuote(rank) {
  if (S.mode === 'jensen') {
    return rank === 'C'
      ? 'Elizabeth Warren：时间线不会撒谎，Mr. Huang。'
      : '黄仁勋：我没有用国家安全做交易。';
  }
  return rank === 'C'
    ? '黄仁勋：你们没有证据。'
    : 'John Kennedy：至少你的设备比你的婚姻诚实。';
}

function fillVerdict(rank, data) {
  qs('#rank-stamp').textContent = rank;
  qs('#rank-stamp').dataset.rank = rank;
  qs('#verdict-headline').textContent = data.headline;
  qs('#verdict-body').textContent = data.body;
  qs('#verdict-ai-line').innerHTML = `
    <span class="ai-tag">${data.source === 'ai' ? 'AI DIRECTOR · DEEPSEEK' : 'PRE-WRITTEN ENDING'}</span><br />
    ${ui.escapeHtml(data.ai_line || data.deck || '')}`;
  const elapsed = Math.max(1, Math.floor((Date.now() - S.startedAt) / 1000));
  const stats = [
    [`${S.breaks}/3`, '击穿防线'],
    [`${S.presses}`, '追问次数'],
    [`${S.wrongs}`, '错误异议'],
    [`${Math.max(0, S.hp)}/${S.maxHp}`, '剩余信誉']
  ];
  qs('#verdict-stats').innerHTML = stats.map(([v, l]) => `<div class="verdict-stat"><b>${v}</b><span>${l}</span></div>`).join('');
  qs('#verdict-quotes').innerHTML = `
    ${data.quote ? `<div class="verdict-quote">${ui.escapeHtml(data.quote)}</div>` : ''}
    <div class="verdict-quote"><b>${ui.escapeHtml(CASE.committee)}</b> · 听证会于 ${new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })} 休会 · 用时 ${Math.floor(elapsed / 60)} 分 ${elapsed % 60} 秒</div>`;
}

async function finishGame() {
  S.phase = 'done';
  S.finished = true;
  stopTimer();
  setFinalMode(false);
  const { rank } = rankFor(S.score);
  const ending = ENDINGS[S.mode][rank];
  recordBest(S.mode, rank, S.score);
  audio.setScene('verdict');
  try { audio.sfx('verdict'); } catch {}
  ui.setScreen('verdict');
  fillVerdict(rank, { ...ending, source: 'local', ai_line: ending.body.slice(0, 80) });
  if (isAIReady()) {
    qs('#verdict-ai-line').innerHTML = `<span class="ai-tag">AI DIRECTOR · DEEPSEEK</span><br />AI 正在写明天的头版…`;
    try {
      const aiData = await generateVerdict({
        mode: S.mode,
        rank,
        score: S.score,
        stats: { breaks: S.breaks, presses: S.presses, wrongs: S.wrongs, hp: S.hp, hints: S.hints },
        player: playerChar()
      });
      fillVerdict(rank, aiData);
    } catch (err) {
      fillVerdict(rank, { ...ending, source: 'local', ai_line: `AI 头条生成失败，已使用预写结局：${err.message}` });
    }
  }
}

/* ══════════════════════════════════════════════════════════════
   game over
   ══════════════════════════════════════════════════════════════ */
function gameOver() {
  stopTimer();
  S.phase = 'gameover';
  showCrossUI(false);
  const body = `
    <div class="gameover-panel">
      <div class="gameover-kicker">HEARING LOST · CONTEMPT</div>
      <h2>${S.mode === 'jensen' ? '信誉破产' : '质询失控'}</h2>
      <p>${S.mode === 'jensen'
        ? '你连续出示了错误的证物。委员会抓住了你的破绽，把“合理怀疑”变成了“不可信”。NVIDIA 董事会召开紧急会议。'
        : '你连续出示了错误的证物。证人抓住了你的破绽，委员会主席不得不敲槌暂停。晚间新闻已经在剪你的片段。'}</p>
      <div class="gameover-actions">
        <button class="btn btn-primary" type="button" id="go-retry">重试本幕</button>
        <button class="btn" type="button" id="go-title">回到标题</button>
      </div>
    </div>`;
  ui.openModal({ title: '听证会暂停', subtitle: 'THE CHAIR RECESSES THE HEARING', body, className: 'modal--narrow' });
  qs('#go-retry')?.addEventListener('click', () => {
    ui.closeModal();
    S.hp = S.maxHp;
    S.score = Math.max(0, S.score - 50);
    S.passiveUsed = {};
    beginAct(S.actIndex);
  });
  qs('#go-title')?.addEventListener('click', () => {
    ui.closeModal();
    S.phase = 'idle';
    S.active = false;
    audio.setScene('title');
    ui.setScreen('title');
  });
}

/* ══════════════════════════════════════════════════════════════
   public API
   ══════════════════════════════════════════════════════════════ */
export const game = {
  get state() { return S; },

  start({ mode, playerId, difficulty }) {
    S.mode = mode === 'jensen' ? 'jensen' : 'senator';
    S.playerId = S.mode === 'jensen' ? 'jensen' : (playerId || loadSettings().playerSenator || 'warren');
    S.difficulty = DIFFICULTIES[difficulty] ? difficulty : 'rehearsal';
    S.hp = diff().hp;
    S.maxHp = diff().hp;
    S.opponentHp = 3;
    S.maxOpponentHp = 3;
    S.actIndex = 0;
    S.score = 0;
    S.breaks = 0;
    S.presses = 0;
    S.wrongs = 0;
    S.hints = 0;
    S.startedAt = Date.now();
    S.selected = 0;
    S.pressed = new Set();
    S.used = new Set();
    S.testimony = null;
    S.testimonyPromise = null;
    S.currentAct = null;
    S.leftChar = null;
    S.rightChar = null;
    S.finalCorrect = false;
    S.finished = false;
    S.phase = 'brief';
    S.active = true;
    S.passiveUsed = {};
    S.recordFilter = 'all';
    S.recordSelected = null;
    timerLeft = 300;
    updateHUD();
    renderBrief();
    audio.setScene('title');
    ui.setScreen('brief');
  },

  async enterHearing() {
    if (!S.active) return;
    S.phase = 'intro';
    audio.setScene('hearing');
    try { audio.sfx('gavel'); } catch {}
    ui.setScreen('game');
    await beginAct(0);
  },

  openRecord,
  closeRecord,
  press: pressSelected,
  hint,
  present: presentEvidence,
  advance: advanceDialogue,
  startFinalStrike,
  finishGame,

  replay() {
    const config = { mode: S.mode, playerId: S.playerId, difficulty: S.difficulty };
    game.start(config);
  },

  restartCurrent() {
    if (!S.currentAct) return;
    S.hp = S.maxHp;
    S.score = Math.max(0, S.score - 50);
    S.passiveUsed = {};
    beginAct(S.actIndex);
  }
};

/* ══════════════════════════════════════════════════════════════
   bindings
   ══════════════════════════════════════════════════════════════ */
function onKey(e) {
  const target = e.target;
  if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
  if (qs('#modal-root')?.children.length) return;
  if (qs('#evidence-drawer')?.classList.contains('is-open')) {
    if (e.key === 'Escape') { closeRecord(); e.preventDefault(); }
    return;
  }
  if (!qs('#screen-game')?.classList.contains('is-active')) return;
  if (S.phase === 'cross') {
    if (['1', '2', '3', '4'].includes(e.key)) {
      selectStatement(Number(e.key) - 1);
      e.preventDefault();
    } else if (e.key.toLowerCase() === 'q') {
      pressSelected();
      e.preventDefault();
    } else if (e.key.toLowerCase() === 'e') {
      openRecord();
      e.preventDefault();
    } else if (e.key.toLowerCase() === 'r') {
      openRecord();
      e.preventDefault();
    } else if (e.key.toLowerCase() === 'h') {
      hint();
      e.preventDefault();
    }
  } else if (e.key === ' ' || e.key === 'Enter') {
    advanceDialogue();
    e.preventDefault();
  }
}

export function bindGame() {
  if (bound) return;
  bound = true;
  qs('#dialogue-next')?.addEventListener('click', advanceDialogue);
  qs('#dialogue')?.addEventListener('click', (e) => {
    if (e.target.closest('button, a, input')) return;
    advanceDialogue();
  });
  qs('#btn-press')?.addEventListener('click', pressSelected);
  qs('#btn-present')?.addEventListener('click', openRecord);
  qs('#btn-record')?.addEventListener('click', openRecord);
  qs('#btn-hint')?.addEventListener('click', hint);
  qs('#act-press')?.addEventListener('click', pressSelected);
  qs('#act-present')?.addEventListener('click', openRecord);
  qs('#act-hint')?.addEventListener('click', hint);
  qs('#btn-skip-ai')?.addEventListener('click', () => {
    if (!S.currentAct) return;
    S.testimony = prepareTestimony(localTestimony(S.currentAct), S.currentAct);
    S.skipDeferred?.resolve('skip');
    qs('#thinking').hidden = true;
    ui.toast('已切换到预写证词。', 'info');
  });
  qs('#btn-enter-hearing')?.addEventListener('click', () => game.enterHearing());
  qs('#btn-replay')?.addEventListener('click', () => game.replay());
  document.addEventListener('keydown', onKey);
}

bindGame();
