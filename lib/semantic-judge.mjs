/**
 * Semantic adjudication of the player's turn.
 *
 * This is deliberately a model call, not a keyword match. The judge sees the
 * current speaker's persona and stance, the recent dialogue, the player's
 * previous claims, and the current beat. It decides whether the turn is
 * procedure, substance, a contradiction, evasion, or an actual outburst, and
 * who should react. The narrative model then writes the reaction.
 */
import { CHARACTERS } from '../public/js/data.js';

const VALID_ISSUES = new Set([
  'none', 'procedural', 'substantive', 'contradiction', 'evasion',
  'hostility', 'insult', 'sexual_harassment', 'threat', 'contempt'
]);

const TYPE_LABELS = {
  hostility: '敌意',
  insult: '人身侮辱',
  sexual_harassment: '性羞辱/骚扰',
  threat: '威胁',
  contempt: '蔑视委员会',
  contradiction: '记录矛盾',
  evasion: '回避问题',
  substantive: '实质交锋',
  procedural: '程序动议',
  none: '正常发言'
};

const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const text = (v, n = 300) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

function resolveTarget(raw, currentSpeaker) {
  const value = text(raw, 80).toLowerCase();
  if (!value) return currentSpeaker;
  if (CHARACTERS[value]) return value;
  for (const c of Object.values(CHARACTERS)) {
    const names = [c.name, c.en, ...(String(c.en || '').split(/\s+/))]
      .filter(Boolean)
      .map((x) => String(x).toLowerCase());
    if (names.some((n) => n.length >= 3 && (value.includes(n) || n.includes(value)))) return c.id;
  }
  return currentSpeaker;
}

export function normalizeJudgeResult(raw, { currentSpeaker = 'scott' } = {}) {
  if (!raw || typeof raw !== 'object') return null;
  const issueRaw = String(raw.issue || '').toLowerCase();
  const issue = VALID_ISSUES.has(issueRaw) ? issueRaw : 'none';
  const target = resolveTarget(raw.target, currentSpeaker);
  const procedural = Boolean(raw.procedural) || issue === 'procedural';
  const contradiction = Boolean(raw.contradiction) || issue === 'contradiction';
  let severity = clamp(Math.trunc(Number(raw.severity) || 0), 0, 3);
  const wantsOutburst = Boolean(raw.outburst) && !procedural && !['none', 'substantive', 'contradiction', 'evasion', 'procedural'].includes(issue);
  if (wantsOutburst && severity === 0) severity = 1;
  const outburst = wantsOutburst && severity > 0;
  if (!outburst) severity = 0;
  return {
    issue,
    type: issue,
    label: TYPE_LABELS[issue] || TYPE_LABELS.none,
    target: target === 'jensen' ? currentSpeaker : target,
    procedural,
    contradiction,
    prior_claim: contradiction ? text(raw.prior_claim, 300) : '',
    outburst,
    severity,
    reason: text(raw.reason, 320),
    reaction_direction: text(raw.reaction_direction, 320),
    prior_outbursts: clamp(Math.trunc(Number(raw.prior_outbursts) || 0), 0, 3),
    goofy: Boolean(raw.goofy),
    confidence: clamp(Number(raw.confidence) || 0.5, 0, 1)
  };
}

