/**
 * STATIC DEMO — no API key, no server, no model.
 *
 * This is deliberately a different experience from the full game: it replays
 * the authored 12-scene records and keeps the "with a key you can do more"
 * affordance visible at every step. 12/10 stays fixed even in the full game,
 * because the real hearing was classified and had no public transcript.
 */
import { HEARINGS, getHearing } from './hearings.js';
import { CHARACTERS } from './data.js';
import { JUSTICES } from './story-data.js';
import { renderPortrait } from './portraits.js';

const GITHUB = 'https://github.com/fishender/turnaround-hearing';
const RUN = GITHUB + '#现在怎么玩';
const langParam = new URLSearchParams(location.search).get('lang');
const state = {
  lang: langParam === 'en' ? 'en' : 'zh',
  view: 'home',
  hearing: '1204',
  scene: 0,
  phase: 'question',
  branch: null,
  warnings: 0,
  version: '—'
};

const TEXT = {
  zh: {
    demo: '静态试玩',
    noKey: '无需 Key',
    twoHearings: '两场听证会 · 固定 12 幕',
    homeKicker: 'TURNAROUND HEARING · STATIC DEMO',
    homeTitle: '先走一遍记录。',
    homeLead: '不用安装、不用 Key、不用等模型。选一场听证会，按公开记录走完 12 幕；每幕可选律师建议或预写心里话。',
    choose: '选择听证会',
    publicTag: '公开 · 记录重演',
    publicDesc: '12 幕固定记录。带 Key 的完整版可以自由发言、激怒议员、进入 24 轮延长听证。',
    closedTag: '闭门 · 公开记录重构',
    closedDesc: 'HPSCI 闭门会，没有公开 transcript。12 幕按公开声明与会后发言重构；不开放即兴。',
    open: '进入试玩',
    keyBannerTitle: '你正在玩无 Key 演示版',
    keyBannerText: '固定 12 幕 + 预写分支，不能自己写。带 Key 更好玩：想骂什么就写什么，让 AI 现场回你；12/4 还能拖到第 24 轮。',
    keyCta: '看看带 Key 能做什么',
    keyShort: 'KEY',
    fullVersion: '完整版',
    github: 'GitHub',
    language: 'English',
    back: '返回选择',
    act: '第 {n} 幕',
    scene: '第 {n} / {total} 幕',
    answerAs: '按公开记录回答',
    next: '下一幕',
    finish: '走到结局',
    lockedTitle: '灰色输入框：这里只能选。',
    lockedDesc: 'Demo 只允许选律师建议或心里话。带 Key 后，这个输入框才会打开，你可以自己写、继续骂、道歉，或把听证会拖到 24 轮。',
    lawyerSection: '律师建议',
    innerSection: '你的心里话',
    innerHint: 'Demo 预写分支 · 说出口就会有人回应',
    choiceHint: '选一条律师建议，或说一句心里话。两者都会推进固定剧本；只有带 Key 才能自己写。',
    lawyerBadge: '律师',
    innerBadge: '心里话',
    canonicalBadge: '按记录',
    nextScene: '下一幕',
    warningCount: '现场警告 {n}/5 · DEMO',
    warningNote: '完整版第 5 次会清场；Demo 仍按剧本继续。',
    innerTease: '这是一句 Demo 预写台词。带 Key 后，你可以自己写下一句，让议员按人设回你——继续骂、道歉，或把听证会拖到第 24 轮。',
    branchLabel: 'Demo 分支',
    lawyerTease: '律师建议也是 Demo 预写台词。完整版里，你可以不选它，自己写下一句。',
    endingWarnings: '你在 Demo 里累计了 {n} 次现场警告。完整版第 5 次会清场；Demo 不会。',
    demoStamp: 'DEMO · 固定台词',
    witness: '证人',
    you: '你 · 黄仁勋',
    narration: '记录',
    keyModalTitle: '带 Key 的完整版',
    keyModalLead: '同一个游戏，多一层实时叙事。',
    benefit1: '12/4 公开续会：自由输入，DeepSeek 现场回应，5 段警告，24 轮延长听证。',
    benefit2: '你可以认真质证，也可以荒诞、搞笑、和议员对骂——只有真正辱骂/威胁才累计警告。',
    benefit3: '12/10 闭门会：带 Key 也保持固定重构。真实的闭门会没有公开 transcript，不能假装知道密室内容。',
    steps: '本地开启完整版',
    step1: 'git clone ' + GITHUB + '.git',
    step2: 'DEEPSEEK_API_KEY=你的key npm start',
    step3: '打开 http://127.0.0.1:4173',
    close: '关闭',
    comparison: '试玩版 vs 完整版',
    free: '自由发言',
    fixed: '固定 12 幕',
    warning: '5 段警告',
    rounds: '24 轮延长听证',
    yes: '有',
    no: '没有',
    endingLead: '你刚刚走完的是一段固定的公开记录。',
    endingKey: '带 Key 的完整版可以让你在关键时刻改变方向：自由回答、挑衅、道歉、对骂，或把听证会拖到第 24 轮。',
    replay: '再走一遍',
    home: '回到选择',
    version: '版本',
    loading: '正在打开记录…',
    demoFooter: '静态试玩 · 不调用模型 · 不收集访客数据',
    closedFixed: '12/10 即使有 Key 也保持固定重构。',
    keyNote: '试玩不需要 Key；完整版需要 DeepSeek Key。'
  },
  en: {
    demo: 'STATIC DEMO',
    noKey: 'NO KEY',
    twoHearings: 'TWO HEARINGS · 12 SCENES EACH',
    homeKicker: 'TURNAROUND HEARING · STATIC DEMO',
    homeTitle: 'Walk the record first.',
    homeLead: 'No install. No key. No waiting for a model. Pick a hearing and play its 12 authored scenes — lawyer advice or a pre-written inner voice at every step.',
    choose: 'CHOOSE A HEARING',
    publicTag: 'PUBLIC · RECORD REPLAY',
    publicDesc: '12 fixed scenes. With a key, the full version lets you answer freely, provoke senators, and push the December 4 hearing to round 24.',
    closedTag: 'CLOSED · PUBLIC-RECORD RECONSTRUCTION',
    closedDesc: 'The HPSCI closed session had no public transcript. 12 scenes reconstructed from public statements and post-hearing remarks. No free play.',
    open: 'ENTER DEMO',
    keyBannerTitle: 'You are playing the no-key demo',
    keyBannerText: '12 fixed scenes plus pre-written branches. You cannot write your own line. With a key it gets better: write any insult, let the model answer, and push December 4 to round 24.',
    keyCta: 'See what a key unlocks',
    keyShort: 'KEY',
    fullVersion: 'FULL VERSION',
    github: 'GitHub',
    language: '中文',
    back: 'Back to choice',
    act: 'ACT {n}',
    scene: 'SCENE {n} / {total}',
    answerAs: 'Answer on the public record',
    next: 'Next scene',
    finish: 'Go to ending',
    lockedTitle: 'Grey input: choices only.',
    lockedDesc: 'The demo only lets you pick lawyer advice or an inner voice. With a key, this input opens and you can write your own line, keep fighting, apologize, or push the hearing to round 24.',
    lawyerSection: 'LAWYER ADVICE',
    innerSection: 'YOUR INNER VOICE',
    innerHint: 'Pre-written demo branch · say it and someone answers',
    choiceHint: 'Pick a lawyer line or an inner voice. Both move the fixed script; only a key lets you write your own.',
    lawyerBadge: 'COUNSEL',
    innerBadge: 'INNER VOICE',
    canonicalBadge: 'ON THE RECORD',
    nextScene: 'Next scene',
    warningCount: 'WARNING {n}/5 · DEMO',
    warningNote: 'In the full version the fifth warning clears the room; the demo keeps going.',
    innerTease: 'That was a pre-written demo line. With a key, you can write the next one yourself and let the senator answer in character — keep fighting, apologize, or push the hearing to round 24.',
    branchLabel: 'DEMO BRANCH',
    lawyerTease: 'The lawyer lines are pre-written too. In the full version you can ignore them and write your own.',
    endingWarnings: 'You collected {n} warnings in the demo. In the full version the fifth clears the room; the demo does not.',
    demoStamp: 'DEMO · FIXED LINES',
    witness: 'WITNESS',
    you: 'You · Jensen Huang',
    narration: 'RECORD',
    keyModalTitle: 'The full version with a key',
    keyModalLead: 'The same game, with a live narrative layer.',
    benefit1: 'December 4: free input, live DeepSeek responses, five warnings, and a 24-round extended hearing.',
    benefit2: 'Play it straight, absurd, or combative. Only genuine abuse, threats or contempt accumulate warnings.',
    benefit3: 'December 10 stays a fixed reconstruction even with a key. The real closed hearing had no public transcript; the game will not pretend to know what was said inside.',
    steps: 'Run the full version locally',
    step1: 'git clone ' + GITHUB + '.git',
    step2: 'DEEPSEEK_API_KEY=your-key npm start',
    step3: 'Open http://127.0.0.1:4173',
    close: 'Close',
    comparison: 'DEMO vs FULL VERSION',
    free: 'Free input',
    fixed: 'Fixed 12 scenes',
    warning: 'Five warnings',
    rounds: '24-round extension',
    yes: 'Yes',
    no: 'No',
    endingLead: 'What you just walked was a fixed public record.',
    endingKey: 'With a key, you can change direction at the key moments: answer freely, provoke, apologize, fight back, or push the hearing to round 24.',
    replay: 'Walk it again',
    home: 'Back to choice',
    version: 'VERSION',
    loading: 'Opening the record…',
    demoFooter: 'Static demo · no model · no visitor tracking',
    closedFixed: 'December 10 stays fixed even with a key.',
    keyNote: 'The demo needs no key; the full version needs a DeepSeek key.'
  }
};

