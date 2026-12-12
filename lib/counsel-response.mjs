/**
 * Deterministic counsel damage-control.
 *
 * The narrative model is good at writing the room's reaction, but suggestions
 * are produced in the same JSON as the next scene and can drift back to the
 * next substantive question. When the semantic judge has already established
 * an outburst, the counsel bench must react to *that* before anything else.
 *
 * This module is intentionally pure and deterministic: it does not call a
 * model, cannot leak the slur back into the UI, and gives every player a
 * visible, useful way back from the outburst.
 */

const ORDER = ['levy', 'brown', 'reisner', 'haag', 'fischman'];

const LABELS = {
  zh: {
    levy: '止损 · 撤回并限制范围',
    brown: '危机 · 只道歉不辩论',
    reisner: '策略 · 把话题拉回记录',
    haag: '程序 · 服从主席裁定',
    fischman: '记录 · 逐字更正',
    reaction: '立刻止损',
    insult: '人身攻击',
    threat: '威胁',
    sexual_harassment: '性羞辱',
    contempt: '蔑视',
    hostility: '敌意',
    other: '越界发言'
  },
  en: {
    levy: 'Damage control · withdraw and narrow',
    brown: 'Crisis · apologize, do not argue',
    reisner: 'Strategy · return to the record',
    haag: 'Procedure · accept the chair',
    fischman: 'Record · correct it verbatim',
    reaction: 'DAMAGE CONTROL',
    insult: 'personal attack',
    threat: 'threat',
    sexual_harassment: 'sexual humiliation',
    contempt: 'contempt',
    hostility: 'hostility',
    other: 'out-of-line remark'
  }
};

function typeLabel(type, lang) {
  return LABELS[lang]?.[type] || LABELS[lang]?.other || LABELS.zh.other;
}

function stakesLine(count, lang) {
  if (lang === 'en') {
    if (count >= 4) return ' This is warning four. The next one is contempt.';
    if (count === 3) return ' That is three. Security is already watching the chair.';
    if (count === 2) return ' That is two on the record. Do not repeat it.';
    return '';
  }
  if (count >= 4) return ' 这是第 4 次，下一次就是藐视程序。';
  if (count === 3) return ' 这是第 3 次，安保已经在看主席。';
  if (count === 2) return ' 这是第 2 次，记录已经写下。';
  return '';
}

function suggestionsFor(id, { target, topic, type, lang }) {
  const zh = {
    levy: `主席先生，我收回刚才对${target}的${typeLabel(type, 'zh')}，并请书记员把这次收回记入记录。接下来我只回答与${topic}有关的事实问题。`,
    brown: `我向${target}道歉。那句话越界了，我不会重复。请主席允许我回到刚才的问题。`,
    reisner: `主席先生，我承认刚才对${target}越界，不把它包装成政策辩论。我收回那句话；请把道歉和对记录的质疑分开记录。`,
    haag: `主席先生，我服从你的程序裁定。刚才对${target}的话我收回；如果委员会按威胁或藐视记录，我配合。`,
    fischman: `请书记员把我刚才对${target}的话逐字读回，再记下更正：我收回人身攻击，只保留对文件的事实异议。`
  };
  const en = {
    levy: `Mr. Chairman, I withdraw the ${typeLabel(type, 'en')} against ${target} and ask the clerk to enter the withdrawal in the record. I will answer only the factual questions about ${topic}.`,
    brown: `I apologize to ${target}. That was out of line and I will not repeat it. Mr. Chairman, may I return to your question?`,
    reisner: `Mr. Chairman, I concede the remark to ${target} was out of line, not policy debate. I withdraw it; please record the apology and my challenge to the record as separate matters.`,
    haag: `Mr. Chairman, I accept your procedural ruling. I withdraw the remark to ${target}; if the committee treats it as a threat or contempt, record it under the rules and I will comply.`,
    fischman: `Please have the clerk read my remark to ${target} back verbatim, then record this correction: I withdraw the personal attack and keep only my factual objection to the document.`
  };
  const bank = lang === 'en' ? en : zh;
  return bank[id] || bank.levy;
}

