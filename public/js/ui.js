import { audio } from './audio.js';

export const qs = (sel, root = document) => root.querySelector(sel);
export const qsa = (sel, root = document) => [...root.querySelectorAll(sel)];
export const el = (tag, cls, html) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (html != null) node.innerHTML = html;
  return node;
};
export const escapeHtml = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
export const fmt = (n) => new Intl.NumberFormat('en-US').format(n);

/* ───────────────────── typewriter ───────────────────── */
let activeTyper = null;

export function typewriter(target, text, opts = {}) {
  const { speed = 18, jitter = 10, sound = true, onDone = null } = opts;
  return new Promise((resolve) => {
    if (!target) return resolve();
    target.textContent = '';
    const full = String(text ?? '');
    let i = 0;
    let ended = false;
    let timer = null;
    const finish = () => {
      if (ended) return;
      ended = true;
      if (timer) clearTimeout(timer);
      target.textContent = full;
      if (activeTyper && activeTyper.finish === finish) activeTyper = null;
      if (onDone) onDone();
      resolve();
    };
    const step = () => {
      if (ended) return;
      i += 1;
      target.textContent = full.slice(0, i);
      if (sound && i % 4 === 0) {
        try { audio.sfx('type'); } catch {}
      }
      if (i >= full.length) {
        finish();
        return;
      }
      timer = setTimeout(step, speed + Math.random() * jitter);
    };
    activeTyper = { finish };
    step();
  });
}

export function skipTyping() {
  if (activeTyper) activeTyper.finish();
}

export function isTyping() {
  return Boolean(activeTyper);
}

/* ───────────────────── toast ───────────────────── */
export function toast(message, type = 'info', duration = 3200) {
  const root = qs('#toast-root');
  if (!root) return;
  const node = el('div', `toast toast--${type}`, escapeHtml(message));
  root.appendChild(node);
  setTimeout(() => {
    node.style.transition = 'opacity .25s, transform .25s';
    node.style.opacity = '0';
    node.style.transform = 'translateY(-6px)';
    setTimeout(() => node.remove(), 280);
  }, duration);
}

/* ───────────────────── screen router ───────────────────── */
export function setScreen(id) {
  const target = qs(`#screen-${id}`);
  if (!target) return;
  qsa('.screen.is-active').forEach((s) => {
    if (s !== target) s.classList.remove('is-active');
  });
  target.classList.add('is-active');
  const scroller = target.querySelector('.mode-main, .brief-main, .select-main, .verdict-main, .chat-main');
  if (scroller) scroller.scrollTop = 0;
}

/* ───────────────────── FX ───────────────────── */
export function flash(kind = 'white') {
  const node = qs(kind === 'red' ? '.fx-damage' : '.fx-flash');
  if (!node) return;
  node.classList.remove('white-flash', 'red-flash');
  void node.offsetWidth;
  node.classList.add(kind === 'red' ? 'red-flash' : 'white-flash');
  setTimeout(() => node.classList.remove('white-flash', 'red-flash'), 600);
}

export function shake() {
  const app = qs('#app');
  if (!app) return;
  app.classList.remove('app-shake');
  void app.offsetWidth;
  app.classList.add('app-shake');
  setTimeout(() => app.classList.remove('app-shake'), 520);
}

export function objectionFx() {
  const node = qs('#fx-objection');
  if (!node) return;
  node.classList.remove('is-on');
  void node.offsetWidth;
  node.classList.add('is-on');
  try { audio.sfx('objection'); } catch {}
  setTimeout(() => node.classList.remove('is-on'), 1000);
}

export function sustainedFx() {
  const node = qs('#fx-sustained');
  if (!node) return;
  node.classList.remove('is-on');
  void node.offsetWidth;
  node.classList.add('is-on');
  try { audio.sfx('damage'); } catch {}
  setTimeout(() => node.classList.remove('is-on'), 1000);
}

export function damageFx() {
  flash('red');
  shake();
  try { audio.sfx('damage'); } catch {}
}

/* ───────────────────── modal ───────────────────── */
let modalCleanup = null;

export function closeModal() {
  const root = qs('#modal-root');
  if (!root) return;
  if (modalCleanup) {
    try { modalCleanup(); } catch {}
    modalCleanup = null;
  }
  root.innerHTML = '';
}

export function openModal({ title, subtitle = '', body = '', className = '', headRight = '', onMount = null, onClose = null, closeLabel = '关闭' }) {
  closeModal();
  const root = qs('#modal-root');
  if (!root) return null;
  const backdrop = el('div', 'modal-backdrop');
  const modal = el('div', `modal ${className}`.trim());
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML = `
    <div class="modal-head">
      <div>
        <h2>${escapeHtml(title)}</h2>
        ${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ''}
      </div>
      <div class="modal-head-right">
        ${headRight}
        <button class="modal-close" type="button" aria-label="${escapeHtml(closeLabel)}">×</button>
      </div>
    </div>
    <div class="modal-body"></div>`;
  const bodyNode = modal.querySelector('.modal-body');
  if (body instanceof Node) bodyNode.appendChild(body);
  else bodyNode.innerHTML = body;
  backdrop.appendChild(modal);
  root.appendChild(backdrop);
  document.body.classList.add('modal-open');

  const close = () => {
    closeModal();
    document.body.classList.remove('modal-open');
    if (onClose) onClose();
  };
  modal.querySelector('.modal-close').addEventListener('click', close);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  window.addEventListener('keydown', onKey);
  modalCleanup = () => {
    window.removeEventListener('keydown', onKey);
    document.body.classList.remove('modal-open');
  };
  setTimeout(() => {
    const focusable = modal.querySelector('input, button, select, textarea, [tabindex]');
    if (focusable) focusable.focus({ preventScroll: true });
  }, 40);
  if (onMount) onMount(modal, close);
  return { modal, close };
}

