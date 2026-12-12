import fs from 'node:fs/promises';
import { launchChrome, openPage } from './cdp-lib.mjs';

const token = (await fs.readFile('/tmp/th-access-token', 'utf8')).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9393, profile: '/tmp/chrome-outburst-esc' });
const cdp = await openPage({ port, url: `http://127.0.0.1:4173/?token=${encodeURIComponent(token)}`, width: 1440, height: 900 });
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
cdp.on('Log.entryAdded', (p) => { if (p.entry?.level === 'error') errors.push(p.entry.text); });
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const text = (sel) => cdp.eval(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`);
const waitFor = async (fn, label, timeout = 90000) => {
  const started = Date.now();
  while (Date.now() - started < timeout) { if (await fn()) return; await sleep(350); }
  throw new Error('timeout: ' + label);
};
const say = async (line, { ending = false } = {}) => {
  await cdp.eval(`(()=>{const i=document.querySelector('#story-input'); i.value=${JSON.stringify(line)}; document.querySelector('#story-form').requestSubmit(); return 'ok';})()`);
  if (ending) {
    await waitFor(async () => await cdp.eval(`document.querySelector('#screen-ending')?.classList.contains('is-active')`), 'ending', 90000);
  } else {
    await waitFor(async () => !(await cdp.eval(`document.querySelector('#story-input')?.disabled`)) && (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'turn done', 90000);
  }
  await sleep(600);
};

await sleep(900);
await click('#key-gate-start'); await sleep(400);
await click('[data-start-role="jensen"]');
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'opening');
for (let i = 0; i < 7; i++) {
  const before = await text('#story-mode-label');
  await click('#advice-list .advice-card');
  await waitFor(async () => (await text('#story-mode-label')) !== before, `advance ${i + 1}`);
  await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, `cards ${i + 1}`);
}
console.log('at', await text('#story-mode-label'), '|', await text('#speech-name'));

await say('草你妈，像你妈逼');
console.log('1st', await text('#story-warnings'), '|', (await text('#speech-reaction')).slice(0, 100));
await cdp.screenshot('/tmp/outburst-1.png');

await say('去你妈的');
console.log('2nd', await text('#story-warnings'), '|', (await text('#speech-reaction')).slice(0, 100));
console.log('2nd speech', (await text('#speech-text')).slice(0, 140));
await cdp.screenshot('/tmp/outburst-2.png');

await say('你个白痴，闭嘴', { ending: true });
console.log('ending', await text('#ending-headline'));
console.log('outcome', await text('#ending-outcome'));
console.log('stats', await text('#ending-stats'));
await cdp.screenshot('/tmp/outburst-contempt.png');
console.log('errors', JSON.stringify(errors));
cdp.close(); await sleep(300); process.exit(0);
