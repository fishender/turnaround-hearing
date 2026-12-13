import { loadSettings, saveSettings } from './store.js';
import { CHARACTERS } from './data.js';

const DICT = {
  zh: {
    keyTitle: '先设置 Key，再开庭',
    keyLead: '记录重演不调用模型；自由发挥需要 DeepSeek。检测到本机 Key 可直接开始；也可以在这里覆盖成你自己的 Key。',
    keyTest: '测试连接',
    keyStart: '开始游戏',
    keyNote: 'Key 仅通过本机代理使用，不写日志、不发到前端。没有 Key 不能进入。',
    keyChecking: '正在检查本机配置…',
    keyReady: '本机 DSH Key 已就绪（DeepSeek · DSH Key）。可以直接开始，也可以填入你自己的 Key 覆盖。',
    keyLocal: '已保存浏览器本地 Key（{label}）。可以直接开始。',
    keyTyped: '已检测到输入。测试连接后开始。',
    keyMissing: '尚未检测到 DeepSeek Key。请输入 Key，测试连接后开始。',
    keyNoKey: '没有 Key，不能进入叙事模式。',
    keyStartServer: '开始游戏 · 用本机 Key',
    keyStartLocal: '开始游戏 · 用本地 Key',
    keyStartTyped: '开始游戏 · 用刚输入的 Key',
    keyTestFirst: '先输入 DeepSeek API Key。',
    keyTesting: '正在连接 DeepSeek…',
    keyTestOk: '连接成功 · {ms}ms · {model}',
    keyTestFail: '连接失败：{err}',
    keySavedToast: 'DeepSeek 已就绪。选择你的席位开始。',
    keyNoKeyGate: '没有 Key，不能进入叙事模式。',
    titleKicker: '<span>政治讽刺 · DeepSeek 实时叙事</span><span class="kicker-line"></span><span>两场听证会 · 任选一场</span>',
    titleDay: '两场听证会',
    titleLead: '2026 年 12 月 4 日，公开续会；12 月 10 日，闭门听证。<br />两场都从证人席开始。你可以任选一场，也可以两场都走一遍。<br /><strong>这不是一场审判。但每一句话，都会被写进记录。</strong>',
    hearingsLabel: '<span>选择听证会</span><small>CHOOSE THE HEARING</small>',
    hearingPublicTitle: '12月4日 · 公开续会',
    hearingPublicKicker: 'THE PUBLIC RECORD',
    hearingPublicDesc: '12 幕固定记录 + DeepSeek 自由发挥。架空续会，不是真实听证。',
    hearingClosedTitle: '12月10日 · 闭门听证',
    hearingClosedKicker: 'THE CLOSED DOOR',
    hearingClosedDesc: 'HPSCI 闭门会。无公开 transcript；12 幕公开记录重构，不开放即兴。',
    hearingNote: '12/10 闭门会没有公开逐字记录；该章节为公开声明与会后发言的戏剧化重构。',
    roleJensen: '以黄仁勋出庭',
    roleJensenDesc: '你坐在证人席。没有律师，只有一件皮夹克和满屋子的记录。',
    roleSenator: '以参议员质询',
    roleSenatorDesc: '你坐在质询席。选一位真实参议员，用几分钟问出破绽。',
    classic: '经典证词模式',
    dossier: '人物档案',
    config: '设置',
    metaBeats: '<b>2</b> 场听证',
    metaSenators: '<b>17</b> 位真实议员',
    metaJustices: '<b>5</b> 位辩护律师',
    disclaimer: '政治讽刺同人游戏。公开事实与真实姓名为底本，对话与偏离历史后的后果为虚构演绎。',
    sources: '资料来源 / 免责声明',
    recordReplay: '记录重演',
    autoplay: '▶ 自动播放',
    pause: '⏸ 暂停',
    rejoin: '↩ 回到记录线',
    warning: '⚠ 警告',
    history: '历史线',
    momentum: '局势',
    filesTool: '卷宗',
    recordTool: '记录',
    logTool: '日志',
    settingsTool: '设置',
    sceneLabel: '架空续会 · 现场记录',
    fullText: '全文',
    adviceTitle: '律师建议',
    demoMode: '无 Key 演示',
    demoAdviceHint: '点“发言”按记录回答 · 也可选左侧律师或心里话',
    demoInputLabel: '无 Key 演示 · 发言 = 按记录',
    demoInputPlaceholder: '灰色输入框：点“发言”按记录回答，或选左侧律师/心里话；带 Key 后才能自己写。',
    demoBannerTitle: '你正在玩无 Key 演示',
    demoBannerText: '只能选律师建议或预写心里话。带 Key 更好玩：自己写、AI 现场回你、12/4 拖到 24 轮。',
    demoKeyCta: '带 Key 能做什么',
    demoLawyer: '律师建议',
    demoInner: '你的心里话',
    demoInnerHint: '预写分支 · 粗口/嘲弄/挑衅',
    demoNext: '下一幕',
    demoWarningCount: '现场警告 {n}/5 · DEMO',
    demoBranch: 'Demo 分支',
    demoBranchKey: '这是一句 Demo 预写台词。带 Key 后，你可以自己写下一句，让议员按人设回你。',
    demoEndingNote: '无 Key 演示 · 没有服务端日志；带 Key 的完整版会生成 AI 回应和完整记录。',
    demoKeyTitle: '带 Key 的完整版',
    demoKeyLead: '同一个界面，只是输入框会打开。',
    demoKey1: '12/4 公开续会：自由输入，DeepSeek 现场回应，5 段警告，24 轮延长听证。',
    demoKey2: '你可以认真质证，也可以荒诞、搞笑、和议员对骂——只有真正辱骂/威胁才累计警告。',
    demoKey3: '12/10 闭门会：带 Key 也保持固定重构；真实闭门会没有公开 transcript，不能假装知道密室内容。',
    demoKeyNote: '演示不需要 Key；完整版需要 DeepSeek Key。',
    demoKeyClose: '关闭',
    demoDefault: '默认 · 按记录',
    demoDefaultClosed: '默认 · 按公开记录',
    demoInputLabelClosed: '无 Key 演示 · 发言 = 按公开记录',
    demoAdviceHintClosed: '点“发言”按公开记录回答 · 也可选左侧律师或心里话',
    demoSendHint: '点“发言”使用第一张“默认 · 按记录”律师卡',
    demoTitleCta: '🔑 带 Key 更好玩：自己写，AI 回你',
    adviceHint: '目标：拖到第 24 轮 · 默认卡按记录',
    adviceHintFree: '目标：撑到第 24 轮 · 5 次警告才清场 · 严肃或搞怪',
    adviceHintRejoined: '已归队 · 默认卡按记录继续',
    questioningMode: '质询模式 · AI 生成回应',
    adviceOver: '听证会已经休会。',
    adviceBusy: '书记员正在记录…<br />律师们在等你的下一句话。',
    adviceEmpty: '律师正在翻记录。',
    adviceHintClosed: '闭门会 · 按公开记录推进',
    adviceLockedNote: '12/10 为闭门会，没有公开 transcript。本段是固定公开记录重构，不开放即兴输入。',
    adviceClosed: '公开记录 · 重构',
    placeholderClosed: '闭门会为固定公开记录重构，不开放即兴输入。',
    counselReaction: '顾问席反应',
    adviceDefault: '按记录 · 默认',
    adviceFree: '自由发挥',
    adviceDefaultNote: '↳ 这是 12/4 记录里的下一句',
    shelfEmpty: '卷宗还没放上来。',
    shelfTitle: '文件架',
    allFiles: '全部卷宗 →',
    witness: '证人',
    inputLabel: '你的回应',
    placeholderCanonical: '留空点“发言”= 按记录默认回答；也可以直接写，听证会从这里开始跑偏…',
    placeholderFree: '听证会已经跑偏。留空点“发言”= 采用第一条建议；也可以继续写严肃或搞怪…',
    placeholderRejoined: '已回到记录线。留空点“发言”= 按记录继续；也可以再次自由发挥…',
    send: '发言',
    inputHint: '空着发送 = 默认建议 · Shift+Enter 换行',
    freeMode: '自由发挥 · 已偏离记录',
    rejoinedMode: '已归队',
    warningToast: '现场后果：警告 {n}/5 · 历史线 {f}%',
    contemptToast: '现场后果：警告 {n}/5 · 藐视程序启动 · 历史线 {f}%',
    reaction: '现场反应',
    endingLabel: 'THE AFTERMATH · 本局记录',
    endingNote: '这一局由你和辩护律师顾问席共同写成。历史线越高，越接近真实听证会；越低，越是自由推演。服务端已保存完整日志。',
    endingReplay: '再走一次',
    endingBack: '回到标题',
    endingDisclaimer: 'AI 生成叙事为虚构演绎，不构成法律或事实结论。',
    endingStats: { fidelity: '历史线', momentum: '最终局势', turns: '交锋轮次', files: '卷宗', warnings: '警告' },
    downloadMd: '下载 Markdown 日志',
    downloadJsonl: '下载 JSONL 审计日志',
    noLog: '没有找到日志链接。',
    loadingTitle: '书记员正在整理记录…',
    backTitle: '回到标题',
    loading: ['DeepSeek 正在阅读昨天的证词、今天的闭门记录，以及每位角色的立场。','书记员在找 138 次“我不记得”的那一页。','律师们正在翻同一份记录，但各自看到的东西不一样。','记录不会替任何人说话。它只会在被翻到的时候发出声音。'],
    beatTitles: { record: '记录之日', devices: '设备', clearance: '安全许可', singapore: '新加坡账本', smuggling: '走私', sixdays: '六天', oath: '宣誓', apology: '道歉', briefing: '通报与设备', rubin: 'Vera Rubin', anger: '两党怒火', door: '门后' },
    momentumLabels: { low: '不利', under: '承压', even: '胶着', up: '有利', high: '占上风' },
    language: '语言',
    languageHint: '切换后页面会刷新；默认路径和 AI 叙事都会使用该语言。',
    close: '关闭',
    historyTitle: '对话记录',
    historyAll: '查看完整记录 →'
  },
  en: {
    keyTitle: 'Set your key before the hearing',
    keyLead: 'The record replay does not call the model. Free play uses DeepSeek. A local key is ready; you can also override it here.',
    keyTest: 'Test connection',
    keyStart: 'Start game',
    keyNote: 'The key is used only by the local proxy. It is never logged or sent to the frontend. No key, no entry.',
    keyChecking: 'Checking local configuration…',
    keyReady: 'Local DSH key ready (DeepSeek · DSH Key). You can start, or enter your own key to override.',
    keyLocal: 'Saved local browser key ({label}). You can start.',
    keyTyped: 'Input detected. Test the connection, then start.',
    keyMissing: 'No DeepSeek key detected. Enter a key and test the connection.',
    keyNoKey: 'No key. The narrative mode cannot start.',
    keyStartServer: 'Start · Use local key',
    keyStartLocal: 'Start · Use browser key',
    keyStartTyped: 'Start · Use entered key',
    keyTestFirst: 'Enter a DeepSeek API key first.',
    keyTesting: 'Connecting to DeepSeek…',
    keyTestOk: 'Connected · {ms}ms · {model}',
    keyTestFail: 'Connection failed: {err}',
    keySavedToast: 'DeepSeek ready. Choose your seat.',
    keyNoKeyGate: 'No key. Narrative mode cannot start.',
    titleKicker: '<span>POLITICAL SATIRE · DEEPSEEK LIVE NARRATIVE</span><span class="kicker-line"></span><span>TWO HEARINGS · CHOOSE ONE</span>',
    titleDay: 'TWO HEARINGS',
    titleLead: 'December 4: a public continuation. December 10: a closed-door HPSCI hearing.<br />Two rooms, one witness. Choose one, or play both.<br /><strong>This is not a trial. But every word will go into the record.</strong>',
    hearingsLabel: '<span>CHOOSE THE HEARING</span><small>TWO ROOMS · ONE WITNESS</small>',
    hearingPublicTitle: 'December 4 · Public Continuation',
    hearingPublicKicker: 'THE PUBLIC RECORD',
    hearingPublicDesc: '12-scene replay plus a free DeepSeek branch. An alternate continuation, not a real hearing.',
    hearingClosedTitle: 'December 10 · The Closed Door',
    hearingClosedKicker: 'THE CLOSED DOOR',
    hearingClosedDesc: 'HPSCI closed session. No public transcript; a 12-scene public-record reconstruction. No free play.',
    hearingNote: 'There is no public transcript of the December 10 closed session. This chapter is a dramatic reconstruction from public statements and post-hearing remarks.',
    roleJensen: 'Testify as Jensen Huang',
    roleJensenDesc: 'You are at the witness table. No lawyer. Just a leather jacket and a room full of records.',
    roleSenator: 'Question as a senator',
    roleSenatorDesc: 'You are at the dais. Pick a real senator and spend a few minutes finding the crack.',
    classic: 'Classic testimony',
    dossier: 'Dossiers',
    config: 'Settings',
    metaBeats: '<b>2</b> hearings',
    metaSenators: '<b>17</b> real legislators',
    metaJustices: '<b>5</b> defense counsel',
    disclaimer: 'A political-satire fan game. Public facts and real names are the base; dialogue and consequences of deviation are fiction.',
    sources: 'Sources / disclaimer',
    recordReplay: 'Record replay',
    autoplay: '▶ Autoplay',
    pause: '⏸ Pause',
    rejoin: '↩ Rejoin record',
    warning: '⚠ Warning',
    history: 'Record',
    momentum: 'Momentum',
    filesTool: 'Files',
    recordTool: 'Record',
    logTool: 'Logs',
    settingsTool: 'Settings',
    sceneLabel: 'ALTERNATE SESSION · ON THE RECORD',
    fullText: 'Full',
    adviceTitle: 'Counsel advisories',
    demoMode: 'NO-KEY DEMO',
    demoAdviceHint: 'Tap “Speak” for the record answer · or choose counsel / inner voice on the left',
    demoInputLabel: 'NO-KEY DEMO · SPEAK = RECORD',
    demoInputPlaceholder: 'Grey input: tap “Speak” for the record answer, or choose counsel / inner voice; a key opens free input.',
    demoBannerTitle: 'You are playing the no-key demo',
    demoBannerText: 'Choose lawyer advice or a pre-written inner voice. With a key it gets better: write your own line, let the model answer, and push December 4 to round 24.',
    demoKeyCta: 'See what a key unlocks',
    demoLawyer: 'COUNSEL ADVICE',
    demoInner: 'YOUR INNER VOICE',
    demoInnerHint: 'Pre-written branch · profanity / mockery / contempt',
    demoNext: 'Next scene',
    demoWarningCount: 'WARNING {n}/5 · DEMO',
    demoBranch: 'DEMO BRANCH',
    demoBranchKey: 'That was a pre-written demo line. With a key, you can write the next one and let the senator answer in character.',
    demoEndingNote: 'No-key demo · no server log. The full version generates live AI responses and a full record.',
    demoKeyTitle: 'The full version with a key',
    demoKeyLead: 'The same interface — the input simply opens.',
    demoKey1: 'December 4: free input, live DeepSeek responses, five warnings, and a 24-round extended hearing.',
    demoKey2: 'Play it straight, absurd, or combative. Only genuine abuse, threats or contempt accumulate warnings.',
    demoKey3: 'December 10 stays a fixed reconstruction even with a key. The real closed hearing had no public transcript.',
    demoKeyNote: 'The demo needs no key; the full version needs a DeepSeek key.',
    demoKeyClose: 'Close',
    demoDefault: 'DEFAULT · ON THE RECORD',
    demoDefaultClosed: 'DEFAULT · ON THE PUBLIC RECORD',
    demoInputLabelClosed: 'NO-KEY DEMO · SPEAK = PUBLIC RECORD',
    demoAdviceHintClosed: 'Tap “Speak” for the public-record answer · or choose counsel / inner voice on the left',
    demoSendHint: 'Tap “Speak” to use the first lawyer card, “Default · On the record”',
    demoTitleCta: '🔑 WITH A KEY: WRITE YOUR OWN LINE',
    adviceHint: 'Goal: go to round 24 · default card = the record',
    adviceHintFree: 'Goal: reach round 24 · five warnings before removal',
    adviceHintRejoined: 'Rejoined · default card continues the record',
    questioningMode: 'Questioning · AI response',
    adviceOver: 'The hearing is adjourned.',
    adviceBusy: 'The clerk is writing…<br />Counsel awaits your next line.',
    adviceEmpty: 'Counsel is reading the record.',
    adviceHintClosed: 'CLOSED SESSION · public record only',
    adviceLockedNote: 'The December 10 session has no public transcript. This is a fixed public-record reconstruction; free input is disabled.',
    adviceClosed: 'PUBLIC RECORD · RECONSTRUCTION',
    placeholderClosed: 'Closed session — fixed public-record reconstruction. Free input is disabled.',
    counselReaction: 'COUNSEL REACTS',
    adviceDefault: 'On the record · Default',
    adviceFree: 'Free play',
    adviceDefaultNote: '↳ The next line from the 12/4 record',
    shelfEmpty: 'No files on the table yet.',
    shelfTitle: 'Files',
    allFiles: 'All files →',
    witness: 'WITNESS',
    inputLabel: 'Your response',
    placeholderCanonical: 'Leave empty and press “Speak” for the default record line — or write freely and leave the record…',
    placeholderFree: 'The record is off. Leave empty and press “Speak” to take the first advisory — or keep writing, straight or absurd…',
    placeholderRejoined: 'Back on the record. Leave empty and press “Speak” to continue — or write freely again…',
    send: 'Speak',
    inputHint: 'Empty = default suggestion · Shift+Enter for a new line',
    freeMode: 'Free play · off the record',
    rejoinedMode: 'Rejoined',
    warningToast: 'Consequence: warning {n}/5 · record {f}%',
    contemptToast: 'Consequence: warning {n}/5 · contempt proceedings · record {f}%',
    reaction: 'LIVE REACTION',
    endingLabel: 'THE AFTERMATH · THIS RUN',
    endingNote: 'This run was written by you and the advisory bench. Higher record fidelity means closer to the real hearing; lower means freer play. The full log is saved server-side.',
    endingReplay: 'Run it again',
    endingBack: 'Back to title',
    endingDisclaimer: 'AI-generated narrative is fiction and not a legal or factual finding.',
    endingStats: { fidelity: 'Record', momentum: 'Momentum', turns: 'Exchanges', files: 'Files', warnings: 'Warnings' },
    downloadMd: 'Download Markdown log',
    downloadJsonl: 'Download JSONL audit log',
    noLog: 'No log links found.',
    loadingTitle: 'The clerk is assembling the record…',
    backTitle: 'Back to title',
    loading: ['DeepSeek is reading yesterday’s testimony, today’s transcript, and every character’s position.','The clerk is looking for the page with 138 “I don’t recall”s.','Counsel is reading the same record and seeing different things.','The record speaks only when someone turns to it.'],
    beatTitles: { record: 'The Record', devices: 'The Devices', clearance: 'The Clearance', singapore: 'The Singapore Ledger', smuggling: 'Smuggling', sixdays: 'Six Days', oath: 'The Oath', apology: 'The Apology', briefing: 'Briefings & Devices', rubin: 'Vera Rubin', anger: 'Bipartisan Anger', door: 'After the Door' },
    momentumLabels: { low: 'Adverse', under: 'Under pressure', even: 'Contested', up: 'Advantage', high: 'Upper hand' },
    language: 'Language',
    languageHint: 'The page reloads on switch. The default path and AI narrative both use this language.',
    close: 'Close',
    historyTitle: 'Transcript',
    historyAll: 'Open full record →'
  }
};

