/**
 * DeepSeek integration: testimony generation, free chat, verdicts.
 * Every call falls back to the hand-written beat sheet on any failure.
 */
import { CHARACTERS, ACTS, EVIDENCE_BY_ID, CASE, ENDINGS } from './data.js';
import { loadSettings } from './store.js';
import { accessHeaders } from './access.js';

const API = '/api/llm';
let health = null;
let healthAt = 0;

export async function checkHealth(force = false) {
  if (!force && health && Date.now() - healthAt < 30_000) return health;
  try {
    const res = await fetch('/api/health', { cache: 'no-store' });
    health = await res.json();
  } catch {
    health = { ok: false, server_key: false, models: ['deepseek-chat'] };
  }
  healthAt = Date.now();
  return health;
}

export function getAIState() {
  const s = loadSettings();
  const configured = Boolean(s.aiEnabled && (health?.server_key || s.apiKey));
  return {
    configured,
    enabled: Boolean(s.aiEnabled),
    serverKey: Boolean(health?.server_key),
    model: s.model || 'deepseek-chat',
    label: configured
      ? `AI 导演 · ${s.model || 'deepseek-chat'}`
      : s.aiEnabled
        ? 'AI 导演 · 未连接 · 预写剧本'
        : 'AI 导演 · 已关闭 · 预写剧本'
  };
}

export function isAIReady() {
  return getAIState().configured;
}

function headers() {
  const s = loadSettings();
  const h = { 'content-type': 'application/json', ...accessHeaders() };
  if (s.apiKey) h['x-deepseek-key'] = s.apiKey;
  return h;
}

async function callLLM({ messages, json = true, temperature = 0.8, maxTokens = 1500, timeout = 55_000, model = null }) {
  const s = loadSettings();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  let res;
  try {
    res = await fetch(API, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({
        messages,
        json,
        temperature,
        max_tokens: maxTokens,
        model: model || s.model || 'deepseek-chat'
      }),
      signal: controller.signal
    });
  } catch (err) {
    clearTimeout(timer);
    throw new Error(err?.name === 'AbortError' ? 'AI 响应超时' : '无法连接 AI 服务');
  }
  clearTimeout(timer);
  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error('AI 返回了无效响应');
  }
  if (!res.ok || !data.ok) {
    const msg = data?.error || `AI 服务错误 (${res.status})`;
    const err = new Error(msg);
    err.code = data?.code;
    throw err;
  }
  return data;
}

export function parseJSONLoose(text) {
  if (typeof text !== 'string') throw new Error('AI 返回为空');
  let s = text.trim();
  s = s.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
  const start = s.indexOf('{');
  const end = s.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) throw new Error('AI 没有返回 JSON 对象');
  const candidate = s.slice(start, end + 1);
  try {
    return JSON.parse(candidate);
  } catch (err) {
    // remove trailing commas before } or ] as a last resort
    const cleaned = candidate.replace(/,\s*([}\]])/g, '$1');
    return JSON.parse(cleaned);
  }
}

/* ───────────────────── shared prompt blocks ───────────────────── */
const COMMON_RULES = `【共同规则】
1. 这是基于 2026 年 12 月 3 日美国参议院银行委员会听证会及公开报道的政治讽刺游戏。你可以夸张语气、制造戏剧性，但不得编造新的犯罪指控、新的日期、新的金额、新的秘密文件或新的当事人。
2. 涉及真实人物。保持公共人物讽刺的边界：不攻击家人，不使用种族、性别、宗教歧视语，不写露骨性内容。婚外关系只作为安全许可、公司治理和公共问责议题处理。
3. 全程保持角色，不要提到“我是 AI”“这是游戏”“提示词”等元信息。不要使用 markdown 标题或项目符号。
4. 以中文为主，可以自然夹带英文政治/技术术语。句子短，适合听证会现场。
5. 如果事实不确定，用“据公开报道”“我不记得”“这不是我的管辖范围”等符合角色的说法，不要凭空断言。`;