const INNER = {
  zh: {
    '1204': {
      insult: [
        '主席，你连这个问题都问不明白，你他妈在浪费所有人的时间。',
        '你这条领带比你本人更懂半导体。',
        '我见过更聪明的停车场保安。',
        '你们问来问去，不就是想让我替你们的失败背锅吗？',
        '你刚才那句话，连我公司的法务实习生都说不出口。',
        '你是在质询，还是在给自己剪竞选广告？'
      ],
      joke: [
        '主席，你的发型比这份记录更需要一个独立调查。',
        '这问题问得，像是你们第一次见到 GPU。',
        '我可以回答，但你们得先承认自己没读过那份记录。',
        '你们要是把查我的时间拿去查预算，政府可能已经开门了。',
        '我建议委员会先休会，去问问 Siri 什么叫 GPU。',
        '这屋里的空调比这个问题更有信息量。'
      ],
      contempt: [
        '你们不是要真相，你们只是要一段能上电视的片段。',
        '这屋子里最不专业的人，正在问我专不专业。',
        '你们已经决定我有罪了，何必还装程序？',
        '这不是听证会，这是一场提前写好结论的表演。',
        '你们连 transcript 都没读完，就来问我记不记得。'
      ]
    },
    '1210': {
      insult: [
        '主席，你连这个问题都问不明白，你他妈在浪费所有人的时间。',
        '你们把三个小时浪费在这间屋子里，就为了问我记不记得？',
        '我见过更聪明的停车场保安。',
        '你刚才那句话，连我公司的法务实习生都说不出口。',
        '你们问来问去，不就是想让我替你们的失败背锅吗？'
      ],
      joke: [
        '这间屋子没有摄像机，你们还是想演给谁看？',
        '我们可以休会，去问问 Siri 什么叫 GPU。',
        '你们要是把查我的时间拿去查预算，政府可能已经开门了。',
        '这屋里的空调比这个问题更有信息量。'
      ],
      contempt: [
        '你们不是要真相，你们只是要一份能写进竞选广告的 record。',
        '这屋子里最不专业的人，正在问我专不专业。',
        '你们已经决定我有罪了，何必还装程序？',
        '你们连 transcript 都没有，就来问我记不记得。'
      ]
    }
  },
  en: {
    '1204': {
      insult: [
        'Mr. Chairman, you cannot even frame the question. You are wasting everyone’s fucking time.',
        'Your tie understands semiconductors better than you do.',
        'I have met sharper parking attendants.',
        'You are not looking for answers. You are looking for someone to blame.',
        'That question could not get past my company’s legal intern.',
        'Is this oversight, or a campaign ad with a gavel?'
      ],
      joke: [
        'Mr. Chairman, your haircut needs an independent investigation more than this record does.',
        'That question sounds like the first time you have seen a GPU.',
        'I can answer, but first admit you did not read the transcript.',
        'If you spent this much time on the budget, the government might be open.',
        'Let us recess and ask Siri what a GPU is.',
        'The air conditioning has more information than that question.'
      ],
      contempt: [
        'You do not want the truth. You want a clip for the evening news.',
        'The least qualified person in this room is asking me about competence.',
        'You have already decided I am guilty. Why pretend this is procedure?',
        'This is not a hearing. It is a performance with a pre-written conclusion.',
        'You have not finished the transcript, and you are asking me what I remember.'
      ]
    },
    '1210': {
      insult: [
        'Mr. Chairman, you cannot even frame the question. You are wasting everyone’s fucking time.',
        'You spent three hours in this room just to ask whether I remember?',
        'I have met sharper parking attendants.',
        'That question could not get past my company’s legal intern.',
        'You are not looking for answers. You are looking for someone to blame.'
      ],
      joke: [
        'There are no cameras in this room. Who exactly are you performing for?',
        'Let us recess and ask Siri what a GPU is.',
        'If you spent this much time on the budget, the government might be open.',
        'The air conditioning has more information than that question.'
      ],
      contempt: [
        'You do not want the truth. You want a record for a campaign ad.',
        'The least qualified person in this room is asking me about competence.',
        'You have already decided I am guilty. Why pretend this is procedure?',
        'You do not even have a transcript, and you are asking what I remember.'
      ]
    }
  }
};