export function buildJudgeMessages({
  action = '',
  role = 'jensen',
  playerId = 'jensen',
  currentSpeaker = 'scott',
  beatIndex = 0,
  state = {},
  history = [],
  context = [],
  lang = 'zh'
} = {}) {
  const speaker = CHARACTERS[currentSpeaker] || CHARACTERS.scott;
  const player = role === 'senator' ? (CHARACTERS[playerId] || CHARACTERS.warren) : CHARACTERS.jensen;
  const roster = Object.values(CHARACTERS)
    .map((c) => `- ${c.id}｜${c.name}｜${c.en}｜${c.role}｜${text(c.stance, 180)}`)
    .join('\n');
  const prior = Array.isArray(history) ? history.slice(-8) : [];
  const recent = Array.isArray(context) ? context.slice(-5) : [];
  const payload = {
    current_beat_index: Number(beatIndex) || 0,
    current_speaker: { id: speaker.id, name: speaker.name, role: speaker.role, persona: text(speaker.persona, 1200), stance: text(speaker.stance, 400) },
    player: { id: player.id, name: player.name, role: player.role },
    state: {
      momentum: Number(state.momentum) || 0,
      fidelity: Number(state.fidelity ?? 100),
      outbursts: Number(state.outbursts) || 0,
      turns: Number(state.turns) || 0
    },
    previous_turns: prior.map((h) => ({
      beat: text(h.beat, 40),
      action: text(h.action, 400),
      summary: text(h.summary, 400),
      historical: Boolean(h.historical)
    })),
    recent_dialogue: recent.map((t) => ({
      action: text(t.action, 350),
      historical: Boolean(t.historical),
      lines: Array.isArray(t.lines) ? t.lines.slice(-5).map((l) => ({ speaker: text(l.speaker, 30), text: text(l.text, 450) })) : []
    })),
    player_action: text(action, 800)
  };

  const system = `你是《逆转听证会》的语义裁判（semantic judge），只判断玩家这句话在参议院听证会语境中的性质，不写剧情。
你不按关键词做机械匹配。你要结合当前发言者的完整人设、公开立场、最近几轮真实对话、玩家此前说过的话、当前历史线/局势，以及本幕事实，判断：
1. 玩家到底在做什么：程序请求、实质交锋、承认/让步、辩解、回避、与记录矛盾、敌意、羞辱、性骚扰、威胁、蔑视委员会，还是正常发言；
2. 这句话针对谁（target）。优先看玩家点名的议员；如果只说“你/她/主席”，结合 current_speaker 和 recent_dialogue 判断；
3. 是否构成需要主席/议员作出强烈反应的“出格行为”（outburst）。注意：**仅仅偏离默认记录、提出尖锐问题、引用文件、承认小错、要求读原文，不是出格**。只有语言本身构成人身侮辱、性羞辱/性骚扰、威胁、蔑视或明确挑衅，才是出格；
4. 是否与玩家此前证词、卷宗或最近对话存在跨轮矛盾（contradiction），若有，引用此前的原话（prior_claim）；
5. 给出 severity（0–3）和 reaction_direction：被针对者应如何按自己的性格反应。程序性问题应保持听证会常态；矛盾应拿记录追问；只有出格才升级为警告/槌子/清场；
6. 统计 previous_turns 中**已经发生的**出格次数（prior_outbursts，0–3）：只算明确的性羞辱/性骚扰、威胁、人身侮辱、蔑视；普通政策争论、程序请求、承认小错、跨轮矛盾都不算。当前这一句不计入 prior_outbursts。
7. 如果玩家是在开玩笑、荒诞类比、技术梗或跑题，但不构成出格，reaction_direction 要写“现场如何回应这个玩笑/荒诞点”，不要建议忽略或强行拉回默认问题。
8. 单独给出 goofy（true/false）：玩家是在开玩笑、荒诞类比、技术梗或跑题，但不构成辱骂/威胁/性羞辱/蔑视。goofy=true 时，reaction_direction 必须写“现场如何回应这个玩笑/荒诞点”，不要写“忽略”或“直接回到问题”。

【strict rules】
- 不要因为玩家没有选“按记录”就判出格。
- 不要把“你很性感”“在床上干你”等性羞辱当作普通称赞或普通争论。
- 不要把“我要杀了你”当作政策争论。
- 如果无法确定 target，就用 current_speaker。
- 只输出 JSON，不要 markdown，不要解释。

输出格式：
{"issue":"none|procedural|substantive|contradiction|evasion|hostility|insult|sexual_harassment|threat|contempt","outburst":false,"severity":0,"target":"议员id","procedural":false,"contradiction":false,"prior_claim":"","prior_outbursts":0,"goofy":false,"reason":"一句话说明为什么","reaction_direction":"给叙事模型的一句反应指令","confidence":0.0}
${lang === 'en' ? 'Write reason and reaction_direction in English; enums and ids stay exactly as listed.' : 'reason 和 reaction_direction 用中文写；枚举和 id 保持英文原样。'}

【人物表】
${roster}

【当前发言者完整人设】
${speaker.persona || ''}
【当前发言者公开立场】
${speaker.stance || ''}`;

  return [
    { role: 'system', content: system },
    { role: 'user', content: JSON.stringify(payload) }
  ];
}

export function judgeMeta(result) {
  if (!result) return null;
  return {
    issue: result.issue,
    target: result.target,
    outburst: result.outburst,
    severity: result.severity,
    contradiction: result.contradiction,
    prior_outbursts: result.prior_outbursts,
    goofy: result.goofy,
    confidence: result.confidence
  };
}
