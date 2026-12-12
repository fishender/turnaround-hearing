import { loadSettings } from './store.js';
import { accessHeaders } from './access.js';

async function request(url, options = {}, timeout = 130_000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    let data;
    try { data = await res.json(); } catch { data = null; }
    if (!res.ok || !data?.ok) {
      const err = new Error(data?.error || `请求失败 (${res.status})`);
      err.code = data?.code || 'HTTP';
      err.status = res.status;
      throw err;
    }
    return data;
  } catch (err) {
    if (err?.name === 'AbortError') throw new Error('AI 响应超时，请重试。');
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

function headers() {
  const s = loadSettings();
  const h = { 'content-type': 'application/json', ...accessHeaders() };
  if (s.apiKey) h['x-deepseek-key'] = s.apiKey;
  return h;
}

export async function storyHealth() {
  try {
    const res = await fetch('/api/health', { cache: 'no-store' });
    return await res.json();
  } catch {
    return { ok: false, server_key: false, key_source: 'none' };
  }
}

export async function storyTurn(payload) {
  return request('/api/story/turn', {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(payload)
  }, 140_000);
}

export async function testModelKey() {
  return request('/api/llm', {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({
      messages: [
        { role: 'system', content: 'You are a connection test. Reply with exactly READY.' },
        { role: 'user', content: 'READY?' }
      ],
      json: false,
      temperature: 0,
      max_tokens: 20
    })
  }, 35_000);
}

export async function fetchLogs() {
  return request('/api/log', { method: 'GET' }, 15_000);
}
