/**
 * STATIC DEMO — no API key, no server, no model.
 *
 * This is deliberately a different experience from the full game: it replays
 * the authored 12-scene records and keeps the "with a key you can do more"
 * affordance visible at every step. 12/10 stays fixed even in the full game,
 * because the real hearing was classified and had no public transcript.
 */
import { HEARINGS, getHearing } from './hearings.js';
import { CHARACTERS } from './data.js';
import { renderPortrait } from './portraits.js';

const GITHUB = 'https://github.com/fishender/turnaround-hearing';
const RUN = GITHUB + '#现在怎么玩';
const langParam = new URLSearchParams(location.search).get('lang');
const state = {
  lang: langParam === 'en' ? 'en' : 'zh',
  view: 'home',
  hearing: '1204',
  scene: 0,
  phase: 'question',
  version: '—'
};

const TEXT = {
  zh: {
    demo: '静态试玩',
    noKey: '无需 Key',
    twoHearings: '两场听证会 · 固定 12 幕',
    homeKicker: 'TURNAROUND HEARING · STATIC DEMO',
    homeTitle: '先走一遍记录。',
    homeLead: '不用安装、不用 Key、不用等模型。选一场听证会，按公开记录走完 12 幕。',
    choose: '选择听证会',
    publicTag: '公开 · 记录重演',
    publicDesc: '12 幕固定记录。带 Key 的完整版可以自由发言、激怒议员、进入 24 轮延长听证。',
    closedTag: '闭门 · 公开记录重构',
    closedDesc: 'HPSCI 闭门会，没有公开 transcript。12 幕按公开声明与会后发言重构；不开放即兴。',
    open: '进入试玩',
    keyBannerTitle: '你正在玩无 Key 演示版',
    keyBannerText: '固定 12 幕，不能自由发言。带 Key 更好玩：自由输入、与议员对骂、累计 5 段警告，并在 12/4 拖到第 24 轮。',
    keyCta: '看看带 Key 能做什么',
    keyShort: 'KEY',
    fullVersion: '完整版',
    github: 'GitHub',
    language: 'English',
    back: '返回选择',
    act: '第 {n} 幕',
    scene: '第 {n} / {total} 幕',
    answerAs: '按公开记录回答',
    next: '下一幕',
    finish: '走到结局',
    lockedTitle: '这里不能输入。',
    lockedDesc: '这是固定演示。带 Key 后，你可以在这里自由发言、挑衅议员、把听证会拖到 24 轮。',
    demoStamp: 'DEMO · 固定台词',
    witness: '证人',
    you: '你 · 黄仁勋',
    narration: '记录',
    keyModalTitle: '带 Key 的完整版',
    keyModalLead: '同一个游戏，多一层实时叙事。',
    benefit1: '12/4 公开续会：自由输入，DeepSeek 现场回应，5 段警告，24 轮延长听证。',
    benefit2: '你可以认真质证，也可以荒诞、搞笑、和议员对骂——只有真正辱骂/威胁才累计警告。',
    benefit3: '12/10 闭门会：带 Key 也保持固定重构。真实的闭门会没有公开 transcript，不能假装知道密室内容。',
    steps: '本地开启完整版',
    step1: 'git clone ' + GITHUB + '.git',
    step2: 'DEEPSEEK_API_KEY=你的key npm start',
    step3: '打开 http://127.0.0.1:4173',
    close: '关闭',
    comparison: '试玩版 vs 完整版',
    free: '自由发言',
    fixed: '固定 12 幕',
    warning: '5 段警告',
    rounds: '24 轮延长听证',
    yes: '有',
    no: '没有',
    endingLead: '你刚刚走完的是一段固定的公开记录。',
    endingKey: '带 Key 的完整版可以让你在关键时刻改变方向：自由回答、挑衅、道歉、对骂，或把听证会拖到第 24 轮。',
    replay: '再走一遍',
    home: '回到选择',
    version: '版本',
    loading: '正在打开记录…',
    demoFooter: '静态试玩 · 不调用模型 · 不收集访客数据',
    closedFixed: '12/10 即使有 Key 也保持固定重构。',
    keyNote: '试玩不需要 Key；完整版需要 DeepSeek Key。'
  },
  en: {
    demo: 'STATIC DEMO',
    noKey: 'NO KEY',
    twoHearings: 'TWO HEARINGS · 12 SCENES EACH',
    homeKicker: 'TURNAROUND HEARING · STATIC DEMO',
    homeTitle: 'Walk the record first.',
    homeLead: 'No install. No key. No waiting for a model. Pick a hearing and play its 12 authored scenes.',
    choose: 'CHOOSE A HEARING',
    publicTag: 'PUBLIC · RECORD REPLAY',
    publicDesc: '12 fixed scenes. With a key, the full version lets you answer freely, provoke senators, and push the December 4 hearing to round 24.',
    closedTag: 'CLOSED · PUBLIC-RECORD RECONSTRUCTION',
    closedDesc: 'The HPSCI closed session had no public transcript. 12 scenes reconstructed from public statements and post-hearing remarks. No free play.',
    open: 'ENTER DEMO',
    keyBannerTitle: 'You are playing the no-key demo',
    keyBannerText: '12 fixed scenes, no free input. With a key it gets better: type freely, trade insults, collect five warnings, and push December 4 to round 24.',
    keyCta: 'See what a key unlocks',
    keyShort: 'KEY',
    fullVersion: 'FULL VERSION',
    github: 'GitHub',
    language: '中文',
    back: 'Back to choice',
    act: 'ACT {n}',
    scene: 'SCENE {n} / {total}',
    answerAs: 'Answer on the public record',
    next: 'Next scene',
    finish: 'Go to ending',
    lockedTitle: 'You cannot type here.',
    lockedDesc: 'This is a fixed demo. With a key, you can type freely, provoke senators, and push the hearing to round 24.',
    demoStamp: 'DEMO · FIXED LINES',
    witness: 'WITNESS',
    you: 'You · Jensen Huang',
    narration: 'RECORD',
    keyModalTitle: 'The full version with a key',
    keyModalLead: 'The same game, with a live narrative layer.',
    benefit1: 'December 4: free input, live DeepSeek responses, five warnings, and a 24-round extended hearing.',
    benefit2: 'Play it straight, absurd, or combative. Only genuine abuse, threats or contempt accumulate warnings.',
    benefit3: 'December 10 stays a fixed reconstruction even with a key. The real closed hearing had no public transcript; the game will not pretend to know what was said inside.',
    steps: 'Run the full version locally',
    step1: 'git clone ' + GITHUB + '.git',
    step2: 'DEEPSEEK_API_KEY=your-key npm start',
    step3: 'Open http://127.0.0.1:4173',
    close: 'Close',
    comparison: 'DEMO vs FULL VERSION',
    free: 'Free input',
    fixed: 'Fixed 12 scenes',
    warning: 'Five warnings',
    rounds: '24-round extension',
    yes: 'Yes',
    no: 'No',
    endingLead: 'What you just walked was a fixed public record.',
    endingKey: 'With a key, you can change direction at the key moments: answer freely, provoke, apologize, fight back, or push the hearing to round 24.',
    replay: 'Walk it again',
    home: 'Back to choice',
    version: 'VERSION',
    loading: 'Opening the record…',
    demoFooter: 'Static demo · no model · no visitor tracking',
    closedFixed: 'December 10 stays fixed even with a key.',
    keyNote: 'The demo needs no key; the full version needs a DeepSeek key.'
  }
};