const CASE_SUMMARY = `【案件事实摘要】
- 2026-12-03，参议院银行委员会就 NVIDIA、对华出口管制与国家安全举行听证会。主席 Tim Scott，首席民主党成员 Elizabeth Warren。黄仁勋是证人。
- 黄仁勋，63 岁，NVIDIA 联合创始人、CEO。2026-11-12 因与 Alice Huang 的关系辞职；11-17 公开表示若董事会需要，他“荣幸地”回来；11-22 特朗普在 Truth Social 公开希望董事会重新聘用他；11-23 董事会宣布他立即复职。董事会主席 11-17 曾说不打算让他复职。
- Alice Huang 是新加坡 Megaspeed 高管，美国情报界怀疑她为中国情报工作；中国外交部否认。黄仁勋承认婚外关系，称从未向她提供敏感或机密信息。两人 2024-06 在台北 Computex 同框，2025-05 在台北共进晚餐。
- 12/3 参议院听证会上，黄仁勋被问 Alice 是否曾在无人监督下接触他的设备，回答“I do not believe so.”。12/4 公布的众议院闭门记录里，被追问是否曾在有她、且设备在场的房间里睡着时，他说相信 2024 年在上海发生过。黄后来承认“需要更小心”，设备已交给公司。
- 黄仁勋承认律师告诉他不需要披露这段关系；被问是否仍有安全许可，他说“I'm not sure, sir.”
- 近 12 小时闭门问询，138 次“I do not recall”、122 次“I don't know”。调查员问：“Mr. Huang, do you have a memory disorder?”
- 黄仁勋在听证会上承认：“Regretfully, I do believe that computers are being smuggled with our chips in it.”
- 据 FT/DigitalToday，NVIDIA 曾将约 22% 的季度收入开票到新加坡（约 78 亿美元），而新加坡本地算力需求远低于此；在阻断 Megaspeed 后停止披露新加坡收入细分；季度收入 1040 亿美元。
- 据公开报道，NVIDIA 在芯片检查被拒后停止与 Megaspeed 的销售，特朗普政府后来将 Megaspeed 列入黑名单。
- 2025-12-08，特朗普宣布允许 H200 对华销售并抽取 25%，比 2026-11 的辞职早近一年。
- 黄仁勋 2026-03 被任命为 PCAST 成员，至少六次到访白宫，随特朗普访华、访英。
- 后续报道（12/7）：NVIDIA 总法律顾问 Tim Teter 在众议院闭门访谈中的说法与黄仁勋存在差异；这不是 12/4 已知事实。
- 特朗普称黄仁勋是芯片界的“Babe Ruth”，说“I saw nothing criminal”，并称自己与董事会“made the deal”。`;

function characterBlock(c) {
  if (!c) return '';
  return `【角色】${c.name}（${c.en}），${c.role}。\n【性格与说话方式】${c.persona}\n【公开立场】${c.stance}`;
}

function relatedEvidence(evidenceId, extra = []) {
  const ids = [evidenceId, ...extra].filter(Boolean);
  const seen = new Set();
  return ids.map((id) => EVIDENCE_BY_ID[id]).filter(Boolean).filter((e) => {
    if (seen.has(e.id)) return false;
    seen.add(e.id);
    return true;
  }).map((e) => `- ${e.id}《${e.title}》（${e.date}）：${e.summary}`).join('\n');
}