function reactionFor(id, { target, topic, type, count, lang }) {
  const zh = {
    levy: `Levy 把笔放下，声音很低：“停。别再解释那句话。先向${target}道歉，再请主席把原话记进记录——只做这两件事。”`,
    brown: `Brown 往前探了探身：“你现在不是在辩论，是在止血。先向${target}道歉，不反问；下一句超过两行，槌子还会响。”`,
    reisner: `Reisner 把文件合上：“别再赢这一句。承认越界，把话题拉回${topic}；否则明天的头条只剩你的失态。”`,
    haag: `Haag 没有抬头：“${target}现在有权要求清场。先服从主席的程序裁定，再谈实体问题。”`,
    fischman: `Fischman 推了推眼镜：“要求逐字读回，然后只更正事实；不要对语气做二次解释。”`
  };
  const en = {
    levy: `Levy puts the pen down, voice low: “Stop. Do not explain the remark. Apologize to ${target}, then ask the chair to enter the words in the record — those two things only.”`,
    brown: `Brown leans forward: “You are not debating now; you are doing damage control. Apologize to ${target}. Do not counter-question. If your next answer runs past two lines, the gavel comes down again.”`,
    reisner: `Reisner closes the file: “Stop trying to win this exchange. Concede the line, pull the room back to ${topic}, or the only headline left is your temper.”`,
    haag: `Haag does not look up: “${target} can now move to clear the room. Accept the chair’s procedural ruling first; argue the substance second.”`,
    fischman: `Fischman adjusts his glasses: “Have the clerk read it back verbatim, then correct only the facts. Do not explain your tone a second time.”`
  };
  const bank = lang === 'en' ? en : zh;
  return (bank[id] || bank.levy) + stakesLine(count, lang);
}

/**
 * @param {object} opts
 * @param {string[]} opts.advisors  Advisor ids in display order.
 * @param {Record<string, object>} opts.justices  Lawyer profiles by id.
 * @param {string} opts.targetName  Senator/chair the player insulted.
 * @param {string} opts.topic  Current beat title/en, used to pull back to the record.
 * @param {string} opts.type  Semantic judge issue type.
 * @param {number} opts.count  Outburst number, 1–5.
 * @param {'zh'|'en'} opts.lang
 * @returns {{reaction: object, suggestions: object[]}}
 */
export function buildOutburstCounsel({
  advisors = [],
  justices = {},
  targetName = '议员',
  topic = '记录',
  type = 'insult',
  count = 1,
  lang = 'zh'
} = {}) {
  const language = lang === 'en' ? 'en' : 'zh';
  const picked = [];
  for (const id of advisors) {
    if (justices[id] && !picked.includes(id)) picked.push(id);
  }
  for (const id of ORDER) {
    if (justices[id] && !picked.includes(id)) picked.push(id);
  }
  const ids = picked.slice(0, 3);
  if (!ids.length) ids.push('levy', 'brown', 'reisner');

  const preferred = type === 'contempt'
    ? 'haag'
    : (type === 'threat' || type === 'sexual_harassment' || type === 'insult' || type === 'hostility' ? 'brown' : 'levy');
  const reactionId = ids.includes(preferred) ? preferred : ids[0];

  const labels = LABELS[language];
  const suggestions = ids.map((id) => ({
    justice: id,
    text: suggestionsFor(id, { target: targetName, topic, type, lang: language }),
    label: labels[id] || labels.levy,
    historical: false,
    canonical: false
  }));

  return {
    reaction: {
      justice: reactionId,
      label: labels.reaction,
      text: reactionFor(reactionId, {
        target: targetName, topic, type, count, lang: language
      })
    },
    suggestions
  };
}
