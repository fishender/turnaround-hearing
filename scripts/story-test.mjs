import { launchChrome, openPage } from './cdp-lib.mjs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { port } = await launchChrome({ port: 9352, profile: '/tmp/chrome-story-th' });
const cdp = await openPage({ port, url: 'http://127.0.0.1:4173/', width: 1440, height: 900 });
const errors = [];
cdp.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
cdp.on('Log.entryAdded', (p) => { if (p.entry?.level === 'error') errors.push(p.entry.text); });
const click = (sel) => cdp.eval(`(()=>{const n=document.querySelector(${JSON.stringify(sel)}); if(!n) return 'missing'; n.click(); return 'ok';})()`);
const text = (sel) => cdp.eval(`document.querySelector(${JSON.stringify(sel)})?.textContent || ''`);
await sleep(800);
console.log('title badge', await text('#ai-badge'));
await cdp.screenshot('/tmp/story-title.png');
await click('[data-start-role="jensen"]');
await sleep(700);
console.log('loading visible', await cdp.eval(`!document.querySelector('#story-loading').hidden`));
await cdp.screenshot('/tmp/story-loading.png');
for (let i=0;i<45;i++) {
  const n = await cdp.eval(`document.querySelectorAll('#story-suggestions .justice-card').length`);
  if (n >= 3) break;
  await sleep(1000);
}
console.log('suggestions', await cdp.eval(`document.querySelectorAll('#story-suggestions .justice-card').length`), 'beat', await text('#story-beat-title'), 'turns', await text('#story-turn-count'));
console.log('transcript chars', (await text('#story-transcript')).length);
await cdp.screenshot('/tmp/story-open.png');
// choose first suggestion
await click('#story-suggestions .justice-card');
await sleep(800);
await cdp.screenshot('/tmp/story-turn-loading.png');
for (let i=0;i<50;i++) {
  const busy = await cdp.eval(`document.querySelector('.story-bench').classList.contains('is-busy')`);
  const n = await cdp.eval(`document.querySelectorAll('#story-suggestions .justice-card').length`);
  if (!busy && n >= 3) break;
  await sleep(1000);
}
console.log('after turn suggestions', await cdp.eval(`document.querySelectorAll('#story-suggestions .justice-card').length`), 'beat', await text('#story-beat-title'), 'turns', await text('#story-turn-count'));
console.log('fidelity', await text('#story-fidelity'), 'momentum', await text('#story-momentum'));
await cdp.screenshot('/tmp/story-turn2.png');
// files
await click('[data-story="files"]'); await sleep(600); await cdp.screenshot('/tmp/story-files.png');
await click('.prop-card'); await sleep(500); await cdp.screenshot('/tmp/story-file.png');
console.log('doc title', await text('.story-doc h3'));
await click('#doc-cite'); await sleep(400);
console.log('selected file', await text('#story-selected-file'));
await cdp.screenshot('/tmp/story-cited.png');
// log
await click('[data-story="log"]'); await sleep(600); await cdp.screenshot('/tmp/story-log.png');
console.log('log text', (await text('#modal-root')).slice(0,250));
console.log('errors', JSON.stringify(errors));
cdp.close(); process.exit(0);
