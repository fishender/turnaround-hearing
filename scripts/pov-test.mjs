import fs from 'node:fs/promises';
import { launchChrome, openPage } from './cdp-lib.mjs';
const token = (await fs.readFile('/tmp/th-access-token', 'utf8')).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9380, profile: '/tmp/chrome-pov-th' });
const cdp = await openPage({ port, url: `http://127.0.0.1:4173/?token=${encodeURIComponent(token)}`, width: 1440, height: 900 });
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
cdp.on('Log.entryAdded', (p) => { if (p.entry?.level === 'error') errors.push(p.entry.text); });
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const text = (sel) => cdp.eval(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`);
await sleep(1200);
console.log('gate status', await text('#key-gate-status'), 'start disabled', await cdp.eval(`document.querySelector('#key-gate-start')?.disabled`));
await cdp.screenshot('/tmp/pov-gate.png');
await click('#key-gate-start'); await sleep(800);
console.log('title active', await cdp.eval(`document.querySelector('#screen-title').classList.contains('is-active')`));
await click('[data-start-role="jensen"]');
for (let i = 0; i < 50; i++) {
  const n = await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`);
  if (n >= 3) break;
  await sleep(1000);
}
await sleep(500);
console.log('advice', await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`), 'senators', await cdp.eval(`document.querySelectorAll('#senator-row .senator').length`), 'files', await text('#story-file-count'));
console.log('speech', await text('#speech-name'), '|', (await text('#speech-text')).slice(0, 120));
console.log('question style', await cdp.eval(`(()=>{const b=document.querySelector('#speech-bubble').getBoundingClientRect();const s=getComputedStyle(document.querySelector('#speech-text'));return JSON.stringify({font:s.fontSize,line:s.lineHeight,w:Math.round(b.width),h:Math.round(b.height),top:Math.round(b.top),bottom:Math.round(b.bottom)});})()`));
console.log('scene', (await text('#scene-text')).slice(0, 120));
await cdp.screenshot('/tmp/pov-main.png');
await click('#advice-list .advice-card');
await sleep(700);
for (let i = 0; i < 50; i++) {
  const busy = await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`);
  if (busy >= 3) break;
  await sleep(1000);
}
await sleep(500);
console.log('after turn speech', await text('#speech-name'), '|', (await text('#speech-text')).slice(0, 120));
console.log('after turn style', await cdp.eval(`(()=>{const b=document.querySelector('#speech-bubble').getBoundingClientRect();const s=getComputedStyle(document.querySelector('#speech-text'));return JSON.stringify({font:s.fontSize,w:Math.round(b.width),h:Math.round(b.height),top:Math.round(b.top),bottom:Math.round(b.bottom)});})()`));
await cdp.screenshot('/tmp/pov-turn.png');
await click('[data-shelf-file]'); await sleep(500);
console.log('file modal', await text('.story-doc h3'));
await cdp.screenshot('/tmp/pov-file.png');
console.log('errors', JSON.stringify(errors));
cdp.close(); await sleep(400); process.exit(0);