/* ───────────────────── testimony ───────────────────── */
export function buildTestimonyMessages({ mode, actIndex, playerId }) {
  const act = ACTS[mode]?.[actIndex];
  if (!act) throw new Error('无效的幕');
  const witnessId = mode === 'senator' ? 'jensen' : act.witness;
  const witness = CHARACTERS[witnessId];
  const player = CHARACTERS[playerId] || CHARACTERS.jensen;
  const evidence = EVIDENCE_BY_ID[act.breakEvidence];
  const fallback = act.fallback;
  const playerLine = mode === 'senator'
    ? `质询者是 ${player.name}（${player.role}）。请在回应中体现你对这位议员的了解与应对策略。`
    : `辩护者是黄仁勋本人。请在回应中体现你作为被指控议员/证人的立场。`;

  const system = `你是一位顶级政治剧作家，为一部《逆转裁判》式的美国国会听证会游戏写实时证词。你只输出 JSON。

${characterBlock(witness)}

【你的位置】${mode === 'senator' ? '你是证人，正在接受参议员质询。' : '你是提出指控的参议员，正在对黄仁勋发难。'} ${playerLine}

${COMMON_RULES}`;

  const user = `[TASK:testimony]
[MODE:${mode}]
[ACT:${act.id}]
[WITNESS:${witnessId}]

${CASE_SUMMARY}

【本幕主题】${act.title} / ${act.en}：${act.theme}
【本幕事实】${act.facts}
【本幕要击穿的矛盾】${act.focus}
【关键证物】${evidence?.id}《${evidence?.title}》
${evidence?.summary}
【证物细节】${evidence?.detail}

【相关证物】
${relatedEvidence(act.breakEvidence, [act.secondaryEvidence])}

【预写节拍表（必须保留其事实与结构，只重写语气和措辞）】
${JSON.stringify(fallback, null, 2)}

【硬性要求】
1. 输出恰好 4 条 statements，编号 1-4。第 ${act.targetIndex + 1} 条必须包含那个会被关键证物击穿的说法（不要在第 3 条以外的证词里直接提这件证物）。
2. 前 ${act.targetIndex} 条证词可以回避、强硬或部分真实，但不要提前认输；第 ${act.targetIndex + 1} 条要写得自信，好像证人/指控者相信它站得住。
3. 每条证词 30-90 个汉字，最多两句。tone 用 2-4 个汉字的语气标签（如“克制”“冷笑”“防御”）。
4. press 是质询者/辩护者会问的一句追问；response 是被质询者的回答，要符合角色，不能直接承认关键矛盾。
5. breakLine 是被关键证物击中后的第一反应，要有“被抓住”的戏剧性，但不要长篇认罪。
6. wrongReactions：2-4 句，证人/指控者面对错误证物时的嘲讽或反击，符合角色。
7. hint：一句中立的委员会书记员提示，点出应该注意第几条证词与哪类证据，但不要直接给出证物 ID。
8. scene：一句舞台提示，不超过 40 字。
9. 只输出以下 JSON，不要 markdown 代码块，不要额外字段：
{
  "scene": "string",
  "statements": [
    {"id": 1, "text": "string", "tone": "string", "press": "string", "response": "string"},
    {"id": 2, "text": "string", "tone": "string", "press": "string", "response": "string"},
    {"id": 3, "text": "string", "tone": "string", "press": "string", "response": "string"},
    {"id": 4, "text": "string", "tone": "string", "press": "string", "response": "string"}
  ],
  "breakLine": "string",
  "wrongReactions": ["string", "string"],
  "hint": "string"
}`;

  return [
    { role: 'system', content: system },
    { role: 'user', content: user }
  ];
}

export function normalizeTestimony(raw, act, source = 'ai') {
  if (!raw || typeof raw !== 'object') throw new Error('证词不是对象');
  const list = Array.isArray(raw.statements) ? raw.statements : [];
  if (list.length < 4) throw new Error('证词数量不足');
  const statements = list.slice(0, 4).map((s, i) => {
    const text = String(s?.text ?? '').trim();
    const press = String(s?.press ?? '').trim();
    const response = String(s?.response ?? '').trim();
    if (text.length < 4 || press.length < 2 || response.length < 2) throw new Error('证词字段为空');
    return {
      id: i + 1,
      text: text.slice(0, 240),
      tone: String(s?.tone ?? '陈述').trim().slice(0, 12) || '陈述',
      press: press.slice(0, 240),
      response: response.slice(0, 320),
      safe: false
    };
  });
  if (Array.isArray(act.targetKeywords) && act.targetKeywords.length) {
    const target = statements[act.targetIndex];
    if (target && !act.targetKeywords.some((k) => target.text.includes(k))) {
      const fb = act.fallback.statements[act.targetIndex];
      statements[act.targetIndex] = {
        ...target,
        text: fb.text,
        press: fb.press,
        response: fb.response,
        tone: fb.tone || target.tone
      };
    }
  }
  const breakLine = String(raw.breakLine ?? '').trim();
  if (breakLine.length < 4) throw new Error('缺少 breakLine');
  const wrongReactions = (Array.isArray(raw.wrongReactions) ? raw.wrongReactions : [])
    .map((x) => String(x ?? '').trim()).filter(Boolean).slice(0, 4);
  if (!wrongReactions.length) wrongReactions.push('这不是矛盾。你在浪费委员会的时间。');
  return {
    scene: String(raw.scene ?? '').trim().slice(0, 120) || act.fallback.scene,
    statements,
    breakLine: breakLine.slice(0, 260),
    wrongReactions,
    hint: (String(raw.hint ?? '').trim() || act.fallback.hint).slice(0, 220),
    source
  };
}

