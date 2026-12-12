import fs from 'node:fs/promises';
import { launchChrome, openPage } from './cdp-lib.mjs';

const token = (await fs.readFile('/tmp/th-access-token', 'utf8')).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9384, profile: '/tmp/chrome-rejoin-th' });
const cdp = await openPage({ port, url: `http://127.0.0.1:4173/?token=${encodeURIComponent(token)}`, width: 1440, height: 900 });
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
cdp.on('Log.entryAdded', (p) => { if (p.entry?.level === 'error') errors.push(p.entry.text); });
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const text = (sel) => cdp.eval(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`);
const waitFor = async (fn, label, timeout = 120000) => {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    if (await fn()) return;
    await sleep(500);
  }
  throw new Error(`timeout: ${label}`);
};

await sleep(1000);
await click('#key-gate-start'); await sleep(500);
await click('[data-start-role="jensen"]');
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'opening cards');
console.log('canonical mode', await text('#story-mode-label'), '| rejoin hidden', await cdp.eval(`document.querySelector('#story-rejoin')?.hidden`));

// Leave the record with a non-default card.
await click('#advice-list .advice-card:nth-child(2)');
await waitFor(async () => (await text('#story-mode-label')).includes('已偏离'), 'diverged');
await waitFor(async () => !(await cdp.eval(`document.querySelector('#story-rejoin')?.hidden`)), 'rejoin visible');
await waitFor(async () => !(await cdp.eval(`document.querySelector('#story-rejoin')?.disabled`)), 'rejoin enabled');
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'free cards', 120000);
console.log('free mode', await text('#story-mode-label'));
console.log('rejoin visible', await cdp.eval(`!document.querySelector('#story-rejoin').hidden`), '| autoplay hidden', await cdp.eval(`document.querySelector('#story-autoplay').hidden`));

await click('#story-rejoin');
await sleep(800);
console.log('modal exists', await cdp.eval(`!!document.querySelector('.rejoin-modal')`));
console.log('modal root', (await cdp.eval(`document.querySelector('#modal-root')?.innerHTML || ''`)).slice(0, 400));
console.log('errors so far', JSON.stringify(errors));
if (!(await cdp.eval(`!!document.querySelector('.rejoin-modal')`))) {
  await cdp.screenshot('/tmp/rejoin-missing.png');
  cdp.close(); await sleep(300); process.exit(2);
}
console.log('modal title', await text('.rejoin-modal .modal-head h2'));
console.log('modal body', (await text('.rejoin-modal .modal-body')).slice(0, 180));
await cdp.screenshot('/tmp/rejoin-confirm.png');

await click('[data-rejoin-yes]');
await waitFor(async () => (await text('#story-mode-label')).includes('记录重演') && (await text('#story-mode-label')).includes('已归队'), 'rejoined');
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'canonical cards');
console.log('rejoined mode', await text('#story-mode-label'));
console.log('rejoin hidden', await cdp.eval(`document.querySelector('#story-rejoin').hidden`));
console.log('speech', await text('#speech-name'), '|', (await text('#speech-text')).slice(0, 120));
console.log('advice hint', await text('#advice-hint'));
await cdp.screenshot('/tmp/rejoin-resumed.png');
console.log('errors', JSON.stringify(errors));
cdp.close(); await sleep(300); process.exit(0);