const CLOSED_LAWYER = {
  zh: [
    { justice: 'levy', label: '程序 · 请主席明确依据', text: '主席先生，请先明确这一问题的程序依据；我只回答记录里有的内容。' },
    { justice: 'brown', label: '事实 · 只回答一个事实', text: '我只回答一个事实：我是否向任何人提供了敏感信息。' },
    { justice: 'fischman', label: '记录 · 只给时间线', text: '我按时间线回答：我什么时候知道、什么时候交出设备、什么时候向政府报告。' }
  ],
  en: [
    { justice: 'levy', label: 'Procedure · Ask for the authority', text: 'Mr. Chairman, first identify the procedural basis for that question. I will answer only what is in the record.' },
    { justice: 'brown', label: 'Facts · One fact only', text: 'I will answer one fact: whether I provided sensitive information to anyone.' },
    { justice: 'fischman', label: 'Record · Timeline only', text: 'I will answer on a timeline: when I knew, when I handed over the devices, and when I reported to the government.' }
  ]
};

const REACTIONS = {
  zh: {
    insult: {
      scott: 'Scott 没有抬高音量。他把笔放下：“证人，你刚才那句话会被记进记录。收回，或者接受主席的裁断。”',
      warren: 'Warren 没有笑：“你越是这样说，越证明问题不在记录里。”',
      himes: 'Himes 合上文件：“That is not an answer. 记录在案。”',
      crawford: 'Crawford 没有抬头：“这个房间不是让你骂人的。记录在案。”',
      default: '被点到名字的议员停了一下：“证人，注意你的用词。记录在案。”'
    },
    contempt: {
      scott: 'Scott 敲了一下槌，声音不重：“你在挑战这个委员会。记录在案。”',
      warren: 'Warren 把文件合上：“这不是辩论，这是藐视。”',
      himes: 'Himes 看着你：“You are testing the chair. That is a mistake.”',
      crawford: 'Crawford 把“contempt”写进记录：“你可以不同意，但不能蔑视程序。”',
      default: '主席敲了一下槌：“记录会显示你刚才的态度。”'
    },
    joke: {
      scott: 'Scott 敲了一下槌：“这不是脱口秀。下一个问题。”',
      warren: 'Warren 的嘴角动了一下，但没有笑：“你还有别的话要说吗？”',
      himes: 'Himes 停了一秒：“记录会显示你刚才的玩笑。”',
      crawford: 'Crawford 没有笑：“SCIF 不是喜剧俱乐部。”',
      default: '旁听席有人笑了一声，随即被主席敲槌压下去。'
    }
  },
  en: {
    insult: {
      scott: 'Scott does not raise his voice. He sets the pen down: “Witness, those words will go into the record. Withdraw them, or accept the chair’s ruling.”',
      warren: 'Warren does not smile: “The more you talk like that, the more you prove the problem is not the record.”',
      himes: 'Himes closes the folder: “That is not an answer. The record will show it.”',
      crawford: 'Crawford does not look up: “This room is not for that language. The record will show it.”',
      default: 'The senator pauses: “Watch your language, witness. The record will show it.”'
    },
    contempt: {
      scott: 'Scott brings the gavel down once, lightly: “You are challenging this committee. The record will show it.”',
      warren: 'Warren closes the file: “That is not debate. That is contempt.”',
      himes: 'Himes looks at you: “You are testing the chair. That is a mistake.”',
      crawford: 'Crawford writes “contempt” into the record: “You may disagree, but you will not show contempt for the process.”',
      default: 'The chair brings the gavel down: “The record will show your attitude.”'
    },
    joke: {
      scott: 'Scott taps the gavel: “This is not a talk show. Next question.”',
      warren: 'Warren’s mouth twitches, but she does not smile: “Do you have anything else to say?”',
      himes: 'Himes pauses: “The record will show the joke.”',
      crawford: 'Crawford does not smile: “The SCIF is not a comedy club.”',
      default: 'Someone in the room laughs, then the chair’s gavel cuts it off.'
    }
  }
};

