import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

const CHROME = process.env.CHROME || '/root/.cache/puppeteer/chrome/linux-154.0.8037.57/chrome-linux64/chrome';
const CHROME_RE = /chrome-linux64\/chrome/;
const TEST_PROFILE_RE = /--user-data-dir=\/tmp\/chrome-/;

/**
 * Browser lifecycle contract
 * --------------------------
 * Every Chrome we spawn is tracked here. The process is started detached
 * (its own process group) so a single negative-PID kill reaps the whole tree:
 * main + renderer + GPU + utility processes. We kill it:
 *   - when CDP.close() is called;
 *   - when the test script exits (process 'exit');
 *   - on SIGINT / SIGTERM;
 *   - after a watchdog timeout, so a hung test cannot leak for a day.
 *
 * Do not spawn Chrome outside this module in a test script. If you must, you
 * own its cleanup.
 */
const liveChrome = new Map(); // proc -> { port, profile, timer }
const portToProc = new Map(); // port -> proc
let sweeping = false;

export function killTree(proc) {
  if (!proc || !proc.pid) return;
  // detached:true makes the child its own process-group leader, so -pid
  // reaches Chrome's renderer/gpu/utility children too.
  try { process.kill(-proc.pid, 'SIGKILL'); } catch {}
  try { proc.kill('SIGKILL'); } catch {}
}

function forget(proc) {
  const entry = liveChrome.get(proc);
  if (entry?.timer) clearTimeout(entry.timer);
  liveChrome.delete(proc);
  if (entry && portToProc.get(entry.port) === proc) portToProc.delete(entry.port);
}

function reap(proc) {
  forget(proc);
  killTree(proc);
}

export function sweepChrome({ quiet = true } = {}) {
  if (sweeping) return 0;
  sweeping = true;
  let n = 0;
  for (const proc of [...liveChrome.keys()]) {
    reap(proc);
    n += 1;
  }
  sweeping = false;
  if (!quiet && n) console.error(`[chrome] swept ${n} tracked browser(s)`);
  return n;
}

export function liveChromeCount() {
  return liveChrome.size;
}

/** Kill the browser attached to a CDP port, if this process launched it. */
export function killChromeForPort(port) {
  const proc = portToProc.get(port);
  if (!proc) return false;
  reap(proc);
  return true;
}

/**
 * Self-heal for browsers orphaned by an earlier test process that was
 * SIGKILLed before its exit hook could run. Matches only our test profile
 * path and PPID=1; a normal user Chrome is never touched.
 *
 * Opt out with CHROME_NO_SWEEP=1.
 */
export function sweepOrphanChrome({ quiet = true } = {}) {
  let out = '';
  try {
    out = execFileSync('ps', ['-eo', 'pid=,ppid=,comm=,args='], { encoding: 'utf8' });
  } catch {
    return 0;
  }
  const orphans = [];
  for (const line of out.split('\n')) {
    const m = line.match(/^\s*(\d+)\s+(\d+)\s+(\S+)\s+(.*)$/);
    if (!m) continue;
    const pid = Number(m[1]);
    const ppid = Number(m[2]);
    const comm = m[3];
    const args = m[4];
    if (ppid !== 1) continue;
    // Exact Chrome binary, not a shell command whose text happens to contain
    // the path (this bit `chrome:check` during the orphan drill).
    const exe = args.trim().split(/\s+/)[0];
    if (comm !== 'chrome') continue;
    if (!exe.endsWith('/chrome-linux64/chrome')) continue;
    if (!TEST_PROFILE_RE.test(args)) continue;
    orphans.push({ pid, args });
  }
  for (const o of orphans) {
    try { process.kill(-o.pid, 'SIGKILL'); } catch {}
    try { process.kill(o.pid, 'SIGKILL'); } catch {}
  }
  if (!quiet && orphans.length) {
    console.error(`[chrome] swept ${orphans.length} orphan browser process(es)`);
  }
  return orphans.length;
}

// Heal leftovers from a previous SIGKILL'ed run before launching anything.
// This is the "neighbour" protection: every browser test starts clean.
if (process.env.CHROME_NO_SWEEP !== '1') {
  try { sweepOrphanChrome({ quiet: false }); } catch {}
}

// Safety net: synchronous kills are allowed in an 'exit' handler.
process.on('exit', () => { sweepChrome({ quiet: true }); });
for (const [signal, code] of [['SIGINT', 130], ['SIGTERM', 143], ['SIGHUP', 129]]) {
  process.on(signal, () => {
    sweepChrome({ quiet: false });
    process.exit(code);
  });
}

export async function waitFor(url, timeout = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(1000) });
      if (res.ok) return res;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('timeout waiting for ' + url);
}

