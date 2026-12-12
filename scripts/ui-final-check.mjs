import fs from 'node:fs/promises';
import { launchChrome, openPage } from './cdp-lib.mjs';
const token = process.env.ACCESS_TOKEN || (await fs.readFile('/tmp/th-access-token', 'utf8')).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9391, profile: '/tmp/chrome-ui-final' });
const cdp = await openPage({ port, url: `http://127.0.0.1:4173/?token=${encodeURIComponent(token)}`, width: 1440, height: 900 });
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
cdp.on('Log.entryAdded', (p) => { if (p.entry?.level === 'error') errors.push(p.entry.text); });
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const text = (sel) => cdp.eval(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`);
const waitFor = async (fn, label, timeout = 90000) => {
  const start = Date.now();
  while (Date.now() - start < timeout) { if (await fn()) return; await sleep(500); }
  throw new Error('timeout: ' + label);
};
await sleep(800);
if (await cdp.eval(`!!document.querySelector('#key-gate-start')`)) {
  await cdp.eval(`document.querySelector('#key-gate-input')?.value || ''`);
  await click('#key-gate-start'); await sleep(500);
}
await click('[data-start-role="jensen"]');
await waitFor(async () => (await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length`)) >= 3, 'opening cards');
await sleep(800);
console.log('clock', JSON.stringify(await text('#story-clock')), 'title', JSON.stringify(await cdp.eval(`document.querySelector('#story-clock')?.title || ''`)));
console.log('history items', await cdp.eval(`document.querySelectorAll('#history-list .history-item').length`), 'count', JSON.stringify(await text('#history-count')));
console.log('warnings hidden', await cdp.eval(`document.querySelector('#story-warnings')?.hidden`));
console.log('history box', await cdp.eval(`JSON.stringify((()=>{const n=document.querySelector('#story-history'); const r=n.getBoundingClientRect(); return {display:getComputedStyle(n).display,w:r.width,h:r.height,right:innerWidth-r.right,bottom:innerHeight-r.bottom,overflow:getComputedStyle(document.querySelector('#history-list')).overflowY};})())`));
await cdp.screenshot('logs/screens/history-rail.png');
const uiChecks = JSON.parse(await cdp.eval(`JSON.stringify({font:getComputedStyle(document.querySelector('#history-list .history-item p')).fontSize, pressZ:getComputedStyle(document.querySelector('.press-row')).zIndex, historyZ:getComputedStyle(document.querySelector('#story-history')).zIndex})`));
console.log('history ui', JSON.stringify(uiChecks));
if (parseFloat(uiChecks.font) < 12) throw new Error('history font too small: ' + uiChecks.font);
if (Number(uiChecks.pressZ) >= Number(uiChecks.historyZ)) throw new Error('press cameras above history: ' + JSON.stringify(uiChecks));
const before = await cdp.eval(`document.querySelectorAll('#history-list .history-item').length`);
await click('#advice-list .advice-card:nth-child(1)');
await waitFor(async () => await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length >= 3 && document.querySelector('#story-input') && !document.querySelector('#story-input').disabled`), 'next turn', 120000);
await sleep(1000);
console.log('after turn history', await cdp.eval(`document.querySelectorAll('#history-list .history-item').length`), 'before', before, 'count', JSON.stringify(await text('#history-count')));
console.log('clock after', JSON.stringify(await text('#story-clock')), 'title', JSON.stringify(await cdp.eval(`document.querySelector('#story-clock')?.title || ''`)));
console.log('mode', JSON.stringify(await text('#story-mode-label')));
console.log('warn display', await cdp.eval(`JSON.stringify({hidden:document.querySelector('#story-warnings')?.hidden,count:document.querySelector('#story-warning-count')?.textContent,pips:document.querySelectorAll('#story-warning-pips i.on').length})`));
console.log('history scroll', await cdp.eval(`JSON.stringify((()=>{const n=document.querySelector('#history-list'); return {top:n.scrollTop,max:n.scrollHeight-n.clientHeight,atBottom:n.scrollHeight-n.scrollTop-n.clientHeight<30};})())`));
await cdp.screenshot('logs/screens/final-gameplay.png');
for (let i = 0; i < 3; i++) {
  await click('#advice-list .advice-card:nth-child(1)');
  await waitFor(async () => await cdp.eval(`document.querySelectorAll('#advice-list .advice-card').length >= 3 && document.querySelector('#story-input') && !document.querySelector('#story-input').disabled`), 'history turn ' + i, 120000);
  await sleep(500);
}
console.log('history after 4 turns', await cdp.eval(`JSON.stringify({rects:[...document.querySelectorAll('#speech-bubble,.story-history,#story-form')].map(n=>{const r=n.getBoundingClientRect();return [n.id||n.className,Math.round(r.x),Math.round(r.width),Math.round(r.right)]}),items:document.querySelectorAll('#history-list .history-item').length,mode:document.querySelector('#story-mode-label')?.textContent,clock:document.querySelector('#story-clock')?.textContent,top:document.querySelector('#history-list')?.scrollTop,max:document.querySelector('#history-list')?.scrollHeight-document.querySelector('#history-list')?.clientHeight})`));
await cdp.screenshot('logs/screens/history-rail.png');
await cdp.eval(`(()=>{const w=document.querySelector('#story-warnings'); if(!w) return; w.hidden=false; document.querySelector('#story-warning-count').textContent='3/5'; document.querySelector('#story-warning-pips').innerHTML=Array.from({length:5},(_,i)=>'<i class="'+(i<3?'on':'')+'"></i>').join('');})()`);
await sleep(300);
await cdp.screenshot('logs/screens/warning-pips.png');
console.log('errors', JSON.stringify(errors));
cdp.close(); await sleep(300); process.exit(0);
