/**
 * Proves the lifecycle contract:
 *   1. launch + open + CDP.close() leaves no Chrome for that profile;
 *   2. launch then process.exit() without close is swept by the exit hook.
 *
 * Run it under a shell that then runs `npm run chrome:check`.
 */
import { execFileSync } from 'node:child_process';
import { launchChrome, openPage } from './cdp-lib.mjs';

const PORT_A = 9370;
const PORT_B = 9371;
const PROFILE_A = '/tmp/chrome-lifecycle-a-th';
const PROFILE_B = '/tmp/chrome-lifecycle-b-th';

function countFor(profile) {
  try {
    const out = execFileSync('ps', ['-eo', 'pid=,args='], { encoding: 'utf8' });
    return out.split('\n').filter((line) =>
      line.includes('chrome-linux64/chrome') && line.includes(`--user-data-dir=${profile}`)
    ).length;
  } catch {
    return -1;
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const { port } = await launchChrome({ port: PORT_A, profile: PROFILE_A });
const cdp = await openPage({ port, url: 'http://127.0.0.1:4173/' });
await sleep(300);
console.log(`[lifecycle] after launch: ${countFor(PROFILE_A)} process(es) for profile A`);
cdp.close();
await sleep(700);
const afterClose = countFor(PROFILE_A);
console.log(`[lifecycle] after cdp.close(): ${afterClose} process(es) for profile A`);
if (afterClose !== 0) {
  console.error('[lifecycle] FAIL: CDP.close() did not reap the browser');
  process.exit(1);
}

// Second browser: exit without close. The process 'exit' hook must reap it.
await launchChrome({ port: PORT_B, profile: PROFILE_B });
console.log(`[lifecycle] launched profile B (${countFor(PROFILE_B)} process(es)); exiting without close`);
process.exit(0);