const t = (key, vars = {}) => {
  const value = TEXT[state.lang]?.[key] ?? TEXT.zh[key] ?? key;
  return String(value).replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
};
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function speaker(id) {
  if (id === 'player') return { name: t('you'), role: '' };
  const c = CHARACTERS[id];
  if (!c) return { name: id || '—', role: '' };
  return { name: c.name, role: state.lang === 'en' ? (c.roleEn || c.role) : c.role };
}
function portrait(id) {
  const c = CHARACTERS[id] || CHARACTERS.scott;
  return `<div class="portrait">${renderPortrait(c, { expression: 'neutral' })}</div>`;
}
function header() {
  return `<header class="topbar">
    <a class="brand" href="?lang=${state.lang}"><span class="brand-mark">§</span><span><b>逆转听证会</b><small>TURNAROUND HEARING</small></span></a>
    <div class="top-actions">
      <span class="version" data-version>v${esc(state.version)}</span>
      <button class="ghost small" data-lang>${t('language')}</button>
      <a class="ghost small" href="${GITHUB}" target="_blank" rel="noopener">${t('github')}</a>
    </div>
  </header>`;
}
function keyBanner() {
  return `<div class="key-banner">
    <span class="key-pill">🔑 ${t('keyShort')}</span>
    <div class="key-copy"><b>${t('keyBannerTitle')}</b><span>${t('keyBannerText')}</span></div>
    <button class="key-button" data-key>${t('keyCta')}</button>
  </div>`;
}
function home() {
  const cards = ['1204', '1210'].map((id) => {
    const h = HEARINGS[id];
    const title = state.lang === 'en' ? h.titleEn : h.titleZh;
    const tag = state.lang === 'en' ? h.tagEn : h.tagZh;
    const desc = state.lang === 'en' ? h.descEn : h.descZh;
    const who = id === '1204' ? 'jensen' : 'crawford';
    return `<button class="hearing-card${id === '1210' ? ' is-closed' : ''}" data-hearing="${id}">
      <div class="card-portrait">${portrait(who)}</div>
      <div class="card-copy">
        <span class="card-num">${id === '1204' ? '01' : '02'}</span>
        <div class="card-tag">${esc(tag)}</div>
        <h2>${esc(title)}</h2>
        <p>${esc(desc)}</p>
        <span class="card-cta">${t('open')} →</span>
      </div>
    </button>`;
  }).join('');
  return `${header()}${keyBanner()}<main class="home">
    <div class="eyebrow">${t('homeKicker')}</div>
    <h1>${t('homeTitle')}</h1>
    <p class="home-lead">${t('homeLead')}</p>
    <div class="section-label">${t('choose')}</div>
    <div class="hearing-grid">${cards}</div>
    <div class="home-foot">
      <span>${t('demoFooter')}</span>
      <a href="${RUN}" target="_blank" rel="noopener">${t('fullVersion')} →</a>
    </div>
  </main>`;
}
function renderBlocks(blocks) {
  return (blocks || []).map((b) => {
    if (b.type === 'dialogue') {
      const s = speaker(b.speaker);
      return `<div class="line"><div class="line-who">${esc(s.name)}${s.role ? `<small>${esc(s.role)}</small>` : ''}</div><p>${esc(b.text)}</p></div>`;
    }
    return `<p class="narration">${esc(b.text)}</p>`;
  }).join('');
}
const KIND_LABELS = {
  zh: { insult: '粗口', joke: '嘲弄', contempt: '挑衅' },
  en: { insult: 'PROFANITY', joke: 'MOCKERY', contempt: 'CONTEMPT' }
};

