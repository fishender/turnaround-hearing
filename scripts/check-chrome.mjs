/**
 * Acceptance check for browser tests: no Chrome launched by the test harness
 * may survive. Exit 0 = clean, exit 1 = leaked processes (prints PIDs).
 *
 * We deliberately match only `chrome-linux64/chrome` with a
 * `--user-data-dir=/tmp/chrome-*` profile, so a normal user Chrome is ignored.
 * The profile path is the common signature of every script in this folder.
 */
import { execFileSync } from 'node:child_process';

const CHROME_RE = /chrome-linux64\/chrome/;
const PROFILE_RE = /--user-data-dir=\/tmp\/chrome-/;

let out = '';
try {
  out = execFileSync('ps', ['-eo', 'pid=,ppid=,pcpu=,comm=,args='], { encoding: 'utf8' });
} catch (err) {
  console.error('[chrome-check] could not read ps:', err.message);
  process.exit(2);
}

const rows = [];
for (const line of out.split('\n')) {
  const m = line.match(/^\s*(\d+)\s+(\d+)\s+([\d.]+)\s+(\S+)\s+(.*)$/);
  if (!m) continue;
  const comm = m[4];
  const args = m[5];
  const exe = args.trim().split(/\s+/)[0];
  if (comm !== 'chrome') continue;
  if (!exe.endsWith('/chrome-linux64/chrome')) continue;
  if (!PROFILE_RE.test(args)) continue;
  rows.push({ pid: Number(m[1]), ppid: Number(m[2]), cpu: m[3], args });
}

if (rows.length) {
  console.error(`[chrome-check] FAIL: ${rows.length} leaked test Chrome process(es)`);
  for (const r of rows) {
    console.error(`  pid=${r.pid} ppid=${r.ppid} cpu=${r.cpu}% ${r.args.slice(0, 180)}`);
  }
  console.error('[chrome-check] run: npm run chrome:clean');
  process.exit(1);
}

console.log('[chrome-check] clean: no test Chrome processes');
