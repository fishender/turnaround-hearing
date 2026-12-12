import { launchChrome, openPage } from './cdp-lib.mjs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9360, profile: '/tmp/chrome-mm2-th' });
const cdp = await openPage({ port, url: 'http://127.0.0.1:4173/', width: 390, height: 844 });
await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true, screenWidth: 390, screenHeight: 844 });
await cdp.send('Page.reload'); await sleep(900);
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
await click('[data-start-role="jensen"]');
for (let i=0;i<50;i++){ const n=await cdp.eval(`document.querySelectorAll('#story-suggestions .justice-card').length`); if(n>=3) break; await sleep(1000); }
const js = `(()=>{const t=document.querySelector('.story-transcript'); if(!t) return 'no transcript'; const turn=t.querySelector('.story-turn'); const hint=t.querySelector('.story-hint'); const q=t.querySelector('.story-quote p'); const p=t.querySelector('.story-p'); const rect=n=>n?{x:n.getBoundingClientRect().x,w:n.getBoundingClientRect().width,scrollW:n.scrollWidth,clientW:n.clientWidth}:null; return JSON.stringify({vw:innerWidth,bodyScroll:document.body.scrollWidth,t:rect(t),turn:rect(turn),hint:rect(hint),q:rect(q),p:rect(p),overflow:getComputedStyle(t).overflowX,white:p?getComputedStyle(p).whiteSpace:null},null,2)})()`;
console.log(await cdp.eval(js));
cdp.close(); process.exit(0);
