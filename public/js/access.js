/**
 * Access-token plumbing for remotely exposed game instances.
 *
 * The server may run with ACCESS_TOKEN=... and HOST=0.0.0.0. The user opens
 * /?token=... once; we persist it in localStorage + a SameSite cookie, strip
 * it from the address bar, and add it to API requests. Log download links get
 * the token appended as well.
 *
 * If the server has no ACCESS_TOKEN, all of this is a no-op.
 */
const KEY = 'th.access.token';

function readCookie() {
  try {
    const m = document.cookie.match(/(?:^|;\s*)th_access=([^;]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  } catch {
    return '';
  }
}

export function saveAccessToken(token) {
  const t = String(token || '').trim();
  if (!t) return;
  try { localStorage.setItem(KEY, t); } catch {}
  try { document.cookie = `th_access=${encodeURIComponent(t)}; path=/; SameSite=Lax`; } catch {}
}

export function getAccessToken() {
  try {
    const t = localStorage.getItem(KEY);
    if (t) return t;
  } catch {}
  return readCookie();
}

export function accessHeaders() {
  const t = getAccessToken();
  return t ? { 'x-access-token': t } : {};
}

export function accessSuffix() {
  const t = getAccessToken();
  return t ? `?token=${encodeURIComponent(t)}` : '';
}

// Capture ?token=..., then remove it from the URL so it is not left in the
// address bar / screenshots. localStorage + cookie carry it afterwards.
try {
  const u = new URL(location.href);
  const q = u.searchParams.get('token');
  if (q) {
    saveAccessToken(q);
    u.searchParams.delete('token');
    const clean = `${u.pathname}${u.search}${u.hash}`;
    history.replaceState(null, '', clean || '/');
  }
} catch {}