export async function launchChrome({
  port = 9333,
  width = 1440,
  height = 900,
  profile = '/tmp/chrome-cdp-th',
  autoKillMs = 15 * 60 * 1000
} = {}) {
  // A stale browser on the same debug port would make launch fail; if this
  // process owns it, reap it first. (Orphans from older runs are handled by
  // `npm run chrome:clean`, not by silently killing unknown processes.)
  killChromeForPort(port);
  await fs.mkdir(profile, { recursive: true });

  // A previous run that was SIGKILLed can leave a stale SingletonLock /
  // DevToolsActivePort. Chrome then decides an instance is already running and
  // exits before opening the debug port — which used to look like a 15s
  // timeout and left the script confused. Profiles in this folder are
  // per-test; clearing these files is safe.
  for (const name of ['SingletonLock', 'SingletonCookie', 'SingletonSocket', 'DevToolsActivePort']) {
    try { await fs.rm(path.join(profile, name), { force: true }); } catch {}
  }

  const args = [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
    '--hide-scrollbars', '--mute-audio', '--no-first-run', '--no-default-browser-check',
    '--disable-background-networking', '--disable-sync', '--disable-default-apps',
    '--disable-features=Translate,OptimizationHints,MediaRouter',
    `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
    `--window-size=${width},${height}`, 'about:blank'
  ];
  const stdio = process.env.CHROME_DEBUG ? ['ignore', 'ignore', 'inherit'] : ['ignore', 'ignore', 'ignore'];
  const proc = spawn(CHROME, args, { stdio, detached: true });
  if (!proc.pid) throw new Error('failed to spawn Chrome');
  if (process.env.CHROME_DEBUG) console.error(`[chrome] pid=${proc.pid} port=${port} profile=${profile}`);
  const entry = { port, profile, timer: null };
  liveChrome.set(proc, entry);
  portToProc.set(port, proc);

  // Watchdog: even if a test hangs and is killed with SIGKILL (no JS cleanup),
  // the browser is not immortal. unref() so it never keeps Node alive.
  entry.timer = setTimeout(() => {
    if (liveChrome.has(proc)) {
      console.error(`[chrome] watchdog: killing port ${port} after ${Math.round(autoKillMs / 1000)}s`);
      reap(proc);
    }
  }, autoKillMs);
  entry.timer.unref?.();

  proc.once('exit', (code, signal) => {
    if (process.env.CHROME_DEBUG) console.error(`[chrome] exit pid=${proc.pid} code=${code} signal=${signal}`);
    clearTimeout(entry.timer);
    liveChrome.delete(proc);
    if (portToProc.get(port) === proc) portToProc.delete(port);
  });
  proc.once('error', () => {
    clearTimeout(entry.timer);
    liveChrome.delete(proc);
    if (portToProc.get(port) === proc) portToProc.delete(port);
  });
  proc.unref();

  try {
    await waitFor(`http://127.0.0.1:${port}/json/version`);
  } catch (err) {
    reap(proc);
    throw err;
  }
  return { proc, port, close: () => reap(proc) };
}

export class CDP {
  constructor(ws, { port = null } = {}) {
    this.ws = ws;
    this.port = port;
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      } else if (msg.method) {
        const arr = this.listeners.get(msg.method) || [];
        for (const fn of arr) fn(msg.params);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error(`CDP timeout: ${method}`));
        }
      }, 30000);
    });
  }
  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }
  waitFor(method, timeout = 15000) {
    return new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error('timeout ' + method)), timeout);
      this.once(method, (params) => { clearTimeout(t); resolve(params); });
    });
  }
  once(method, fn) {
    const wrapped = (params) => {
      const arr = this.listeners.get(method) || [];
      this.listeners.set(method, arr.filter((x) => x !== wrapped));
      fn(params);
    };
    this.on(method, wrapped);
  }
  async eval(expression, { awaitPromise = true, returnByValue = true } = {}) {
    const r = await this.send('Runtime.evaluate', { expression, awaitPromise, returnByValue, userGesture: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text || 'eval exception');
    return r.result?.value;
  }
  async screenshot(file) {
    const r = await this.send('Page.captureScreenshot', { format: 'png', fromSurface: true });
    await fs.writeFile(file, Buffer.from(r.data, 'base64'));
    return file;
  }
  close() {
    try { this.ws.close(); } catch {}
    // Closing the WebSocket is not enough: kill the Chrome we launched for
    // this port, including renderer/GPU children. This is the fix for the
    // 194-orphan incident.
    if (this.port != null) killChromeForPort(this.port);
  }
}

export async function openPage({ port = 9333, url = 'http://127.0.0.1:4173/', width = 1440, height = 900 } = {}) {
  let ws = null;
  try {
    const res = await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' });
    const info = await res.json();
    ws = new WebSocket(info.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.addEventListener('open', resolve);
      ws.addEventListener('error', reject);
    });
    const cdp = new CDP(ws, { port });
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Console.enable');
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    await cdp.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    await cdp.send('Page.navigate', { url });
    await cdp.waitFor('Page.loadEventFired', 15000);
    await new Promise((r) => setTimeout(r, 1600));
    return cdp;
  } catch (err) {
    try { ws?.close(); } catch {}
    // If the page setup fails, don't leave a browser behind for the script
    // to forget about.
    killChromeForPort(port);
    throw err;
  }
}
