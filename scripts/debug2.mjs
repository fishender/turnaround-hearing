import { launchChrome, openPage } from './cdp-lib.mjs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9336, profile: '/tmp/chrome-debug2-th' });
const cdp = await openPage({ port, url: 'http://127.0.0.1:4173/', width: 1440, height: 900 });
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
await click('#btn-start'); await sleep(300); await click('[data-mode="senator"]'); await sleep(300); await click('#btn-start-senator'); await sleep(300); await click('#btn-enter-hearing'); await sleep(1200);
for (let i=0;i<16;i++) { await click('#dialogue-next'); await sleep(180); }
await sleep(600);
console.log(await cdp.eval(`JSON.stringify([...document.querySelectorAll('.stage-actor')].map(n=>({id:n.id,char:n.dataset.char,cls:n.className,svg:n.querySelector('svg')?.getAttribute('aria-label'),opacity:getComputedStyle(n).opacity,filter:getComputedStyle(n).filter})),null,2)`));
console.log('lower', await cdp.eval(`document.querySelector('#lt-name').textContent+' / '+document.querySelector('#dialogue-name-text').textContent`));
await cdp.screenshot('/tmp/debug2.png');
cdp.close(); process.exit(0);