const LAWYER_REPLY = {
  zh: {
    scott: 'Scott 在记录上划了一下：“记下了。下一幕。”',
    warren: 'Warren 没有抬头：“这不是回答，但先记下。”',
    himes: 'Himes 合上文件：“The record will show that.”',
    crawford: 'Crawford 没有评价：“Recorded. Next.”',
    default: '书记员把这句话记进记录。房间等着下一句。'
  },
  en: {
    scott: 'Scott marks the record: “Noted. Next scene.”',
    warren: 'Warren does not look up: “That is not an answer, but it is recorded.”',
    himes: 'Himes closes the file: “The record will show that.”',
    crawford: 'Crawford does not react: “Recorded. Next.”',
    default: 'The clerk enters the line. The room waits for the next question.'
  }
};

function lawyerReply(id) {
  return LAWYER_REPLY[state.lang]?.[id] || LAWYER_REPLY[state.lang]?.default || '';
}
function targetId(scene) {
  return CHARACTERS[scene.speaker] ? scene.speaker : 'scott';
}
function lawyerOptions(scene) {
  const out = [{
    justice: scene.defaultJustice,
    text: scene.defaultAnswer,
    label: scene.defaultLabel,
    canonical: true
  }];
  for (const a of scene.alternatives || []) {
    out.push({ justice: a.justice, text: a.text, label: a.label, canonical: false });
  }
  if (out.length < 3) {
    for (const a of CLOSED_LAWYER[state.lang] || []) {
      if (!out.some((x) => x.justice === a.justice)) out.push({ ...a, canonical: false });
    }
  }
  return out.slice(0, 3);
}
function innerOptions(scene) {
  const pool = INNER[state.lang]?.[state.hearing] || INNER.zh['1204'];
  return ['insult', 'joke', 'contempt'].map((kind, i) => {
    const lines = pool[kind] || [];
    return { kind, text: lines[(state.scene * 2 + i) % Math.max(1, lines.length)] || '' };
  });
}
function choiceCards(scene) {
  const lawyers = lawyerOptions(scene);
  const inner = innerOptions(scene);
  const cards = [
    ...lawyers.map((x, i) => {
      const j = JUSTICES[x.justice];
      return `<button class="choice-card lawyer" type="button" data-choice="lawyer:${i}">
        <div class="choice-top"><span class="choice-badge">${t('lawyerBadge')}${x.canonical ? ` · ${t('canonicalBadge')}` : ''}</span><span class="choice-num">0${i + 1}</span></div>
        <b>${esc(j?.name || 'Counsel')}</b>
        <small>${esc(x.label || '')}</small>
        <p>${esc(x.text || '')}</p>
      </button>`;
    }),
    ...inner.map((x, i) => `<button class="choice-card inner" type="button" data-choice="inner:${i}">
      <div class="choice-top"><span class="choice-badge">${t('innerBadge')} · ${KIND_LABELS[state.lang]?.[x.kind] || x.kind}</span><span class="choice-num">0${i + 1}</span></div>
      <b>${t('branchLabel')}</b>
      <p>“${esc(x.text)}”</p>
    </button>`)
  ].join('');
  return `<div class="choice-panel">
    <div class="choice-hint">${t('choiceHint')}</div>
    <div class="choice-legend"><span class="lawyer">${t('lawyerSection')}</span><span class="inner">${t('innerSection')} · ${t('innerHint')}</span></div>
    <div class="choice-grid">${cards}</div>
  </div>`;
}