const t = (key, vars = {}) => {
  const value = TEXT[state.lang]?.[key] ?? TEXT.zh[key] ?? key;
  return String(value).replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
};
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function speaker(id) {
  if (id === 'player') return { name: t('you'), role: '' };
  const c = CHARACTERS[id];
  if (!c) return { name: id || '—', role: '' };
  return { name: c.name, role: state.lang === 'en' ? (c.roleEn || c.role) : c.role };
}
function portrait(id) {
  const c = CHARACTERS[id] || CHARACTERS.scott;
  return `<div class="portrait">${renderPortrait(c, { expression: 'neutral' })}</div>`;
}
function header() {
  return `<header class="topbar">
    <a class="brand" href="?lang=${state.lang}"><span class="brand-mark">§</span><span><b>逆转听证会</b><small>TURNAROUND HEARING</small></span></a>
    <div class="top-actions">
      <span class="version" data-version>v${esc(state.version)}</span>
      <button class="ghost small" data-lang>${t('language')}</button>
      <a class="ghost small" href="${GITHUB}" target="_blank" rel="noopener">${t('github')}</a>
    </div>
  </header>`;
}
function keyBanner() {
  return `<div class="key-banner">
    <span class="key-pill">🔑 ${t('keyShort')}</span>
    <div class="key-copy"><b>${t('keyBannerTitle')}</b><span>${t('keyBannerText')}</span></div>
    <button class="key-button" data-key>${t('keyCta')}</button>
  </div>`;
}
function home() {
  const cards = ['1204', '1210'].map((id) => {
    const h = HEARINGS[id];
    const title = state.lang === 'en' ? h.titleEn : h.titleZh;
    const tag = state.lang === 'en' ? h.tagEn : h.tagZh;
    const desc = state.lang === 'en' ? h.descEn : h.descZh;
    const who = id === '1204' ? 'jensen' : 'crawford';
    return `<button class="hearing-card${id === '1210' ? ' is-closed' : ''}" data-hearing="${id}">
      <div class="card-portrait">${portrait(who)}</div>
      <div class="card-copy">
        <span class="card-num">${id === '1204' ? '01' : '02'}</span>
        <div class="card-tag">${esc(tag)}</div>
        <h2>${esc(title)}</h2>
        <p>${esc(desc)}</p>
        <span class="card-cta">${t('open')} →</span>
      </div>
    </button>`;
  }).join('');
  return `${header()}${keyBanner()}<main class="home">
    <div class="eyebrow">${t('homeKicker')}</div>
    <h1>${t('homeTitle')}</h1>
    <p class="home-lead">${t('homeLead')}</p>
    <div class="section-label">${t('choose')}</div>
    <div class="hearing-grid">${cards}</div>
    <div class="home-foot">
      <span>${t('demoFooter')}</span>
      <a href="${RUN}" target="_blank" rel="noopener">${t('fullVersion')} →</a>
    </div>
  </main>`;
}
function renderBlocks(blocks) {
  return (blocks || []).map((b) => {
    if (b.type === 'dialogue') {
      const s = speaker(b.speaker);
      return `<div class="line"><div class="line-who">${esc(s.name)}${s.role ? `<small>${esc(s.role)}</small>` : ''}</div><p>${esc(b.text)}</p></div>`;
    }
    return `<p class="narration">${esc(b.text)}</p>`;
  }).join('');
}
function player() {
  const h = getHearing(state.hearing, state.lang);
  const scene = h.scenes[state.scene];
  if (!scene) { state.view = 'ending'; return ending(); }
  const beat = h.beats[scene.beatIndex] || h.beats[0];
  const s = speaker(scene.speaker);
  const isLast = state.scene >= h.scenes.length - 1;
  const revealed = state.phase === 'answer';
  return `${header()}${keyBanner()}<main class="play">
    <div class="play-top">
      <button class="back" data-home>← ${t('back')}</button>
      <div class="play-meta"><span class="demo-dot">● ${t('demo')}</span><span>${esc(h.meta.title)}</span><span>${t('scene', { n: state.scene + 1, total: h.scenes.length })}</span></div>
      <div class="play-act">${t('act', { n: beat.n })} · ${esc(state.lang === 'en' ? beat.en : beat.title)}</div>
    </div>
    <section class="stage">
      <div class="stage-bg"></div>
      <div class="stage-witness">
        <div class="stage-portrait">${portrait('jensen')}</div>
        <span>${t('you')}</span>
      </div>
      <div class="stage-speaker">
        <div class="stage-portrait">${portrait(scene.speaker)}</div>
        <div class="stage-name"><b>${esc(s.name)}</b><span>${esc(s.role)}</span></div>
      </div>
      <div class="demo-stamp">${t('demoStamp')}</div>
    </section>
    <section class="script">
      ${renderBlocks(scene.question)}
      ${revealed ? `<div class="player-answer"><div class="line-who">${t('you')}</div><p>${esc(scene.defaultAnswer)}</p></div>` : ''}
    </section>
    <div class="play-actions">
      <button class="primary" data-advance>${revealed ? (isLast ? t('finish') : t('next')) : t('answerAs')} →</button>
      <span>${t('demoStamp')}</span>
    </div>
    <div class="locked-input">
      <span class="lock">🔒</span>
      <div><b>${t('lockedTitle')}</b><span>${t('lockedDesc')}</span></div>
      <button class="key-button" data-key>${t('keyCta')}</button>
    </div>
  </main>`;
}
function ending() {
  const h = getHearing(state.hearing, state.lang);
  const e = h.ending.ending;
  return `${header()}${keyBanner()}<main class="ending">
    <div class="eyebrow">${t('demo')} · ${esc(e.outcome)}</div>
    <h1>${esc(e.headline)}</h1>
    <p class="ending-body">${esc(e.body)}</p>
    <div class="ending-box">
      <h2>${t('keyModalTitle')}</h2>
      <p>${t('endingLead')}</p>
      <p>${t('endingKey')}</p>
      ${state.hearing === '1210' ? `<p class="muted">${t('closedFixed')}</p>` : ''}
      <div class="compare">
        <div></div><div>${t('demo')}</div><div>${t('fullVersion')}</div>
        <div>${t('free')}</div><div>${t('no')}</div><div>${t('yes')}</div>
        <div>${t('warning')}</div><div>${t('no')}</div><div>${t('yes')}</div>
        <div>${t('rounds')}</div><div>${t('no')}</div><div>${t('yes')}</div>
      </div>
      <div class="ending-actions">
        <button class="primary" data-key>${t('keyCta')}</button>
        <button class="ghost" data-replay>${t('replay')}</button>
        <button class="ghost" data-home>${t('home')}</button>
      </div>
    </div>
  </main>`;
}
function keyModal() {
  return `<div class="modal-backdrop" id="key-modal" hidden>
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="key-title">
      <button class="modal-close" data-close aria-label="${t('close')}">×</button>
      <div class="eyebrow">${t('key')}</div>
      <h2 id="key-title">${t('keyModalTitle')}</h2>
      <p class="modal-lead">${t('keyModalLead')}</p>
      <ul class="benefits">
        <li>${t('benefit1')}</li>
        <li>${t('benefit2')}</li>
        <li>${t('benefit3')}</li>
      </ul>
      <div class="steps">
        <b>${t('steps')}</b>
        <code>${t('step1')}</code>
        <code>${t('step2')}</code>
        <code>${t('step3')}</code>
      </div>
      <p class="muted">${t('keyNote')}</p>
      <div class="ending-actions">
        <a class="primary" href="${GITHUB}" target="_blank" rel="noopener">${t('fullVersion')} →</a>
        <button class="ghost" data-close>${t('close')}</button>
      </div>
    </div>
  </div>`;
}
function render() {
  document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
  document.title = state.lang === 'en' ? 'Turnaround Hearing · Static Demo' : '逆转听证会 · 静态试玩';
  const body = state.view === 'home' ? home() : state.view === 'ending' ? ending() : player();
  document.getElementById('app').innerHTML = body + keyModal();
  // GitHub Pages can be slow on the first paint; the portraits are the
  // identity of the demo, so do not leave them as lazy SVGs.
  document.querySelectorAll('.portrait-photo').forEach((img) => { img.loading = 'eager'; });
  const modal = document.getElementById('key-modal');
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeKey(); });
}
function openKey() {
  const modal = document.getElementById('key-modal');
  if (!modal) return;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modal.querySelector('[data-close]')?.focus();
}
function closeKey() {
  const modal = document.getElementById('key-modal');
  if (!modal) return;
  modal.hidden = true;
  document.body.classList.remove('modal-open');
}
function advance() {
  const h = getHearing(state.hearing, state.lang);
  if (state.phase === 'question') { state.phase = 'answer'; render(); return; }
  if (state.scene >= h.scenes.length - 1) { state.view = 'ending'; render(); return; }
  state.scene += 1;
  state.phase = 'question';
  render();
}
function switchLang() {
  state.lang = state.lang === 'en' ? 'zh' : 'en';
  const url = new URL(location.href);
  url.searchParams.set('lang', state.lang);
  history.replaceState(null, '', url);
  render();
}
function startHearing(id) {
  state.hearing = id === '1210' ? '1210' : '1204';
  state.scene = 0;
  state.phase = 'question';
  state.view = 'play';
  render();
}
function goHome() { state.view = 'home'; render(); }
function replay() { state.scene = 0; state.phase = 'question'; state.view = 'play'; render(); }
function bind() {
  document.addEventListener('click', (e) => {
    const keyBtn = e.target.closest('[data-key]');
    if (keyBtn) { openKey(); return; }
    const close = e.target.closest('[data-close]');
    if (close) { closeKey(); return; }
    const lang = e.target.closest('[data-lang]');
    if (lang) { switchLang(); return; }
    const hearing = e.target.closest('[data-hearing]');
    if (hearing) { startHearing(hearing.dataset.hearing); return; }
    const homeBtn = e.target.closest('[data-home]');
    if (homeBtn) { goHome(); return; }
    const replayBtn = e.target.closest('[data-replay]');
    if (replayBtn) { replay(); return; }
    const adv = e.target.closest('[data-advance]');
    if (adv) { advance(); return; }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeKey(); });
}
async function loadVersion() {
  try {
    const r = await fetch('../package.json', { cache: 'no-store' });
    if (!r.ok) return;
    const p = await r.json();
    if (p.version) {
      state.version = p.version;
      document.querySelectorAll('[data-version]').forEach((n) => { n.textContent = `v${p.version}`; });
    }
  } catch {}
}
bind();
render();
loadVersion();