const LANG_KEY = 'turnaround.lang.v1';

export function getLang() {
  const url = new URLSearchParams(location.search).get('lang');
  if (url === 'en' || url === 'zh') return url;
  const saved = loadSettings().lang;
  return saved === 'en' ? 'en' : 'zh';
}

export function setLang(lang) {
  const next = lang === 'en' ? 'en' : 'zh';
  saveSettings({ lang: next });
  try { localStorage.setItem(LANG_KEY, next); } catch {}
  const url = new URL(location.href);
  url.searchParams.set('lang', next);
  location.href = url.toString();
}

export function t(key, vars = {}) {
  const lang = getLang();
  const value = DICT[lang]?.[key] ?? DICT.zh[key] ?? key;
  if (typeof value !== 'string') return value;
  return value.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}

export function beatTitle(beat) {
  return t('beatTitles')[beat?.id] || beat?.title || '';
}

export function roleLabel(id) {
  const c = CHARACTERS?.[id];
  if (!c) return '';
  if (getLang() === 'zh') return c.role || '';
  const en = {
    jensen: 'NVIDIA founder, president and CEO / Witness',
    scott: 'Chair, Senate Banking Committee (R-SC)',
    warren: 'Ranking Member, Senate Banking Committee (D-MA)'
  };
  if (en[id]) return en[id];
  if (c.roleEn) return c.roleEn;
  if (c.party === 'J') return getLang() === 'en' ? 'Defense counsel' : '辩护律师';
  return `Member, Senate Banking Committee (${c.party})`;
}

