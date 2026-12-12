/**
 * OpenAI-compatible mock for local testing.
 * Run: node scripts/mock-deepseek.mjs
 * Then: DEEPSEEK_BASE_URL=http://127.0.0.1:4199/v1 DEEPSEEK_API_KEY=mock-key node server.mjs
 */
import http from 'node:http';
import { ACTS } from '../public/js/data.js';

const PORT = Number(process.env.MOCK_PORT || 4199);

function read(req) {
  return new Promise((resolve) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
  });
}

function findAct(mode, id) {
  return (ACTS[mode] || []).find((a) => a.id === id) || ACTS.senator[0];
}

const server = http.createServer(async (req, res) => {
  if (req.method !== 'POST' || !req.url.includes('/chat/completions')) {
    res.writeHead(404).end('not found');
    return;
  }
  let body;
  try { body = JSON.parse(await read(req)); } catch { body = {}; }
  const messages = body.messages || [];
  const text = messages.map((m) => m.content || '').join('\n');
  const mode = (text.match(/\[MODE:(\w+)\]/) || [])[1] || 'senator';
  const actId = (text.match(/\[ACT:([\w-]+)\]/) || [])[1];
  let content;
  if (text.includes('[TASK:testimony]')) {
    const act = findAct(mode, actId);
    const fb = JSON.parse(JSON.stringify(act.fallback));
    fb.scene = `【MOCK-AI】${fb.scene}`;
    fb.statements = fb.statements.map((s) => ({ ...s, tone: `AI·${s.tone}` }));
    fb.hint = `【MOCK-AI】${fb.hint}`;
    content = JSON.stringify(fb);
  } else if (text.includes('[TASK:verdict]')) {
    const rank = (text.match(/\[RANK:(\w+)\]/) || [])[1] || 'B';
    content = JSON.stringify({
      headline: `【MOCK-AI】委员会未能建立完整链条，NVIDIA 盘后反弹`,
      deck: 'AI 生成的头条：一场没有赢家的听证会。',
      body: '这是一段由本地 mock DeepSeek 生成的头版正文，用于验证 AI 结局链路。委员会扩大了调查，但没有任何一份证物能单独证明犯罪意图。',
      quote: '黄仁勋：I take full responsibility.',
      ai_line: `【MOCK-AI】${rank} 级结局：真正改变的不是法律，而是公众对“我不知道”的耐心。`
    });
  } else if (text.includes('connection test')) {
    content = 'READY';
  } else {
    const who = (text.match(/你正在扮演\s*([^\n（(]+)/) || [])[1] || '角色';
    content = `（MOCK-AI）这里是${who}。摄像机已经关了，但我还是那句话：据公开报道，事情比一份头条复杂得多。`;
  }
  setTimeout(() => {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({
      id: 'mock-' + Date.now(),
      object: 'chat.completion',
      model: body.model || 'deepseek-chat',
      choices: [{ index: 0, message: { role: 'assistant', content }, finish_reason: 'stop' }],
      usage: { prompt_tokens: 100, completion_tokens: 50, total_tokens: 150 }
    }));
  }, 350);
});

server.listen(PORT, '127.0.0.1', () => console.log(`mock DeepSeek on http://127.0.0.1:${PORT}/v1`));
