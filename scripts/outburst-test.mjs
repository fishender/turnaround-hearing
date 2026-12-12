import fs from 'node:fs/promises';
import { launchChrome, openPage } from './cdp-lib.mjs';

const token = (await fs.readFile('/tmp/th-access-token', 'utf8')).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9392, profile: '/tmp/chrome-outburst' });
const cdp = await openPage({ port, url: `http://127.0.0.1:4173/?token=${encodeURIComponent(token)}`, width: 1440, height: 900 });
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
cdp.on('Log.entryAdded', (p) => { if (p.entry?.level === 'error') errors.push(p.entry.text); });
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const text = (sel) => cdp.eval(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`);
const waitFor = async (fn, label, timeout = 60000) => {
  const started = Date.now();
  while (Date.now() - started < timeout) { if (await fn()) return; await sleep(300); }
  throw new Error('timeout: ' + label);
};

await sleep(900);
await click('#key-gate-start'); await sleep(400);
await click('[data-start-role="jensen"]');
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'opening');

// Advance to C08 (Banks / smuggling) with seven canonical defaults.
for (let i = 0; i < 7; i++) {
  const before = await text('#story-mode-label');
  await click('#advice-list .advice-card');
  await waitFor(async () => (await text('#story-mode-label')) !== before, `default ${i + 1}`);
  await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, `cards ${i + 1}`);
}
console.log('at', await text('#story-mode-label'), '| speaker', await text('#speech-name'));

await cdp.eval(`(()=>{const i=document.querySelector('#story-input'); i.value='草你妈，像你妈逼'; document.querySelector('#story-form').requestSubmit(); return 'ok';})()`);
await waitFor(async () => (await text('#story-mode-label')).includes('已偏离'), 'diverged');
await waitFor(async () => !(await cdp.eval(`document.querySelector('#story-warnings')?.hidden`)), 'warning badge');
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'free cards', 60000);
await sleep(800);
console.log('mode', await text('#story-mode-label'));
console.log('warning', await text('#story-warnings'));
console.log('reaction', (await text('#speech-reaction')).slice(0, 220));
console.log('speaker', await text('#speech-name'));
console.log('speech', (await text('#speech-text')).slice(0, 180));
console.log('fidelity', await text('#story-fidelity'));
await cdp.screenshot('/tmp/outburst-reaction.png');
console.log('errors', JSON.stringify(errors));
cdp.close(); await sleep(300); process.exit(0);