function makeLawyerBranch(choice, scene) {
  return {
    kind: 'lawyer',
    label: choice.label,
    justice: choice.justice,
    text: choice.text,
    warning: null,
    blocks: [
      { type: 'narration', text: state.hearing === '1210' ? '书记员把回答敲进记录。SCIF 里没有人接话。' : '旁听席的翻纸声停了一拍。' },
      { type: 'dialogue', speaker: scene.speaker, text: lawyerReply(scene.speaker) }
    ]
  };
}
function makeInnerBranch(choice, scene) {
  const target = targetId(scene);
  const isJoke = choice.kind === 'joke';
  if (!isJoke) state.warnings = Math.min(5, state.warnings + 1);
  const warning = isJoke ? null : state.warnings;
  const reaction = REACTIONS[state.lang]?.[choice.kind]?.[target] || REACTIONS[state.lang]?.[choice.kind]?.default || '';
  const closed = state.hearing === '1210';
  const blocks = [
    {
      type: 'narration',
      text: isJoke
        ? (closed ? 'SCIF 里没有人笑。书记员停了一秒，继续敲字。' : '旁听席先安静了半秒，然后有人没忍住笑了一声。')
        : (closed ? 'SCIF 里安静了半秒。书记员停下键盘。' : '旁听席先安静了半秒，随后快门声像雨点一样响起来。')
    },
    { type: 'dialogue', speaker: target, text: reaction },
    {
      type: 'narration',
      text: warning >= 5
        ? (state.lang === 'en'
          ? 'The Sergeant-at-Arms shifts at the door. The full version would clear the room here; the demo keeps going.'
          : 'Sergeant-at-Arms 在门口动了一下。完整版会在这里清场；Demo 仍按剧本继续。')
        : (warning
          ? (state.lang === 'en' ? `The warning is entered: ${warning}/5.` : `现场警告被记入：${warning}/5。`)
          : (state.lang === 'en' ? 'No warning is entered. The room moves on.' : '这一次没有累计警告。记录继续。'))
    }
  ];
  return {
    kind: 'inner',
    kindLabel: KIND_LABELS[state.lang]?.[choice.kind] || choice.kind,
    text: choice.text,
    warning,
    blocks
  };
}
function choose(kind, index) {
  const h = getHearing(state.hearing, state.lang);
  const scene = h.scenes[state.scene];
  if (!scene) return;
  if (kind === 'lawyer') {
    const choice = lawyerOptions(scene)[index];
    if (!choice) return;
    state.branch = makeLawyerBranch(choice, scene);
  } else {
    const choice = innerOptions(scene)[index];
    if (!choice) return;
    state.branch = makeInnerBranch(choice, scene);
  }
  render();
}
function branchHTML(scene, h) {
  const b = state.branch;
  if (!b) return '';
  const isLast = state.scene >= h.scenes.length - 1;
  return `<section class="script branch-script">
    <div class="branch-kicker">${t('branchLabel')} · ${esc(state.lang === 'en' ? h.beats[scene.beatIndex]?.en : h.beats[scene.beatIndex]?.title)}</div>
    <div class="player-answer"><div class="line-who">${t('you')} · ${b.kind === 'inner' ? `${t('innerBadge')} · ${esc(b.kindLabel)}` : `${t('lawyerBadge')} · ${esc(b.justice ? JUSTICES[b.justice]?.name || '' : '')}`}</div><p>${esc(b.text)}</p></div>
    ${renderBlocks(b.blocks)}
  </section>
  ${b.warning ? `<div class="demo-warning">${t('warningCount', { n: b.warning })}${b.warning >= 5 ? ` · ${t('warningNote')}` : ''}</div>` : ''}
  ${b.kind === 'inner' ? `<div class="key-tease"><b>${t('branchLabel')}</b><p>${t('innerTease')}</p><button class="key-button" data-key>${t('keyCta')}</button></div>` : `<div class="key-tease subtle"><p>${t('lawyerTease')}</p></div>`}
  <div class="play-actions"><button class="primary" data-next>${isLast ? t('finish') : t('nextScene')} →</button><span>${t('demoStamp')}</span></div>`;
}

