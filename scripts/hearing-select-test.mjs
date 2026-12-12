import fs from 'node:fs/promises';
import { launchChrome, openPage } from './cdp-lib.mjs';
const token = process.env.ACCESS_TOKEN || (await fs.readFile('/tmp/th-access-token', 'utf8')).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9399, profile: '/tmp/chrome-hearing-select' });
const cdp = await openPage({ port, url: `http://127.0.0.1:4173/?token=${encodeURIComponent(token)}`, width: 1440, height: 900 });
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
cdp.on('Log.entryAdded', (p) => { if (p.entry?.level === 'error') errors.push(p.entry.text); });
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const text = (sel) => cdp.eval(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`);
const waitFor = async (fn, label, timeout = 90000) => {
  const start = Date.now();
  while (Date.now() - start < timeout) { if (await fn()) return; await sleep(400); }
  throw new Error('timeout: ' + label);
};
await sleep(900);
if (await cdp.eval(`!!document.querySelector('#key-gate-start')`)) { await click('#key-gate-start'); await sleep(600); }
const title = await text('#screen-title');
if (!title.includes('12月4日') || !title.includes('12月10日')) throw new Error('hearing choices missing');
if (!(await cdp.eval(`!!document.querySelector('#start-1210')`))) throw new Error('1210 start button missing');
await cdp.screenshot('logs/screens/two-hearings-title.png');
await click('#start-1210');
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) === 1, 'closed opening');
await sleep(700);
const state = JSON.parse(await cdp.eval(`JSON.stringify({
  closed: document.querySelector('#screen-story')?.classList.contains('is-closed-door'),
  date: document.querySelector('#story-date')?.textContent,
  live: document.querySelector('#story-live')?.textContent,
  clock: document.querySelector('#story-clock')?.textContent,
  mode: document.querySelector('#story-mode-label')?.textContent,
  hint: document.querySelector('#advice-hint')?.textContent,
  inputDisabled: document.querySelector('#story-input')?.disabled,
  sendDisabled: document.querySelector('#story-send')?.disabled,
  cards: document.querySelectorAll('#advice-list .advice-card').length,
  lockedNote: document.querySelector('.advice-locked-note')?.textContent,
  pressDisplay: getComputedStyle(document.querySelector('.press-row')).display,
  speaker: document.querySelector('#speech-name')?.textContent,
  speech: document.querySelector('#speech-text')?.textContent,
  card: document.querySelector('.advice-card .advice-text')?.textContent
})`));
console.log('closed state', JSON.stringify(state));
if (!state.closed) throw new Error('closed-door class missing');
if (state.date !== '2026.12.10 / CLOSED') throw new Error('date wrong: ' + state.date);
if (state.live !== 'SCIF') throw new Error('live label wrong: ' + state.live);
if (!state.mode.includes('闭门重构')) throw new Error('mode wrong: ' + state.mode);
if (!state.inputDisabled || !state.sendDisabled) throw new Error('free input not disabled');
if (state.cards !== 1) throw new Error('expected exactly one public-record card');
if (!state.lockedNote || !state.lockedNote.includes('不开放即兴')) throw new Error('locked note missing');
if (state.pressDisplay !== 'none') throw new Error('press cameras not hidden');
if (!state.card.includes('按公开记录') && !state.card.includes('我应该更小心')) throw new Error('card wrong: ' + state.card);
await cdp.screenshot('logs/screens/closed-door-hearing.png');
await click('#advice-list .advice-card');
await waitFor(async () => (await text('#story-mode-label')).includes('2/12'), 'second scene');
await sleep(500);
console.log('after advance', JSON.stringify(await cdp.eval(`({date:document.querySelector('#story-date')?.textContent,mode:document.querySelector('#story-mode-label')?.textContent,inputDisabled:document.querySelector('#story-input')?.disabled,closed:document.querySelector('#screen-story')?.classList.contains('is-closed-door'),locked:document.querySelector('.advice-locked-note')?.textContent,cards:document.querySelectorAll('.advice-card').length})`)));
if (!(await cdp.eval(`document.querySelector('#story-input')?.disabled`))) throw new Error('input enabled after advancing');
await click('#story-autoplay');
await waitFor(async () => await cdp.eval(`document.querySelector('#screen-ending')?.classList.contains('is-active')`), 'closed ending', 120000);
await sleep(800);
const ending = await text('#ending-headline');
console.log('ending', JSON.stringify(ending));
if (!ending.includes('没有公开 transcript')) throw new Error('closed ending missing transcript note');
if (!(await cdp.eval(`document.querySelector('#ending-continue')?.hidden`))) throw new Error('closed end must not offer free continuation');
await cdp.screenshot('logs/screens/closed-door-ending.png');
console.log('errors', JSON.stringify(errors));
cdp.close(); await sleep(300); process.exit(0);