export function momentumLabelI18n(m) {
  const n = Number(m) || 0;
  const L = t('momentumLabels');
  if (n <= -2) return L.low;
  if (n <= -1) return L.under;
  if (n >= 2) return L.high;
  if (n >= 1) return L.up;
  return L.even;
}

export function applyI18n() {
  const lang = getLang();
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  document.title = lang === 'en'
    ? 'Turnaround Hearing · Two Hearings · THE RECORD'
    : '逆转听证会 · 两场听证 · THE RECORD';
  const setText = (sel, key) => {
    const n = document.querySelector(sel);
    if (n) n.textContent = t(key);
  };
  const setHTML = (sel, key) => {
    const n = document.querySelector(sel);
    if (n) n.innerHTML = t(key);
  };
  setText('#key-gate-title', 'keyTitle');
  setText('#key-gate .key-card > p:not(.key-note)', 'keyLead');
  setText('#key-gate-test', 'keyTest');
  setText('#key-gate-start', 'keyStart');
  setText('#key-gate .key-note', 'keyNote');
  document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('is-active', b.dataset.lang === lang));
  setHTML('.title-kicker', 'titleKicker');
  setHTML('.title-meta span:nth-child(1)', 'metaBeats');
  setHTML('.title-meta span:nth-child(2)', 'metaSenators');
  setHTML('.title-meta span:nth-child(3)', 'metaJustices');
  setHTML('.title-lead', 'titleLead');
  setHTML('.hearings-label', 'hearingsLabel');
  setText('#start-1204 b', 'hearingPublicTitle');
  setText('#start-1204 small', 'hearingPublicKicker');
  setText('#start-1204 em', 'hearingPublicDesc');
  setText('#start-1210 b', 'hearingClosedTitle');
  setText('#start-1210 small', 'hearingClosedKicker');
  setText('#start-1210 em', 'hearingClosedDesc');
  setText('#hearing-note', 'hearingNote');
  const classic = document.querySelector('.title-actions a[href="classic.html"] span:first-child');
  if (classic) classic.textContent = t('classic');
  const dossier = document.querySelector('.title-actions [data-story="dossier"] span:first-child');
  if (dossier) dossier.textContent = t('dossier');
  const config = document.querySelector('.title-actions [data-story="settings"] span:first-child');
  if (config) config.textContent = t('config');
  const disc = document.querySelector('.title-disclaimer');
  if (disc) disc.innerHTML = `${t('disclaimer')}<button class="link-btn" type="button" data-story="sources">${t('sources')}</button>`;
  setText('#story-autoplay', 'autoplay');
  setText('#story-rejoin', 'rejoin');
  setText('#story-warnings b', 'warning');
  setText('.hh-stat span:nth-child(1)', 'history');
  setText('#story-momentum-stat span', 'momentum');
  const tools = [['files','filesTool'],['record','recordTool'],['log','logTool'],['settings','settingsTool']];
  for (const [kind,key] of tools) {
    const n = document.querySelector(`.hh-tool[data-story="${kind}"]`);
    if (n) n.textContent = t(key);
  }
  setText('.scene-label', 'sceneLabel');
  setText('#scene-strip button', 'fullText');
  setText('.advice-head b', 'adviceTitle');
  setText('#history-title', 'historyTitle');
  setText('#history-all', 'historyAll');
  setText('.shelf-head b', 'shelfTitle');
  setText('.shelf-all', 'allFiles');
  const plate = document.querySelector('.witness-plate b');
  if (plate) plate.textContent = lang === 'en' ? 'JENSEN HUANG' : '黄仁勋 / JENSEN HUANG';
  setText('#story-loading-title', 'loadingTitle');
  setText('#story-loading-cancel', 'backTitle');
  setText('#story-input-label', 'inputLabel');
  setText('#story-send', 'send');
  setText('.input-label small', 'inputHint');
  setText('.ending-side-label', 'endingLabel');
  setText('.ending-note', 'endingNote');
  setText('#ending-replay', 'endingReplay');
  const back = document.querySelector('#screen-ending [data-back-title]');
  if (back) back.textContent = t('endingBack');
  const ed = document.querySelector('.ending-disclaimer');
  if (ed) ed.textContent = t('endingDisclaimer');
  const classicEnd = document.querySelector('.ending-side a[href="classic.html"]');
  if (classicEnd) classicEnd.textContent = t('classic');
  const dossierEnd = document.querySelector('.ending-side [data-story="dossier"]');
  if (dossierEnd) dossierEnd.textContent = t('dossier');
}

