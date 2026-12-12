import { launchChrome, openPage } from './cdp-lib.mjs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9353, profile: '/tmp/chrome-story2-th' });
const cdp = await openPage({ port, url: 'http://127.0.0.1:4173/', width: 1440, height: 900 });
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
cdp.on('Log.entryAdded', (p) => { if (p.entry?.level === 'error') errors.push(p.entry.text); });
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const text = (sel) => cdp.eval(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`);
const waitSuggestions = async () => { for (let i=0;i<50;i++){ const n=await cdp.eval(`document.querySelectorAll('#story-suggestions .justice-card').length`); if(n>=3) return n; await sleep(1000);} return 0; };
await sleep(700); await click('[data-start-role="jensen"]');
console.log('sugs', await waitSuggestions());
console.log('cards', await cdp.eval(`JSON.stringify([...document.querySelectorAll('#story-suggestions .justice-card')].map(n=>({text:n.querySelector('.justice-text')?.textContent,cls:n.className,label:n.querySelector('.justice-label')?.textContent})))`));
console.log('stage', await cdp.eval(`JSON.stringify([...document.querySelectorAll('.story-actor')].map(n=>({id:n.id,char:n.querySelector('svg')?.getAttribute('aria-label'),active:n.classList.contains('is-active')})))`));
console.log('lower', await text('#story-speaker'));
await cdp.screenshot('/tmp/story2-open.png');
// pick second card (likely non-historical)
console.log('click2', await click('#story-suggestions .justice-card:nth-child(2)'));
console.log('sugs2', await waitSuggestions());
console.log('after1 fidelity', await text('#story-fidelity'), 'mom', await text('#story-momentum'), 'beat', await text('#story-beat-title'));
console.log('cards2', await cdp.eval(`JSON.stringify([...document.querySelectorAll('#story-suggestions .justice-card')].map(n=>({text:n.querySelector('.justice-text')?.textContent,cls:n.className,label:n.querySelector('.justice-label')?.textContent})))`));
await cdp.screenshot('/tmp/story2-turn2.png');
// pick historical card if any
const histIdx = await cdp.eval(`(()=>{const a=[...document.querySelectorAll('#story-suggestions .justice-card')]; const i=a.findIndex(n=>n.classList.contains('is-historical')); return i;})()`);
console.log('histIdx', histIdx);
if (histIdx >= 0) { await cdp.eval(`document.querySelectorAll('#story-suggestions .justice-card')[${histIdx}].click()`); await sleep(500); await waitSuggestions(); }
console.log('after2 fidelity', await text('#story-fidelity'), 'beat', await text('#story-beat-title'), 'turns', await text('#story-turn-count'));
await cdp.screenshot('/tmp/story2-turn3.png');
console.log('errors', JSON.stringify(errors));
cdp.close(); process.exit(0);