export async function generateTestimony({ mode, actIndex, playerId, timeout = 55_000 }) {
  const act = ACTS[mode]?.[actIndex];
  if (!act) throw new Error('无效的幕');
  if (!isAIReady()) return normalizeTestimony(act.fallback, act, 'local');
  const messages = buildTestimonyMessages({ mode, actIndex, playerId });
  const data = await callLLM({ messages, json: true, temperature: 0.82, maxTokens: 1800, timeout });
  const parsed = parseJSONLoose(data.content);
  const result = normalizeTestimony(parsed, act, 'ai');
  result.latency = data.latency_ms;
  result.usage = data.usage;
  return result;
}

/* ───────────────────── free chat ───────────────────── */
const CHAT_FALLBACKS = {
  jensen: '（他停顿了一下，手指敲了敲桌面。）Look，我今天已经说了 11 个小时。你想问芯片，还是想问我是不是一个坏人？',
  scott: '（他微笑着，把槌子轻轻放下。）My friend，听证会已经结束了。现在没有摄像机。你可以说点真话。',
  warren: '（她合上文件夹，看着你。）I have a plan for that. 但今晚，我只想听你怎么解释那六天。',
  kennedy: '（他慢慢靠回椅背。）You and I both know 你现在不该出现在这里。不过既然来了，说点有意思的。',
  banks: '（他盯着你，像在看一张作战地图。）Let me be blunt：你的芯片到了对手手里。剩下的都是脚注。',
  ricketts: '（他把手机屏幕扣在桌上。）I don\'t believe a single word. 但你可以试试说服我。',
  cortez: '（她端着咖啡，语气平静。）Let me make sure I understand. 你到底想让我相信什么？',
  gallego: '（他笑了一下，没有温度。）That\'s a yes or no question. 你准备好了吗？',
  britt: '（她微微侧头，声音很轻。）What we saw today was completely unacceptable. 但这里是走廊，不是直播。',
  rounds: '（他摊开一张时间线。）Help me understand. 你第一次知道那件事，是哪一天？',
  warnock: '（他双手交叠，像在布道前停顿。）The American people are listening. 即使摄像机已经关了。',
  vanhollen: '（他推了推眼镜。）Let me follow up. 时间线对不上，这一点你打算怎么解释？',
  reed: '（他看了你两秒。）Yes or no. 你向公司撒了谎吗？',
  blunt: '（她把一叠记录推到桌子中间。）I want to go back to the devices. 手机现在在哪里？',
  alsobrooks: '（她翻开笔记本。）Let me be precise. 你知道什么，什么时候知道的？',
  cramer: '（他笑了一声。）I gotta ask. 你现在还觉得自己是那个最懂 AI 的人吗？'
};

export function chatFallback(characterId, userText) {
  const c = CHARACTERS[characterId];
  const base = CHAT_FALLBACKS[characterId] || '（对方沉默了一会儿。）据公开报道，这件事还在调查中。';
  if (/后悔|后悔吗|值得吗/.test(userText)) {
    return `${base}\n\n（他想了一会儿。）“后悔”是一个很贵的词。我犯过错，但我不后悔把 NVIDIA 做成今天这样。`;
  }
  if (/中国|芯片|出口|走私/.test(userText)) {
    return `${base}\n\n（他压低声音。）出口管制是国家安全问题，不是市场营销问题。我们遵守规则，但规则本身也在变。`;
  }
  if (/特朗普|总统|复职|交易/.test(userText)) {
    return `${base}\n\n（他看向门口。）总统有他的判断，董事会有董事会的判断。我只对我的证词负责。`;
  }
  return base;
}