export function languageSelectHTML(current) {
  return `<div class="field"><label>${t('language')} <small>LANGUAGE</small></label>
    <select id="story-lang">
      <option value="zh" ${current === 'zh' ? 'selected' : ''}>中文</option>
      <option value="en" ${current === 'en' ? 'selected' : ''}>English</option>
    </select>
    <div class="hint">${t('languageHint')}</div>
  </div>`;
}

const FILE_FOLDERS_EN = {
  '书记员卷宗': "Clerk's file",
  '公司文件': 'Company files',
  '白宫与董事会': 'White House & board',
  '新闻剪报': 'Press clippings'
};

const FILE_LABELS_EN = {
  F_CLOSED: 'nearly 12-hour closed transcript · excerpt',
  F_DEVICES: 'House closed-door record · devices',
  F_MAST: "Chairman Mast's subpoena threat",
  F_SECFORM: 'Security clearance questionnaire · foreign contacts',
  F_CLEARANCE: '“I’m not sure, sir.”',
  F_INTEL: 'Intelligence timeline · who knew when',
  F_OPENING: 'Written opening statement · “never shared sensitive information”',
  F_SINGAPORE: 'Singapore ledger · 22% of revenue',
  F_CUTOFF: 'Megaspeed cutoff & blacklist',
  F_Q3: 'The $104B quarter',
  F_SMUGGLE: '“Regretfully, yes.”',
  F_RESIGN: 'Resignation, then “honored to return”',
  F_BOARD: 'The board’s six-day reversal',
  F_TRUMP: 'Truth Social · bring Jensen back',
  F_H200: 'H200 cut: a year earlier',
  F_NVIDIA: 'Board: no evidence of compromised secrets'
};

export function fileFolderName(folder) {
  if (getLang() === 'zh') return folder;
  return FILE_FOLDERS_EN[folder] || folder;
}

export function fileLabel(f) {
  if (!f) return '';
  if (getLang() === 'zh') return f.label;
  return FILE_LABELS_EN[f.id] || f.label;
}
