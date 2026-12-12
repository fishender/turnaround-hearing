import fs from 'node:fs/promises';
import { launchChrome, openPage } from './cdp-lib.mjs';

const token = (await fs.readFile('/tmp/th-access-token', 'utf8')).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9383, profile: '/tmp/chrome-freeinput-th' });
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
await cdp.eval(`(()=>{const i=document.querySelector('#story-input'); i.value='我忘了'; document.querySelector('#story-form').requestSubmit(); return 'ok';})()`);
await waitFor(async () => (await text('#story-mode-label')).includes('已偏离'), 'diverged');
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'free cards', 120000);
console.log('mode', await text('#story-mode-label'));
console.log('beat', await text('#story-beat-num'), await text('#story-beat-title'));
console.log('input label', await text('#story-input-label'), '| auto disabled', await cdp.eval(`document.querySelector('#story-autoplay')?.disabled`));
console.log('speech', await text('#speech-name'), '|', (await text('#speech-text')).slice(0, 160));
console.log('advice', await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`));
await cdp.screenshot('/tmp/free-input-diverged.png');
console.log('errors', JSON.stringify(errors));
cdp.close(); await sleep(300); process.exit(0);