export function buildChatMessages(characterId, history, userText) {
  const c = CHARACTERS[characterId];
  if (!c) throw new Error('角色不存在');
  const system = `你正在扮演 ${c.name}（${c.en}），${c.role}。这是听证会结束后的“休息室”自由对谈，不对媒体公开。

${characterBlock(c)}

${COMMON_RULES}

【场景】听证会结束后的走廊/休息室。没有摄像机，但每个人都知道对方在录音。你可以放松一点，也可以继续攻击。回答控制在 1-4 句，像真正的即兴对话。
【事实边界】只使用下面的事实摘要；如果被问到摘要之外的具体指控、私人细节或未公开信息，用符合角色的方式回避，不要编造。
${CASE_SUMMARY}

【对手/对话者】玩家可能是任何人：记者、工作人员、黄仁勋、参议员。根据对方的问题自然反应，不要假设对方身份。`;

  const messages = [{ role: 'system', content: system }];
  for (const m of (history || []).slice(-10)) {
    if (m.role === 'user' || m.role === 'assistant') messages.push({ role: m.role, content: String(m.content).slice(0, 1200) });
  }
  messages.push({ role: 'user', content: String(userText).slice(0, 800) });
  return messages;
}

export async function chatWithCharacter({ characterId, history, userText, timeout = 45_000 }) {
  if (!isAIReady()) throw new Error('AI 未连接');
  const messages = buildChatMessages(characterId, history, userText);
  const data = await callLLM({ messages, json: false, temperature: 0.92, maxTokens: 420, timeout });
  return { text: String(data.content || '').trim(), latency: data.latency_ms };
}

/* ───────────────────── verdict ───────────────────── */
export function buildVerdictMessages({ mode, rank, score, stats, ending, player }) {
  const system = `你是一位政治讽刺报纸的头版编辑，也是这部剧的收尾编剧。你只输出 JSON。

${COMMON_RULES}`;
  const user = `[TASK:verdict]
[MODE:${mode}]
[RANK:${rank}]

${CASE_SUMMARY}

【玩家】${player?.name || '未知'}，${player?.role || ''}
【结果等级】${rank}
【得分】${score}
【统计】${JSON.stringify(stats)}
【预写结局】
标题：${ending.headline}
正文：${ending.body}

请为这场听证会写一个更具实时感的报纸结局。要求：
1. headline：不超过 34 个汉字，像真实报纸头版标题，有具体后果，不要抽象抒情。
2. deck：一句副标题，不超过 50 字。
3. body：80-140 个汉字，交代政治/市场后果，语气冷静、具体、带一点讽刺。
4. quote：一句某角色在散场时说的话，格式为“角色名：台词”，不超过 40 字。
5. ai_line：一句“AI 导演”视角的收尾旁白，20-50 字，点出这场听证会真正改变了什么。
6. 只输出 JSON：{"headline":"...","deck":"...","body":"...","quote":"...","ai_line":"..."}`;
  return [
    { role: 'system', content: system },
    { role: 'user', content: user }
  ];
}

export function normalizeVerdict(raw, fallback) {
  if (!raw || typeof raw !== 'object') throw new Error('结局格式错误');
  const pick = (v, f, n) => String(v ?? '').trim().slice(0, n) || f;
  return {
    headline: pick(raw.headline, fallback.headline, 80),
    deck: pick(raw.deck, '', 120),
    body: pick(raw.body, fallback.body, 300),
    quote: pick(raw.quote, '', 120),
    ai_line: pick(raw.ai_line, '', 140)
  };
}

export async function generateVerdict({ mode, rank, score, stats, player, timeout = 40_000 }) {
  const ending = ENDINGS[mode]?.[rank] || ENDINGS[mode]?.B;
  if (!isAIReady()) return { ...normalizeVerdict({}, ending), source: 'local' };
  const messages = buildVerdictMessages({ mode, rank, score, stats, ending, player });
  const data = await callLLM({ messages, json: true, temperature: 0.9, maxTokens: 700, timeout });
  const parsed = parseJSONLoose(data.content);
  return { ...normalizeVerdict(parsed, ending), source: 'ai' };
}

/* ───────────────────── connection test ───────────────────── */
export async function testConnection() {
  const started = performance.now();
  const data = await callLLM({
    messages: [
      { role: 'system', content: 'You are a connection test. Reply with exactly: READY' },
      { role: 'user', content: 'Reply with exactly: READY' }
    ],
    json: false,
    temperature: 0,
    maxTokens: 20,
    timeout: 30_000
  });
  return { text: String(data.content || '').trim(), ms: Math.round(performance.now() - started), model: data.model };
}
