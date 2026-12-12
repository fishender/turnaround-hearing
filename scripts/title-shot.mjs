import { launchChrome, openPage } from './cdp-lib.mjs';
const sleep = (ms)=>new Promise(r=>setTimeout(r,ms));
const { port } = await launchChrome({ port: 9361, profile: '/tmp/chrome-title2-th' });
const cdp = await openPage({ port, url: 'http://127.0.0.1:4173/', width: 1440, height: 900 });
await sleep(900); await cdp.screenshot('/tmp/title-new.png'); console.log('ok');
cdp.close(); process.exit(0);