/* ───────────────────── icons ───────────────────── */
const ICONS = {
  document: '<path d="M7 3h7l4 4v14H7z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M14 3v5h5M10 12h5M10 15h5M10 18h3" fill="none" stroke="currentColor" stroke-width="1.3"/>',
  photo: '<rect x="4" y="6" width="16" height="13" rx="1" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="9" cy="11" r="1.6" fill="currentColor"/><path d="M4 17l5-5 4 4 3-3 4 4" fill="none" stroke="currentColor" stroke-width="1.4"/>',
  video: '<rect x="3" y="6" width="12" height="12" rx="1" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M15 10l6-3v10l-6-3z" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  testimony: '<path d="M4 5h16v10H9l-5 4z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 9h8M8 12h5" stroke="currentColor" stroke-width="1.3"/>',
  timeline: '<path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="11" cy="18" r="2" fill="currentColor"/>',
  financial: '<path d="M4 19h16M6 16V9M11 16V5M16 16v-4M21 16v-8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  legal: '<path d="M12 3v18M5 7h14M7 7l-3 7h6L7 7zM17 7l-3 7h6l-3-7z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 4h16" stroke="currentColor" stroke-width="1.5"/>',
  quote: '<path d="M5 7h5v5H7c0 3 1 4 3 5M14 7h5v5h-3c0 3 1 4 3 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  news: '<rect x="4" y="5" width="16" height="14" rx="1" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7 8h6M7 11h10M7 14h10M7 17h6" stroke="currentColor" stroke-width="1.2"/>',
  person: '<circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  book: '<path d="M4 5h7v15H4zM13 5h7v15h-7z" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  laugh: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 10c1-1 2-1 3 0M13 10c1-1 2-1 3 0M8 15c2 2 6 2 8 0" fill="none" stroke="currentColor" stroke-width="1.4"/>',
  hawk: '<path d="M4 16c4-1 6-4 8-8 1 3 3 5 8 5-3 3-6 5-10 5-2 0-4 1-6 2z" fill="none" stroke="currentColor" stroke-width="1.4"/>',
  chart: '<path d="M4 20V4M4 20h16M8 16l4-6 3 3 5-8" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
  fist: '<path d="M7 12V7a2 2 0 014 0v5-6a2 2 0 014 0v6-4a2 2 0 014 0v9c0 4-3 6-7 6-3 0-5-2-7-5l-2-3a2 2 0 013-3z" fill="none" stroke="currentColor" stroke-width="1.4"/>',
  flame: '<path d="M12 3c1 4-3 5-3 9a3 3 0 006 0c0-2-1-3-1-3 3 2 4 4 4 7a6 6 0 11-12 0c0-5 5-8 6-13z" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  gavel: '<path d="M5 19h9M8 16l7-7M12 4l8 8M9 7l4-4 8 8-4 4z" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  chip: '<rect x="7" y="7" width="10" height="10" rx="1" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="10" y="10" width="4" height="4" fill="currentColor"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" stroke="currentColor" stroke-width="1.3"/>',
  info: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 10v6M12 7.5v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
};

export function icon(name, cls = 'record-icon') {
  const p = ICONS[name] || ICONS.info;
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" aria-hidden="true">${p}</svg>`;
}

export function partyColor(p) {
  return { R: '#c84b4b', D: '#5a8fd8', W: '#76b900', H: '#c9a227', X: '#9aa0a6', J: '#b9a7ff' }[p] || '#888';
}
export function partyLabel(p) {
  return { R: '共和党', D: '民主党', W: '证人', H: '众议院', X: '行政', J: '司法' }[p] || p;
}
export const kindLabel = {
  document: '文件', photo: '照片', video: '影像', testimony: '证词', timeline: '时间线',
  financial: '财务', legal: '法律', quote: '引语', news: '报道', person: '人物'
};

export function pipsHTML(current, max, low = false) {
  return Array.from({ length: max }, (_, i) => `<i class="${i < current ? (low ? 'is-on is-low' : 'is-on') : ''}"></i>`).join('');
}

export function copyText(text) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text).catch(() => {});
  return Promise.resolve();
}

export function setPressed(button, on) {
  if (!button) return;
  button.classList.toggle('is-active', on);
  button.setAttribute('aria-pressed', on ? 'true' : 'false');
}
