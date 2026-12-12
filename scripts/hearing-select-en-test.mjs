import fs from 'node:fs/promises';
import { launchChrome, openPage } from './cdp-lib.mjs';
const token = process.env.ACCESS_TOKEN || (await fs.readFile('/tmp/th-access-token', 'utf8')).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9400, profile: '/tmp/chrome-hearing-en' });
const cdp = await openPage({ port, url: `http://127.0.0.1:4173/?token=${encodeURIComponent(token)}&lang=en`, width: 1440, height: 900 });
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
if (!title.includes('December 4') || !title.includes('December 10')) throw new Error('English hearing choices missing');
console.log('1210 title', JSON.stringify(await text('#start-1210')));
await click('#start-1210');
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) === 1, 'closed opening');
await sleep(600);
const state = JSON.parse(await cdp.eval(`JSON.stringify({
  date: document.querySelector('#story-date')?.textContent,
  live: document.querySelector('#story-live')?.textContent,
  mode: document.querySelector('#story-mode-label')?.textContent,
  hint: document.querySelector('#advice-hint')?.textContent,
  inputDisabled: document.querySelector('#story-input')?.disabled,
  cards: document.querySelectorAll('#advice-list .advice-card').length,
  lockedNote: document.querySelector('.advice-locked-note')?.textContent,
  speaker: document.querySelector('#speech-name')?.textContent,
  speech: document.querySelector('#speech-text')?.textContent,
  card: document.querySelector('.advice-card .advice-text')?.textContent
})`));
console.log('closed EN', JSON.stringify(state));
if (state.date !== '2026.12.10 / CLOSED') throw new Error('date');
if (!state.mode.includes('Closed reconstruction')) throw new Error('mode');
if (!state.inputDisabled || state.cards !== 1) throw new Error('locked UI');
if (!state.speaker.includes('Chair, House Permanent Select Committee')) throw new Error('speaker role');
for (const value of [state.hint, state.lockedNote, state.speech, state.card]) {
  if (/[\u4e00-\u9fff]/.test(value || '')) throw new Error('Chinese leakage in English closed UI: ' + value);
}
await cdp.screenshot('logs/screens/closed-door-en.png');
console.log('errors', JSON.stringify(errors));
cdp.close(); await sleep(300); process.exit(0);