function player() {
  const h = getHearing(state.hearing, state.lang);
  const scene = h.scenes[state.scene];
  if (!scene) { state.view = 'ending'; return ending(); }
  const beat = h.beats[scene.beatIndex] || h.beats[0];
  const s = speaker(scene.speaker);
  const branch = state.branch;
  const warning = state.warnings ? `<span class="play-warning">${t('warningCount', { n: state.warnings })}</span>` : '';
  return `${header()}${keyBanner()}<main class="play${branch ? ' is-branch' : ''}">
    <div class="play-top">
      <button class="back" data-home>← ${t('back')}</button>
      <div class="play-meta"><span class="demo-dot">● ${t('demo')}</span><span>${esc(h.meta.title)}</span><span>${t('scene', { n: state.scene + 1, total: h.scenes.length })}</span>${warning}</div>
      <div class="play-act">${t('act', { n: beat.n })} · ${esc(state.lang === 'en' ? beat.en : beat.title)}</div>
    </div>
    <section class="stage">
      <div class="stage-bg"></div>
      <div class="stage-witness">
        <div class="stage-portrait">${portrait('jensen')}</div>
        <span>${t('you')}</span>
      </div>
      <div class="stage-speaker">
        <div class="stage-portrait">${portrait(scene.speaker)}</div>
        <div class="stage-name"><b>${esc(s.name)}</b><span>${esc(s.role)}</span></div>
      </div>
      <div class="demo-stamp">${t('demoStamp')}</div>
    </section>
    ${branch ? branchHTML(scene, h) : `<section class="script">${renderBlocks(scene.question)}</section>${choiceCards(scene)}`}
    <div class="locked-input">
      <span class="lock">🔒</span>
      <div><b>${t('lockedTitle')}</b><span>${t('lockedDesc')}</span></div>
      <button class="key-button" data-key>${t('keyCta')}</button>
    </div>
  </main>`;
}

