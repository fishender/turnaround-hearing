import { launchChrome, openPage } from './cdp-lib.mjs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9355, profile: '/tmp/chrome-sen-th' });
const cdp = await openPage({ port, url: 'http://127.0.0.1:4173/', width: 1440, height: 900 });
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const text = (sel) => cdp.eval(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`);
const waitCards = async () => { for (let i=0;i<55;i++){ const n=await cdp.eval(`document.querySelectorAll('#story-suggestions .justice-card').length`); if(n>=3) return n; await sleep(1000);} return 0; };
await sleep(600);
await click('[data-start-role="senator"]'); await sleep(500);
console.log('picker cards', await cdp.eval(`document.querySelectorAll('[data-pick-senator]').length`));
await cdp.screenshot('/tmp/sen-picker.png');
await click('[data-pick-senator="warren"]');
console.log('sugs', await waitCards());
console.log('stage', await cdp.eval(`JSON.stringify([...document.querySelectorAll('.story-actor')].map(n=>({id:n.id,char:n.querySelector('svg')?.getAttribute('aria-label'),active:n.classList.contains('is-active')})))`));
console.log('hud', await text('#sh-chapter'), 'beat', await text('#story-beat-title'));
await cdp.screenshot('/tmp/sen-open.png');
const hist = await cdp.eval(`(()=>{const a=[...document.querySelectorAll('#story-suggestions .justice-card')]; return a.findIndex(n=>n.classList.contains('is-historical'));})()`);
console.log('hist',hist);
if(hist>=0){ await cdp.eval(`document.querySelectorAll('#story-suggestions .justice-card')[${hist}].click()`); await sleep(600); await waitCards(); }
console.log('after', await text('#story-beat-title'), await text('#story-fidelity'), await text('#story-turn-count'));
await cdp.screenshot('/tmp/sen-turn2.png');
// log
await click('[data-story="log"]'); await sleep(500); await cdp.screenshot('/tmp/sen-log.png');
console.log('errors', JSON.stringify(errors));
cdp.close(); process.exit(0);
