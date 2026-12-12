import fs from 'node:fs/promises';
import { launchChrome, openPage } from './cdp-lib.mjs';

const token = (await fs.readFile('/tmp/th-access-token', 'utf8')).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9382, profile: '/tmp/chrome-canonical-th' });
const cdp = await openPage({ port, url: `http://127.0.0.1:4173/?token=${encodeURIComponent(token)}`, width: 1440, height: 900 });
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
cdp.on('Log.entryAdded', (p) => { if (p.entry?.level === 'error') errors.push(p.entry.text); });
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const text = (sel) => cdp.eval(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`);
const waitFor = async (fn, label, timeout = 90000) => {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    if (await fn()) return;
    await sleep(500);
  }
  throw new Error(`timeout: ${label}`);
};

await sleep(1000);
console.log('gate', await text('#key-gate-status'));
await click('#key-gate-start'); await sleep(500);
await click('[data-start-role="jensen"]');
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'opening cards');
console.log('opening mode', await text('#story-mode-label'), '| auto', await text('#story-autoplay'));
console.log('opening default card', await text('#advice-list .advice-card'));
await cdp.screenshot('/tmp/canonical-opening.png');

await click('#story-autoplay');
console.log('after autoplay click', await text('#story-autoplay'));
await waitFor(async () => await cdp.eval(`document.querySelector('#screen-ending')?.classList.contains('is-active')`), 'ending', 120000);
await sleep(600);
console.log('ending', await text('#ending-headline'));
console.log('outcome', await text('#ending-outcome'));
console.log('stats', await text('#ending-stats'));
await cdp.screenshot('/tmp/canonical-ending.png');

// A second run: choose the first non-default card and verify the AI takes over.
await click('#ending-replay');
await sleep(1200);
await waitFor(async () => (await cdp.eval(`document.querySelector('#screen-story')?.classList.contains('is-active')`)) && (await text('#story-mode-label')).includes('1/12'), 'replay restart');
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'replay cards');
await click('#advice-list .advice-card:nth-child(2)');
await waitFor(async () => { const m = await text('#story-mode-label'); return /自由发挥|延长听证|Free play|Extended hearing/.test(m); }, 'diverged mode');
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'free cards', 120000);
console.log('diverged mode', await text('#story-mode-label'), '| auto disabled', await cdp.eval(`document.querySelector('#story-autoplay')?.disabled`));
console.log('diverged speech', await text('#speech-name'), '|', (await text('#speech-text')).slice(0, 120));
await cdp.screenshot('/tmp/canonical-diverged.png');
console.log('errors', JSON.stringify(errors));
cdp.close(); await sleep(300); process.exit(0);