function ending() {
  const h = getHearing(state.hearing, state.lang);
  const e = h.ending.ending;
  return `${header()}${keyBanner()}<main class="ending">
    <div class="eyebrow">${t('demo')} · ${esc(e.outcome)}</div>
    <h1>${esc(e.headline)}</h1>
    <p class="ending-body">${esc(e.body)}</p>
    <div class="ending-box">
      <h2>${t('keyModalTitle')}</h2>
      <p>${t('endingLead')}</p>
      <p>${t('endingKey')}</p>
      ${state.warnings ? `<p class="muted">${t('endingWarnings', { n: state.warnings })}</p>` : ''}
      ${state.hearing === '1210' ? `<p class="muted">${t('closedFixed')}</p>` : ''}
      <div class="compare">
        <div></div><div>${t('demo')}</div><div>${t('fullVersion')}</div>
        <div>${t('free')}</div><div>${t('no')}</div><div>${t('yes')}</div>
        <div>${t('warning')}</div><div>${t('no')}</div><div>${t('yes')}</div>
        <div>${t('rounds')}</div><div>${t('no')}</div><div>${t('yes')}</div>
      </div>
      <div class="ending-actions">
        <button class="primary" data-key>${t('keyCta')}</button>
        <button class="ghost" data-replay>${t('replay')}</button>
        <button class="ghost" data-home>${t('home')}</button>
      </div>
    </div>
  </main>`;
}
function keyModal() {
  return `<div class="modal-backdrop" id="key-modal" hidden>
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="key-title">
      <button class="modal-close" data-close aria-label="${t('close')}">×</button>
      <div class="eyebrow">${t('key')}</div>
      <h2 id="key-title">${t('keyModalTitle')}</h2>
      <p class="modal-lead">${t('keyModalLead')}</p>
      <ul class="benefits">
        <li>${t('benefit1')}</li>
        <li>${t('benefit2')}</li>
        <li>${t('benefit3')}</li>
      </ul>
      <div class="steps">
        <b>${t('steps')}</b>
        <code>${t('step1')}</code>
        <code>${t('step2')}</code>
        <code>${t('step3')}</code>
      </div>
      <p class="muted">${t('keyNote')}</p>
      <div class="ending-actions">
        <a class="primary" href="${GITHUB}" target="_blank" rel="noopener">${t('fullVersion')} →</a>
        <button class="ghost" data-close>${t('close')}</button>
      </div>
    </div>
  </div>`;
}
function render() {
  document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
  document.title = state.lang === 'en' ? 'Turnaround Hearing · Static Demo' : '逆转听证会 · 静态试玩';
  const body = state.view === 'home' ? home() : state.view === 'ending' ? ending() : player();
  document.getElementById('app').innerHTML = body + keyModal();
  // GitHub Pages can be slow on the first paint; the portraits are the
  // identity of the demo, so do not leave them as lazy SVGs.
  document.querySelectorAll('.portrait-photo').forEach((img) => { img.loading = 'eager'; });
  const modal = document.getElementById('key-modal');
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeKey(); });
}
function openKey() {
  const modal = document.getElementById('key-modal');
  if (!modal) return;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modal.querySelector('[data-close]')?.focus();
}
function closeKey() {
  const modal = document.getElementById('key-modal');
  if (!modal) return;
  modal.hidden = true;
  document.body.classList.remove('modal-open');
}
function advance() {
  if (!state.branch) return;
  const h = getHearing(state.hearing, state.lang);
  if (state.scene >= h.scenes.length - 1) { state.view = 'ending'; render(); return; }
  state.scene += 1;
  state.branch = null;
  render();
}
function switchLang() {
  state.lang = state.lang === 'en' ? 'zh' : 'en';
  const url = new URL(location.href);
  url.searchParams.set('lang', state.lang);
  history.replaceState(null, '', url);
  render();
}
function startHearing(id) {
  state.hearing = id === '1210' ? '1210' : '1204';
  state.scene = 0;
  state.branch = null;
  state.warnings = 0;
  state.phase = 'question';
  state.view = 'play';
  render();
}
function goHome() { state.view = 'home'; state.branch = null; render(); }
function replay() { state.scene = 0; state.branch = null; state.warnings = 0; state.phase = 'question'; state.view = 'play'; render(); }
function bind() {
  document.addEventListener('click', (e) => {
    const keyBtn = e.target.closest('[data-key]');
    if (keyBtn) { openKey(); return; }
    const close = e.target.closest('[data-close]');
    if (close) { closeKey(); return; }
    const lang = e.target.closest('[data-lang]');
    if (lang) { switchLang(); return; }
    const hearing = e.target.closest('[data-hearing]');
    if (hearing) { startHearing(hearing.dataset.hearing); return; }
    const homeBtn = e.target.closest('[data-home]');
    if (homeBtn) { goHome(); return; }
    const replayBtn = e.target.closest('[data-replay]');
    if (replayBtn) { replay(); return; }
    const choice = e.target.closest('[data-choice]');
    if (choice) {
      const [kind, index] = String(choice.dataset.choice || '').split(':');
      choose(kind, Number(index));
      return;
    }
    const next = e.target.closest('[data-next]');
    if (next) { advance(); return; }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeKey(); });
}
async function loadVersion() {
  try {
    const r = await fetch('../package.json', { cache: 'no-store' });
    if (!r.ok) return;
    const p = await r.json();
    if (p.version) {
      state.version = p.version;
      document.querySelectorAll('[data-version]').forEach((n) => { n.textContent = `v${p.version}`; });
    }
  } catch {}
}
bind();
render();
loadVersion();
