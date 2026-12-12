/**
 * Reap orphan headless Chrome processes left by older browser-test runs.
 *
 * Safety: only kills Chrome processes whose command line
 *   - contains the Puppeteer chrome-linux64/chrome binary, AND
 *   - uses a `--user-data-dir=/tmp/chrome-*` profile, AND
 *   - has PPID=1 (the parent test process is gone).
 *
 * It never touches a normal browser, a Chrome owned by another profile, or a
 * currently-running test whose parent is still alive.
 */
import { execFileSync } from 'node:child_process';

const CHROME_RE = /chrome-linux64\/chrome/;
const PROFILE_RE = /--user-data-dir=\/tmp\/chrome-/;

function listOrphans() {
  let out = '';
  try {
    out = execFileSync('ps', ['-eo', 'pid=,ppid=,comm=,args='], { encoding: 'utf8' });
  } catch {
    return [];
  }
  const rows = [];
  for (const line of out.split('\n')) {
    const m = line.match(/^\s*(\d+)\s+(\d+)\s+(\S+)\s+(.*)$/);
    if (!m) continue;
    const pid = Number(m[1]);
    const ppid = Number(m[2]);
    const comm = m[3];
    const args = m[4];
    if (ppid !== 1) continue;
    const exe = args.trim().split(/\s+/)[0];
    if (comm !== 'chrome') continue;
    if (!exe.endsWith('/chrome-linux64/chrome')) continue;
    if (!PROFILE_RE.test(args)) continue;
    rows.push({ pid, ppid, args });
  }
  return rows;
}

function kill(pid) {
  try { process.kill(-pid, 'SIGKILL'); } catch {}
  try { process.kill(pid, 'SIGKILL'); } catch {}
}

const before = listOrphans();
console.log(`[chrome-clean] orphan candidates: ${before.length}`);
for (const row of before) {
  console.log(`  kill pid=${row.pid} ${row.args.slice(0, 160)}`);
  kill(row.pid);
}
if (before.length) {
  await new Promise((r) => setTimeout(r, 400));
  const after = listOrphans();
  console.log(`[chrome-clean] remaining: ${after.length}`);
  process.exit(after.length ? 1 : 0);
} else {
  console.log('[chrome-clean] clean');
}
