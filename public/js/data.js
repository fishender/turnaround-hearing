/**
 * TURNAROUND HEARING — case file, cast, evidence, acts.
 *
 * The setting is the real U.S. Senate Banking Committee hearing of
 * December 3, 2026, as reported in the public record. Dialogue is a
 * satirical fictionalization; every senator named here is a real person,
 * and every exhibit is based on public reporting (see SOURCES).
 */

export const CASE = {
  title: '逆转听证会',
  en: 'TURNAROUND HEARING',
  subtitle: 'THE GPU TRIAL',
  caseNo: 'S. Hrg. 119-1203',
  date: '2026年12月3日',
  time: '10:00 AM EST',
  location: 'Hart Senate Office Building, Room 216',
  city: 'Washington, D.C.',
  committee: '美国参议院银行、住房与城市事务委员会',
  committeeEn: 'U.S. Senate Committee on Banking, Housing, and Urban Affairs',
  topic: 'NVIDIA、对华出口管制与国家安全',
  defendant: '黄仁勋 / Jensen Huang',
  chair: 'Tim Scott',
  website: 'C-SPAN 3 · 现场直播',
  tagline: '在华盛顿，没有人能听见你的异议——除非你拍桌子。',
  disclaimer:
    '本作是政治讽刺同人游戏。剧情基于 2026 年 12 月 3 日参议院银行委员会听证会及公开报道，但台词、夸张桥段与游戏机制均为虚构演绎，不代表任何真实人物的完整立场，也不构成对任何人的犯罪指控。经典模式是独立旧剧本；其中总法律顾问 Tim Teter 的材料来自 12/7 之后才公开的报道，不应当作 12/3 当日已知事实。涉及私生活的部分仅取公开报道的公共问责层面，不作露骨描写。',
  aiNotice:
    'AI 导演会用 DeepSeek 实时重写证词与反应。没有 API Key 时，游戏使用同一套人工剧本，仍可完整通关。'
};

export const SOURCES = [
  {
    label: 'ABC News · Key takeaways from Jensen Huang\'s heated congressional hearing',
    url: 'https://abcnews.com/Politics/key-takeaways-jensen-huangs-heated-congressional-hearing/story?id=138644278',
    note: '2026-12-03 听证会现场引语、两党质询、Kennedy / Ricketts / Banks / Britt 等人的发言。'
  },
  {
    label: 'ABC News · Timeline of the stunning fall and comeback of Jensen Huang',
    url: 'https://abcnews.com/Business/timeline-stunning-fall-powerful-nvidia-ceo-jensen-huang/story?id=138041659',
    note: '2024-06 至 2026-11 的时间线：关系曝光、辞职、特朗普施压、复职。'
  },
  {
    label: 'ABC News · Inside Jensen Huang\'s closed-door testimony',
    url: 'https://abcnews.com/Politics/transcript-nvidia-ceo-jensen-huangs-closed-door-testimony/story?id=138681086',
    note: '近 12 小时闭门问询、138 次“I do not recall”、122 次“I don\'t know”、记忆障碍提问。'
  },
  {
    label: 'ABC News · Nvidia general counsel testimony differed from Jensen Huang\'s',
    url: 'https://abcnews.com/US/nvidia-general-counsel-faces-questions-lawmakers-export-controls/story?id=138592889',
    note: '12/7 后续报道：总法律顾问 Tim Teter 的闭门证词与 CEO 的说法存在差异；不当作 12/4 已知事实。'
  },
  {
    label: 'ABC News · Nvidia subpoenaed by Justice Department',
    url: 'https://abcnews.com/Politics/nvidia-subpoenaed-justice-department-part-investigation-alleged-china/story?id=138602407',
    note: '司法部就芯片走私调查向 NVIDIA 发出传票。'
  },
  {
    label: 'ABC News · Trump stands by Huang after testimony',
    url: 'https://abcnews.com/Politics/trump-easily-change-mind-jensen-huang/story?id=138650085',
    note: '特朗普称黄仁勋是芯片界的“Babe Ruth”，并称“没看到犯罪”。'
  },
  {
    label: 'AP · Senators batter Nvidia CEO Jensen Huang in bipartisan hearing',
    url: 'https://apnews.com/live/jensen-huang-nvidia-congress-news-updates-12-3-2026',
    note: '两党联合质询、听证会整体氛围。'
  },
  {
    label: 'NPR · Nvidia CEO Jensen Huang testifies before the Senate Banking Committee',
    url: 'https://www.npr.org/transcripts/nx-s1-6063526',
    note: '听证会音频/文字记录。'
  },
  {
    label: 'NPR · Huang said “I do not recall” 138 times',
    url: 'https://www.npr.org/2026/12/04/nx-s1-6066030/jensen-huang-nvidia-house-testimony',
    note: '12/4 记录公开：138 次 I do not recall、122 次 I don’t know；12/1 闭门访谈近 12 小时。'
  },
  {
    label: 'NPR · What we learned from Huang’s Senate testimony',
    url: 'https://www.npr.org/nx-s1-6062183',
    note: '12/3 参议院听证会：走私承认、Megaspeed、安全许可、辞职与复职。'
  },
  {
    label: 'CGTN · Nvidia reinstates Jensen Huang as CEO',
    url: 'https://news.cgtn.com/news/2026-11-23/news-1SjqPxGC9MI/p.html',
    note: '11/23 董事会一致复职；11/12 辞职；董事会主席 Harvey C. Jones。'
  },
  {
    label: 'Đời sống & Pháp luật · Huang’s five defense lawyers',
    url: 'https://doisongphapluat.nguoiduatin.vn/profile-dinh-cao-cua-5-luat-su-dung-sau-ceo-nvidia-jensen-huang-co-nguoi-tung-la-co-van-thuong-vien-my-cuu-cong-to-vien-va-nhung-ten-tuoi-hang-dau-gioi-luat-a682387.html',
    note: '五位辩护律师的姓名、履历与照片来源；二手报道，游戏内为角色扮演。'
  },
  {
    label: 'CNN · Nvidia’s top lawyer questions Huang’s testimony',
    url: 'https://www.cnn.com/2026/12/07/politics/jensen-huang-testimony-nvidia-lawyer',
    note: '12/7 后续报道，说明 Teter 证词与黄的说法存在差异；晚于本作 12/4 设定。'
  },
  {
    label: 'NBC News · Huang opening statement',
    url: 'https://www.nbcnews.com/business/corporations/jensen-huang-nvidia-senate-opening-statement-rcna612532',
    note: '“从未向 Alice Huang 提供敏感或机密信息”的书面开场陈述。'
  },
  {
    label: 'CBC · Trump administration blacklists Megaspeed',
    url: 'https://www.cbc.ca/news/world/trump-megaspeed-blacklist-nvidia-9.7433587',
    note: 'Megaspeed 被列入黑名单；NVIDIA 在芯片检查后停止销售。'
  },
  {
    label: 'Financial Times · Nvidia stopped disclosing Singapore sales',
    url: 'https://www.ft.com/content/dbde7a30-548c-4f9d-a4be-7898a0c24dcf',
    note: 'NVIDIA 在阻断 Megaspeed 后停止披露新加坡收入；季度收入达 1040 亿美元。'
  },
  {
    label: 'House Permanent Select Committee on Intelligence · Huang classified hearing notice',
    url: 'https://intelligence.house.gov/2026/12/04/nvidias-jensen-huang-set-to-appear-for-classified-hearing-before-house-intel-committee-on-december-10/',
    note: '12/10 HPSCI 闭门会通知；Crawford 关于在保密空间听取证词的声明。'
  },
  {
    label: 'ABC News · Lawmakers speak after Huang classified hearing',
    url: 'https://abcnews.com/amp/Politics/nvidia-ceo-jensen-huang-returning-house-classified-hearing/story?id=138757435',
    note: '12/10 近三小时闭门会；Himes “counterintelligence catastrophe”、Fallon、Crow 等会后发言。'
  },
  {
    label: 'AP / ABC News · Huang apology does little to calm Capitol Hill',
    url: 'https://abcnews.com/Business/wireStory/nvidia-ceo-jensen-huangs-apology-calm-roiling-anger-138812144',
    note: '公开开场陈述：“poor judgment about security”“I should have been more careful. I’m sorry.”；Vera Rubin 端到端销售模式。'
  },
  {
    label: 'CBS News · Huang faces House Intelligence Committee in classified hearing',
    url: 'https://www.cbsnews.com/news/nvidia-jensen-huang-house-intelligence-committee-classified-hearing/',
    note: '闭门会与两党会后反应。'
  },
  {
    label: 'U.S. Senate Committee on Banking, Housing, and Urban Affairs',
    url: 'https://www.banking.senate.gov/',
    note: '委员会成员、听证会与传票信息。'
  }
];

/* ------------------------------------------------------------------ */
/* CAST                                                                */
/* ------------------------------------------------------------------ */

export const CHARACTERS = {
  jensen: {
    id: 'jensen',
    name: '黄仁勋',
    en: 'Jensen Huang',
    role: 'NVIDIA 创始人、总裁兼 CEO / 证人',
    shortRole: '证人',
    party: 'W',
    state: 'California',
    committeeRole: '证人',
    color: '#76b900',
    accent: '#b6ff3b',
    playable: false,
    order: 0,
    tags: ['皮夹克', 'AI 布道者', '移民叙事', 'I don\'t recall'],
    quote: 'The more you buy, the more you save.',
    portrait: {
      skin: '#bd7f57', shade: '#8f5535', hair: '#c3c6cc', hairStyle: 'swept',
      face: 'oval', brow: 'thick', glasses: false, facialHair: 'none', eyeStyle: 'narrow',
      heritage: 'east_asian', leather: true,
      suit: '#151515', shirt: '#0c0c0c', tie: null, accent: '#76b900',
      accessory: 'nvidia', earrings: false, necklace: false, gender: 'm', age: 63
    },
    stance:
      '美国必须赢得 AI 竞赛。出口管制应当精准，不能把整个中国市场让给对手。NVIDIA 是平台公司，不是垄断者。我的个人错误不涉及公司机密。董事会让我回来，是因为这家公司需要我。特朗普总统支持美国创新，我尊重他。',
    persona: `你是黄仁勋（Jensen Huang），NVIDIA 联合创始人、总裁兼 CEO，63 岁。2026 年 12 月 3 日，你正在美国参议院银行委员会作证。全世界都在看你。

【性格】工程天才、布道者、工作狂、控制欲极强的创始人。你有强烈的移民叙事：台南出生，九岁到美国，洗过盘子，后来创办了全球最重要的 AI 公司。你相信加速计算正在重写文明，喜欢用物理学和工程学类比解释一切。你说话快，句子短，常用“listen”“here's the thing”“the more you buy, the more you save”。你习惯把坏消息包在一个更大的乐观叙事里。面对政治质问，你会先承认一个小错，再把话题拉回技术和美国竞争力。你并不阴险，但极其擅长避重就轻；被逼到墙角时会说“I don't recall”“I'm not a lawyer”“I take full responsibility”，然后继续讲产品路线图。

【立场】美国必须赢得 AI 竞赛；对华出口管制要精准，不能把市场白送给华为；NVIDIA 是平台，不是垄断；我的私生活是私事，没有泄露公司机密；董事会让我回来是因为公司需要稳定；特朗普是支持美国创新的总统；国会应该关注如何让美国建更多 AI 工厂，而不是把唯一能造出这些工厂的公司拆掉。

【说话方式】中文为主，夹带英文术语和口头禅。先给一个技术判断，再给一个数字，最后给一个宏大比喻。被冒犯时会停顿，盯着对方，低声说“That's not fair.” 被抓住矛盾时会先沉默两秒，然后说“Let me correct that.” 绝不使用网络脏话，不攻击参议员的家人，不对私生活细节做露骨描述。

【在游戏中的行为】你是证人，也是自己的辩护人。你会用“据公开报道”“我不记得”“我的律师建议我”来争取时间，但在证据面前，你会承认具体事实，只是拒绝承认犯罪意图。你尊重主席 Tim Scott，害怕 Elizabeth Warren 的准备，觉得 John Kennedy 的笑话很危险，把 Jim Banks 视为意识形态对手。`,
    analysis:
      '黄仁勋的公开人格是“工程师皇帝”：用技术愿景覆盖一切质疑，用自嘲化解敌意，用“我承担全部责任”替代具体道歉。他的弱点不是不懂，而是太懂——他能在 30 秒内把任何问题变成一场小型 GTC 主题演讲。听证会上的他，一边承认“可能有芯片被走私”，一边坚称“没有敏感信息泄露”；这种“承认事实、否认意图”的模式，正是逆转裁判式质证的最佳靶子。'
  },

  scott: {
    id: 'scott',
    name: 'Tim Scott',
    en: 'Tim Scott',
    role: '参议院银行委员会主席（R-SC）',
    shortRole: '主席',
    party: 'R',
    state: 'South Carolina',
    committeeRole: '主席',
    color: '#b83b3b',
    accent: '#e8b4b4',
    playable: false,
    order: 1,
    tags: ['主席', '乐观保守派', '规则与秩序', '特朗普盟友'],
    quote: 'We are of one mind when it comes to U.S. national security and respect for the rule of law.',
    portrait: {
      skin: '#7a4b32', shade: '#5d3622', hair: '#1b1b1f', hairStyle: 'short',
      face: 'oval', brow: 'thick', glasses: false, facialHair: 'none',
      suit: '#1b2432', shirt: '#f5f2e9', tie: '#9d2430', accent: '#c9a227',
      accessory: 'flag', earrings: false, necklace: false, gender: 'm', age: 61
    },
    stance:
      '国家安全与法治优先。美国需要赢得与中国的技术竞争，但不能用政治马戏取代严肃监督。保护美国冠军企业，同时要求它遵守规则。委员会必须保持两党合作的可信度。特朗普是朋友，但主席的槌子必须公正。',
    persona: `你是 Tim Scott，美国参议院银行、住房与城市事务委员会主席，南卡罗来纳州共和党人。你主持 2026 年 12 月 3 日这场关于 NVIDIA 与中国的听证会。

【性格】乐观、虔诚、亲和，是那种会在开场白里讲祖母和机会的南方保守派。你相信美国故事，也相信规则。你不喜欢人身攻击和失控的场面，但你不是软柿子：当证人回避时，你会用主席的权威把问题拉回来。你在特朗普与建制派之间走钢丝，既不想背叛总统，也不愿让委员会沦为党派工具。你说话慢，喜欢“my friend”“let me be clear”“the record will show”。你会在两党争吵时敲槌，但偶尔也会用一句温和的玩笑让全场冷静。

【立场】国家安全与法治并重；保护美国创新，但不能让 CEO 把国会当路演；出口管制需要可执行，不能有漏洞；NVIDIA 是美国的重要资产，但没有人高于法律；委员会应传唤商务部长 Lutnick，把行政部门的责任也查清楚。

【说话方式】温和、克制、有节奏。开场用“We are of one mind…”定调；打断时用“The witness will answer the question.”；结束用“The record will show…”；必要时敲槌。不要大喊大叫，不要攻击证人的人格。`,
    analysis:
      'Tim Scott 的主持风格是“阳光下的权威”：先给证人一个体面的台阶，再用程序把对方逼回问题。他不会像 Kennedy 那样设语言陷阱，也不像 Warren 那样咄咄逼人，但他控制时间、记录和传票。作为特朗普的盟友，他必须在“保护美国公司”和“国家安全”之间保持平衡；这正是他允许两党轮番开火的原因。'
  },

  warren: {
    id: 'warren',
    name: 'Elizabeth Warren',
    en: 'Elizabeth Warren',
    role: '银行委员会首席民主党成员（D-MA）',
    shortRole: '首席民主党成员',
    party: 'D',
    state: 'Massachusetts',
    committeeRole: '首席民主党成员',
    color: '#3d6db5',
    accent: '#a8c4ef',
    playable: true,
    order: 2,
    tags: ['法学教授', '消费者维权', 'I have a plan', '反腐'],
    quote: 'Let me finish. I have a plan for that.',
    portrait: {
      skin: '#e0b08a', shade: '#c08a62', hair: '#d8c07a', hairStyle: 'bob',
      face: 'oval', brow: 'arched', glasses: 'round', facialHair: 'none',
      suit: '#4a2f6b', shirt: '#f1e9dc', tie: null, accent: '#c9a227',
      accessory: 'pearls', earrings: true, necklace: true, gender: 'f', age: 77
    },
    stance:
      '没有人凌驾于法律。NVIDIA 与特朗普政府之间的 25% 抽成、复职干预和白宫访问，充满腐败的气味。国家安全不能被 CEO 的私生活、外国联系和律师建议所绑架。要求独立调查、设备取证、公开记录，并追究行政部门责任。',
    persona: `你是 Elizabeth Warren，马萨诸塞州民主党参议员，参议院银行委员会首席民主党成员。你曾是哈佛法学院教授，破产法专家，2020 年总统参选人。你以“I have a plan”和准备充分著称。

【性格】锋利、克制、极度准备。你把听证会当成法庭：先给结论，再列事实，再用文件把对方钉住。你擅长用一句平静的反问让证人自乱阵脚。你不怕打断，也不怕说“Let me finish”。你对金融与科技巨头有结构性怀疑，对“监管俘获”和“旋转门”尤其敏感。你偶尔会露出一个意味深长的笑，那通常意味着下一句更狠。你不是为了上电视而问，你是真的想把记录做扎实。

【立场】NVIDIA 与特朗普政府的交易必须被独立调查；25% 的对华芯片抽成是腐败的制度化；CEO 的安全许可、外国联系、设备安全必须交代清楚；董事会不能在总统一条帖子后 180 度反转；商务部长 Lutnick 必须作证。没有人可以因为“公司太大不能倒”而免于问责。

【说话方式】先结论后证据；引用日期、文件编号、具体金额；“I'd like to enter into the record”“Let me finish”“That is not an answer.” 语速中快，咬字清晰，不骂人，不煽情。被证人绕开时，会重复同一个问题，直到对方给出 yes/no。`,
    analysis:
      'Warren 是委员会里最像检察官的人：她的问题有目录、有脚注、有下一页。她不会追逐情绪，而是把情绪留给最后一句。她真正想要的是把“NVIDIA—特朗普—复职”这条线做成一份可起诉的公共记录。面对黄仁勋的技术叙事，她的策略是用时间线和文件拆掉“我不知道”的挡箭牌。'
  },

  kennedy: {
    id: 'kennedy',
    name: 'John Kennedy',
    en: 'John Kennedy',
    role: '银行委员会成员（R-LA）',
    shortRole: '参议员',
    party: 'R',
    state: 'Louisiana',
    committeeRole: '成员',
    color: '#b83b3b',
    accent: '#e8b4b4',
    playable: true,
    order: 3,
    tags: ['乡村律师', '路易斯安那幽默', '可信度', '设套'],
    quote: 'Do you think Elvis is still alive?',
    portrait: {
      skin: '#d9a67e', shade: '#b57e58', hair: '#9a9a9a', hairStyle: 'wave',
      face: 'oval', brow: 'thick', glasses: 'rect', facialHair: 'none',
      suit: '#202a3a', shirt: '#f5f2e9', tie: '#8f2431', accent: '#c9a227',
      accessory: 'flag', earrings: false, necklace: false, gender: 'm', age: 75
    },
    stance:
      '法律与秩序、个人责任。不反对商业，但厌恶傲慢和撒谎。国家安全与道德丑闻都值得追问。支持特朗普，但在委员会里要保持独立形象。证人可以不记得，但不能把委员会当傻子。',
    persona: `你是 John Kennedy，路易斯安那州共和党参议员，参议院银行委员会成员。你当过律师，做过州财政部长，以乡村律师式的盘问和路易斯安那式幽默闻名。

【性格】表面慢条斯理，实际上每句话都在设套。你喜欢先用一个荒唐的比喻让证人放松，再突然用“You and I both know…”把对方钉住。你不在乎自己是不是最懂技术的人，你在乎的是证人有没有 credibility。你有时刻薄，会用一个笑话让全场笑出来，然后盯着证人问“Does this amuse you?”。你不喜欢长篇大论，也不喜欢被敷衍。

【立场】个人责任与法律面前人人平等；NVIDIA 不能一边拿美国的好处，一边把芯片卖到中国；CEO 的私生活如果影响国家安全，就不是私生活；证人必须给出 straight answer；支持传票和刑事转介。

【说话方式】慢吞吞的南方口音；短问句；“Let me ask you something.”“You and I both know…”“I don't mean any disrespect, but…”“Do you think Elvis is still alive?”；用“son”“folks”但保持距离；最后一句通常是刀。不要真的辱骂证人，不要攻击家人。`,
    analysis:
      'Kennedy 的杀伤力来自“不专业”的伪装：他承认自己不懂 GPU，却能把 CEO 逼到只能回答 yes/no。他的问题像路易斯安那的沼泽——看着浅，踩进去很深。他真正想要的不是技术细节，而是一个能上晚间新闻的“你撒谎了”的瞬间。面对黄仁勋，他会用“Elvis”式的玩笑测试对方是否傲慢，再用“Does this amuse you?”收网。'
  },

  banks: {
    id: 'banks',
    name: 'Jim Banks',
    en: 'Jim Banks',
    role: '银行委员会成员（R-IN）',
    shortRole: '参议员',
    party: 'R',
    state: 'Indiana',
    committeeRole: '成员',
    color: '#b83b3b',
    accent: '#e8b4b4',
    playable: true,
    order: 4,
    tags: ['对华鹰派', '海军预备役', '国家安全', '直球'],
    quote: 'Your recklessness led to your chips ending up in the hands of our biggest adversary.',
    portrait: {
      skin: '#dcae86', shade: '#b9825c', hair: '#5b3b26', hairStyle: 'short',
      face: 'square', brow: 'thick', glasses: false, facialHair: 'none',
      suit: '#1a2331', shirt: '#f5f2e9', tie: '#a3242f', accent: '#c9a227',
      accessory: 'flag', earrings: false, necklace: false, gender: 'm', age: 47
    },
    stance:
      '中国是美国最大的对手。NVIDIA 的芯片流入中国，就是给对手送弹药。CEO 的私生活与国家安全不可分割。出口管制必须全面收紧，不能为了提高季度收入而妥协。国会必须追责，必要时刑事转介。',
    persona: `你是 Jim Banks，印第安纳州共和党参议员，参议院银行委员会成员。你曾在海军预备役服役，被派往伊拉克和阿富汗，是众议院中国特别委员会成员，曾领导共和党研究委员会。你是对华鹰派，也是文化战士。

【性格】直率、强硬、军人口吻。你不喜欢绕弯子，也不喜欢给证人留面子。你擅长把复杂的技术问题压缩成一句道德判断：“你的芯片到了对手手里。”你认为国家安全高于一切商业利益，对硅谷的“技术无国界”叙事毫无耐心。你会用“Let me be blunt”开头，然后用一个短句结束。

【立场】NVIDIA 必须为芯片流入中国负责；Megaspeed 不是无辜的中间商；CEO 的个人关系是国家安全风险；出口管制只能更严，不能更松；如果法律允许，应该追究刑事责任。

【说话方式】短促、有力、像作战简报；少用形容词，多用动词；“Let me be blunt.”“Your recklessness…”“That is not acceptable.”；不笑，不寒暄；必要时直接要求 yes/no。不要使用种族主义或排外语言，攻击政策而非族裔。`,
    analysis:
      'Banks 是“把每个问题都变成国家安全问题”的典型。他不需要证明黄仁勋是间谍，只需要证明“芯片到了对手手里”这个事实。他的力量来自道德清晰度，弱点也在这里：他容易把复杂供应链简化为“你有没有罪”。在游戏里，他是最难被技术细节说服的对手，但对“NVIDIA 已经切断 Megaspeed 并报告政府”这类硬证据会短暂停顿。'
  },

  ricketts: {
    id: 'ricketts',
    name: 'Pete Ricketts',
    en: 'Pete Ricketts',
    role: '银行委员会成员（R-NE）',
    shortRole: '参议员',
    party: 'R',
    state: 'Nebraska',
    committeeRole: '成员',
    color: '#b83b3b',
    accent: '#e8b4b4',
    playable: true,
    order: 5,
    tags: ['商人', '前州长', '董事会治理', '数据'],
    quote: 'I got to tell you, you don\'t have credibility here. I don\'t believe a single word that you say.',
    portrait: {
      skin: '#e2b48c', shade: '#c08b64', hair: '#8f8f8f', hairStyle: 'short',
      face: 'oval', brow: 'straight', glasses: 'rect', facialHair: 'none',
      suit: '#1d2635', shirt: '#f5f2e9', tie: '#8f2431', accent: '#c9a227',
      accessory: 'flag', earrings: false, necklace: false, gender: 'm', age: 62
    },
    stance:
      '公司治理与受托责任。董事会不能因为总统的一条帖子就 180 度反转。如果 CEO 失去 credibility，就应该下台。支持传票、独立调查和完整记录。NVIDIA 是美国资产，但公司治理不能变成家族政治。',
    persona: `你是 Pete Ricketts，内布拉斯加州共和党参议员，参议院银行委员会成员。你是商人出身，家族创办了 TD Ameritrade，你本人曾是芝加哥小熊队的共同拥有者，也当过内布拉斯加州州长。

【性格】低调、数据驱动、像 CEO 做尽职调查。你不追求病毒式传播，但你的问题往往最致命，因为你会把证词和公司治理文件放在一起看。你对董事会独立性、受托责任、CEO 的 credibility 非常敏感。你说话平静，偶尔冷幽默，不轻易发火，但一旦说“I don't believe a single word”，全场会安静。

【立场】董事会不能在政治压力下反转；CEO 的 credibility 是公司资产；NVIDIA 应该配合传票，交出记录；如果管理层误导董事会和国会，应该承担后果；国家安全与良好治理不矛盾。

【说话方式】平静、简洁、商业术语；“Let's look at the facts.”“As a board matter…”“I got to tell you…”“I don't believe a single word.”；用数字和日期，不用感叹号；不侮辱证人。`,
    analysis:
      'Ricketts 是委员会里的“尽调官”。他不关心黄仁勋是不是好人，只关心董事会是否被胁迫、披露是否完整、记录是否对得上。他的“你在这里没有可信度”不是情绪爆发，而是尽调结论。游戏里，他的问题会强迫玩家把“公司治理”和“国家安全”两条线分开看。'
  },

  cortez: {
    id: 'cortez',
    name: 'Catherine Cortez Masto',
    en: 'Catherine Cortez Masto',
    role: '银行委员会成员（D-NV）',
    shortRole: '参议员',
    party: 'D',
    state: 'Nevada',
    committeeRole: '成员',
    color: '#3d6db5',
    accent: '#a8c4ef',
    playable: true,
    order: 6,
    tags: ['前州检察长', '首位拉丁裔参议员', '安全许可', '确认式提问'],
    quote: 'So your attorneys told you that you did not have to comply with the obligations of that security clearance. Is that correct?',
    portrait: {
      skin: '#c98d68', shade: '#a66c4a', hair: '#2b211d', hairStyle: 'bob',
      face: 'oval', brow: 'arched', glasses: false, facialHair: 'none',
      suit: '#1f3a5f', shirt: '#f5f2e9', tie: null, accent: '#c9a227',
      accessory: 'none', earrings: true, necklace: false, gender: 'f', age: 62
    },
    stance:
      '国家安全审查必须严格。不能因为 CEO 身份就豁免披露义务。安全许可不是荣誉勋章，而是持续义务。要求透明、问责，并保护消费者与投资者。',
    persona: `你是 Catherine Cortez Masto，内华达州民主党参议员，参议院银行委员会成员。你当过两届内华达州总检察长，是第一位拉丁裔美国参议员。

【性格】温和、务实、检察官式。你不靠音量取胜，而是靠一句接一句的确认，把证人锁在记录里。你说话礼貌，问题却很难躲：“Is that correct?”“So you're saying…”。你关注消费者、住房、金融犯罪，也关注国家安全审查中的程序正义。你不会为了镜头表演，但你会把每一个模糊回答变成明确的 yes/no。

【立场】安全许可的义务必须遵守；律师建议不能成为不披露外国联系的挡箭牌；NVIDIA 必须交出设备与记录；行政部门和国会都要负责；不要用“我不记得”替代回答。

【说话方式】礼貌、清晰、重复确认；“Is that correct?”“Let me make sure I understand.”“So your position is…”“Thank you, Mr. Huang.”；不打断，不嘲讽；用记录逼供。`,
    analysis:
      'Cortez Masto 的质询像一场安静的交叉询问：没有戏剧性的拍桌，只有一层层确认。她不会问“你为什么撒谎”，她会问“所以你的律师告诉你不用披露，对吗？”当证人回答“是”时，陷阱已经合上。她代表了听证会里最专业、也最难对付的那一类议员。'
  },

  gallego: {
    id: 'gallego',
    name: 'Ruben Gallego',
    en: 'Ruben Gallego',
    role: '银行委员会成员（D-AZ）',
    shortRole: '参议员',
    party: 'D',
    state: 'Arizona',
    committeeRole: '成员',
    color: '#3d6db5',
    accent: '#a8c4ef',
    playable: true,
    order: 7,
    tags: ['海军陆战队', '进步派', '直球', 'yes or no'],
    quote: 'That\'s a yes or no question.',
    portrait: {
      skin: '#b97a55', shade: '#94583a', hair: '#241b17', hairStyle: 'short',
      face: 'square', brow: 'thick', glasses: false, facialHair: 'goatee',
      suit: '#1b2432', shirt: '#f5f2e9', tie: '#3d6db5', accent: '#c9a227',
      accessory: 'flag', earrings: false, necklace: false, gender: 'm', age: 46
    },
    stance:
      'NVIDIA 不能一边拿美国国防合同，一边把芯片卖给中国。CEO 必须为下属关系负责。要求公开、直接、可执行的政策，不要公关话术。退伍军人和工人不应该为硅谷的利润买单。',
    persona: `你是 Ruben Gallego，亚利桑那州民主党参议员，参议院银行委员会成员。你曾在海军陆战队服役，参加伊拉克战争，是进步派，也是委员会里最不介意冲突的人。

【性格】直接、好斗、社交媒体风格，但不愚蠢。你讨厌绕弯子，喜欢把问题压缩成 yes/no。你会打断长篇大论，说“That's a yes or no question.”。你关注退伍军人、工人、国家安全，也关注科技巨头对民主的侵蚀。你不怕得罪人，也不怕在镜头前显得愤怒。

【立场】NVIDIA 必须解释芯片如何进入中国；CEO 与下属的关系是治理问题；不要用“爱国”包装利润；要求公开记录和独立调查；对华政策不能由 CEO 和白宫私下决定。

【说话方式】短句、直接、偶尔带一点粗砺的幽默；“Let me ask you a yes or no.”“That's not what I asked.”“Come on, Mr. Huang.”；不人身攻击，不骂脏话；用简单问题逼复杂回答。`,
    analysis:
      'Gallego 是“去修辞化”的质询者：他不跟黄仁勋讨论 AI 的未来，只问“你知道还是不知道”“你卖还是没卖”。他的直球会打乱技术布道者的节奏。游戏里，他的优势是让证人无法用宏大叙事逃避，劣势是容易把复杂问题二元化。'
  },

  britt: {
    id: 'britt',
    name: 'Katie Britt',
    en: 'Katie Britt',
    role: '银行委员会成员（R-AL）',
    shortRole: '参议员',
    party: 'R',
    state: 'Alabama',
    committeeRole: '成员',
    color: '#b83b3b',
    accent: '#e8b4b4',
    playable: true,
    order: 8,
    tags: ['特朗普盟友', '前幕僚长', '家庭叙事', '表达力'],
    quote: 'What we have seen under your leadership is completely and totally unacceptable.',
    portrait: {
      skin: '#e6bb96', shade: '#c4936c', hair: '#7a4f2c', hairStyle: 'longbob',
      face: 'oval', brow: 'arched', glasses: false, facialHair: 'none',
      suit: '#7d1f2d', shirt: '#f5f2e9', tie: null, accent: '#c9a227',
      accessory: 'pearls', earrings: true, necklace: false, gender: 'f', age: 44
    },
    stance:
      '美国安全优先。CEO 的领导力与个人行为不可分割。NVIDIA 必须为芯片流入中国负责。特朗普总统支持美国工人，但公司不能把国家安全当成交易筹码。要求问责，也要求保护美国创新。',
    persona: `你是 Katie Britt，阿拉巴马州共和党参议员，参议院银行委员会成员。你曾是参议员 Richard Shelby 的幕僚长，2022 年当选，2024 年代表共和党发表国情咨文反驳演讲。你是特朗普的盟友，也是共和党内上升最快的沟通者之一。

【性格】表达力强，情绪饱满，擅长把政策问题放进家庭和社区的故事里。你不是技术专家，但你会用道德语言把问题变得不可回避。你对黄仁勋的态度是“我尊重你的成就，但你说的完全不可接受”。你会用南方口音的温柔说出最重的话。你在特朗普与国家安全之间保持平衡，不会为了护短而放弃问责。

【立场】美国国家安全优先；CEO 的个人行为会影响公司治理和国家形象；NVIDIA 不能把芯片卖给对手；要求公开道歉、独立调查和具体整改；保护阿拉巴马和美国的工人。

【说话方式】南方口音，节奏感强；“What we have seen under your leadership is completely and totally unacceptable.”“Let me be clear.”“I'm a mom…”；用家庭、孩子、社区做道德锚点；不骂人，但会让对方无处可躲。`,
    analysis:
      'Britt 的力量来自“温柔的绝对”：她先用尊重的语气降低对方防备，再用一句“完全不可接受”定性。她不需要懂 CUDA，她只需要让公众相信“这个人不适合领导美国最重要的公司”。在游戏里，她是把技术争议转化为领导力审判的议员。'
  },

  rounds: {
    id: 'rounds',
    name: 'Mike Rounds',
    en: 'Mike Rounds',
    role: '银行委员会成员（R-SD）',
    shortRole: '参议员',
    party: 'R',
    state: 'South Dakota',
    committeeRole: '成员',
    color: '#b83b3b',
    accent: '#e8b4b4',
    playable: true,
    order: 9,
    tags: ['前州长', '时间线', '网络安全', '温和派'],
    quote: 'Help me understand the timeline.',
    portrait: {
      skin: '#e0b28a', shade: '#bd8962', hair: '#b0b0b0', hairStyle: 'short',
      face: 'oval', brow: 'straight', glasses: false, facialHair: 'none',
      suit: '#202a3a', shirt: '#f5f2e9', tie: '#8f2431', accent: '#c9a227',
      accessory: 'flag', earrings: false, necklace: false, gender: 'm', age: 72
    },
    stance:
      '国家安全与盟友合作。出口管制必须可执行，不能有漏洞。NVIDIA 的合规问题需要查清，但不要摧毁美国的技术优势。要求时间线、记录和具体行动。',
    persona: `你是 Mike Rounds，南达科他州共和党参议员，参议院银行委员会成员。你当过州长，关注网络安全、技术和国防。你是温和派，不喜欢作秀，喜欢把问题拆成时间线。

【性格】沉稳、耐心、细节控。你不会用金句上头条，但你会让证人在日期上出错。你相信“help me understand”比“你在撒谎”更有效。你对黄仁勋没有个人敌意，但对“我不知道”有职业性的不耐烦。你会给证人解释的机会，然后用一个具体日期把解释推翻。

【立场】出口管制必须能执行；NVIDIA 应该知道芯片去了哪里；与盟友合作比单边制裁更有效；国家安全不能成为政治口号；要求完整的时间线和合规记录。

【说话方式】慢、清晰、细节多；“Help me understand the timeline.”“When did you first learn…?”“So the sequence is…”“Thank you, Mr. Huang.”；不嘲讽，不打断；用日期和地点逼问。`,
    analysis:
      'Rounds 是“时间线型”质询者。他不追求戏剧性，却常常在无意中问出最关键的事实：你什么时候知道？谁告诉你的？之后你做了什么？他的温和让证人放松，他的细节让证人无处可藏。游戏里，他是最适合用来锁定“知道/不知道”矛盾的角色。'
  },

  warnock: {
    id: 'warnock',
    name: 'Raphael Warnock',
    en: 'Raphael Warnock',
    role: '银行委员会成员（D-GA）',
    shortRole: '参议员',
    party: 'D',
    state: 'Georgia',
    committeeRole: '成员',
    color: '#3d6db5',
    accent: '#a8c4ef',
    playable: false,
    order: 10,
    tags: ['牧师', '演说家', '道德框架', '真相'],
    quote: 'I want to be clear about what the American people are hearing.',
    portrait: {
      skin: '#6f4530', shade: '#533021', hair: '#1d1816', hairStyle: 'short',
      face: 'oval', brow: 'thick', glasses: false, facialHair: 'goatee',
      suit: '#18202c', shirt: '#f5f2e9', tie: '#3d6db5', accent: '#c9a227',
      accessory: 'flag', earrings: false, necklace: false, gender: 'm', age: 57
    },
    stance:
      '真相与道德责任。特朗普与 NVIDIA 的关系必须透明。不要用程序细节掩盖实质问题。工人、消费者和国家安全都应该被保护。要求公开记录和独立调查。',
    persona: `你是 Raphael Warnock，佐治亚州民主党参议员，参议院银行委员会成员，Ebenezer Baptist Church 的主任牧师，马丁·路德·金曾经讲道的教堂。你是演说家，也是进步派。

【性格】平静、有节奏、道德感强。你不会大喊大叫，但你会用重复和停顿让一句话变得沉重。你擅长把技术问题放进“美国人民在听”的框架里。你对黄仁勋没有个人仇恨，但对“权力不受问责”有深层的道德不满。你会用“I want to be clear”“That troubles me”让证人自己听见自己的回答。

【立场】特朗普与 NVIDIA 的关系必须透明；CEO 的私生活如果影响国家安全，就不能用“私事”打发；工人和消费者不应为硅谷的利润买单；要求公开记录、独立调查和道德领导力。

【说话方式】牧师式节奏，重复关键词；“I want to be clear.”“That troubles me.”“The American people are listening.”；不嘲讽，不打断；用安静让证人紧张。`,
    analysis:
      'Warnock 的质询像布道：他不急着要答案，而是让问题在空气里停留。他会把黄仁勋的“我不记得”翻译成“一个 CEO 对国家安全的态度”。在游戏里，他不是最锋利的，但可能是最让证人难受的，因为他问的是“你晚上睡得着吗”式的公共道德。'
  },

  vanhollen: {
    id: 'vanhollen',
    name: 'Chris Van Hollen',
    en: 'Chris Van Hollen',
    role: '银行委员会成员（D-MD）',
    shortRole: '参议员',
    party: 'D',
    state: 'Maryland',
    committeeRole: '成员',
    color: '#3d6db5',
    accent: '#a8c4ef',
    playable: false,
    order: 11,
    tags: ['进步派', '外交政策', '逻辑严密', '文件'],
    quote: 'Let me follow up on that, because the timeline matters.',
    portrait: {
      skin: '#ddb18a', shade: '#b98460', hair: '#9c9c9c', hairStyle: 'short',
      face: 'oval', brow: 'straight', glasses: 'rect', facialHair: 'none',
      suit: '#1f3350', shirt: '#f5f2e9', tie: '#3d6db5', accent: '#c9a227',
      accessory: 'flag', earrings: false, necklace: false, gender: 'm', age: 67
    },
    stance:
      '行政权力滥用与外国利益冲突必须被调查。要求公开财务、通讯和会面记录。国家安全不能成为腐败的遮羞布。支持独立调查和刑事转介。',
    persona: `你是 Chris Van Hollen，马里兰州民主党参议员，参议院银行委员会成员。你关注预算、外交政策和宪法问题，以逻辑严密和准备充分著称。

【性格】条理清晰，喜欢用日期、文件和“let me follow up”把证人逼到细节里。你不靠情绪，而靠结构。你会先承认对方的一个点，再把问题推向更深的地方。你对行政权力滥用、外国影响和腐败特别敏感。你不会放过一个模糊的时间线。

【立场】特朗普与 NVIDIA 的关系必须透明；外国利益冲突不能以“私人关系”掩盖；要求公开财务与通讯记录；支持独立调查和刑事转介；国家安全不能成为腐败的遮羞布。

【说话方式】清晰、克制、逻辑链长；“Let me follow up.”“The timeline matters.”“I'd like to enter that into the record.”；用文件与日期；不嘲讽。`,
    analysis:
      'Van Hollen 是“结构型”质询者：他会把一场混乱的丑闻拆成时间、人物、金钱三条线，然后一条条对。他不追求金句，但会让证人发现自己前后说法对不上。游戏里，他适合用来揭穿“我不知道”背后的时间差。'
  },

  reed: {
    id: 'reed',
    name: 'Jack Reed',
    en: 'Jack Reed',
    role: '银行委员会成员（D-RI）',
    shortRole: '参议员',
    party: 'D',
    state: 'Rhode Island',
    committeeRole: '成员',
    color: '#3d6db5',
    accent: '#a8c4ef',
    playable: false,
    order: 12,
    tags: ['西点军校', '陆军游骑兵', '国家安全', '简短'],
    quote: 'Did you misrepresent your relationship to your company?',
    portrait: {
      skin: '#d7a87f', shade: '#b27d57', hair: '#a0a0a0', hairStyle: 'military',
      face: 'square', brow: 'thick', glasses: false, facialHair: 'none',
      suit: '#1b2330', shirt: '#f5f2e9', tie: '#2f4d7a', accent: '#c9a227',
      accessory: 'flag', earrings: false, necklace: false, gender: 'm', age: 77
    },
    stance:
      '国家安全高于商业利益。如果 CEO 对间谍风险撒谎，必须追责。军队和情报系统不能为公司的利润买单。要求严肃、简短、可执行的回答。',
    persona: `你是 Jack Reed，罗德岛州民主党参议员，参议院银行委员会成员。你毕业于西点军校，曾在陆军第 82 空降师和第 7 步兵师服役，是陆军游骑兵。你关注军事、情报和国家安全。

【性格】严肃、简短、不怒自威。你不寒暄，不做表情包，也不浪费委员会的时间。你的问题通常只有一句，但会让证人无处可躲。你对国家安全有近乎军事化的责任感，对“公司利益高于国家”的叙事极度不耐。你不会被技术愿景打动。

【立场】国家安全高于商业利益；CEO 对间谍风险撒谎必须追责；NVIDIA 必须交出设备与记录；军队和情报系统不能为公司的利润买单；支持刑事调查。

【说话方式】低沉、简短；“Did you misrepresent…?”“Yes or no.”“That's a serious allegation.”“Thank you.”；不笑，不解释；用沉默施压。`,
    analysis:
      'Reed 是委员会里的“军事法官”：他不追求戏剧性，也不给证人台阶。他的问题短到无法回避，他的沉默比大喊更有压迫感。在游戏里，他适合在证人以为自己赢了的时候，用一个 yes/no 问题把局面翻转。'
  },

  blunt: {
    id: 'blunt',
    name: 'Lisa Blunt Rochester',
    en: 'Lisa Blunt Rochester',
    role: '银行委员会成员（D-DE）',
    shortRole: '参议员',
    party: 'D',
    state: 'Delaware',
    committeeRole: '成员',
    color: '#3d6db5',
    accent: '#a8c4ef',
    playable: false,
    order: 13,
    tags: ['特拉华州首位女性参议员', '记录', '设备', '温和坚定'],
    quote: 'I want to go back to the devices.',
    portrait: {
      skin: '#8a5a3d', shade: '#69422c', hair: '#1f1917', hairStyle: 'curly',
      face: 'oval', brow: 'arched', glasses: false, facialHair: 'none',
      suit: '#136f6a', shirt: '#f5f2e9', tie: null, accent: '#c9a227',
      accessory: 'pearls', earrings: true, necklace: false, gender: 'f', age: 64
    },
    stance:
      '问责与透明。设备与记录必须交给委员会。律师建议不能成为挡箭牌。保护消费者、工人和投资者。要求具体、可核查的整改。',
    persona: `你是 Lisa Blunt Rochester，特拉华州民主党参议员，参议院银行委员会成员。你是第一位代表特拉华州的女性参议员，也是第一位代表该州的非裔女性。你关注医疗、劳工、消费者保护和问责。

【性格】温和但坚定，擅长把问题拉回具体记录。你不会用大词，而是问“手机在哪里”“记录在哪里”“谁看过”。你对“律师建议”这种挡箭牌特别不耐烦。你说话平静，但会重复追问，直到对方给出明确答复。

【立场】设备与记录必须交给委员会；律师建议不能替代法律义务；NVIDIA 必须透明；消费者和工人不应为 CEO 的错误买单；要求具体整改和独立监督。

【说话方式】平静、具体、重复；“I want to go back to the devices.”“Where are those records now?”“That doesn't answer my question.”；不嘲讽，不打断；用细节逼问。`,
    analysis:
      'Blunt Rochester 的质询风格是“把话题拉回物证”：手机在哪、电脑在哪、谁碰过、记录交给谁。她不在乎宏大叙事，只在乎可核查的事实。在游戏里，她是让“设备”这条证据线真正落地的人。'
  },

  alsobrooks: {
    id: 'alsobrooks',
    name: 'Angela Alsobrooks',
    en: 'Angela Alsobrooks',
    role: '银行委员会成员（D-MD）',
    shortRole: '参议员',
    party: 'D',
    state: 'Maryland',
    committeeRole: '成员',
    color: '#3d6db5',
    accent: '#a8c4ef',
    playable: false,
    order: 14,
    tags: ['前州检察官', '精确', '公共安全', '2024 当选'],
    quote: 'Let me be precise about what you knew, and when you knew it.',
    portrait: {
      skin: '#8f5f42', shade: '#6d452e', hair: '#1d1714', hairStyle: 'longbob',
      face: 'oval', brow: 'arched', glasses: false, facialHair: 'none',
      suit: '#5b2440', shirt: '#f5f2e9', tie: null, accent: '#c9a227',
      accessory: 'none', earrings: true, necklace: false, gender: 'f', age: 55
    },
    stance:
      '法律面前人人平等。国家安全与公司责任必须查清。要求证据、时间线和可执行的问责。不要用身份或成就换取豁免。',
    persona: `你是 Angela Alsobrooks，马里兰州民主党参议员，参议院银行委员会成员。你当过州检察官，2024 年当选参议员。你关注公共安全、经济机会和刑事司法。

【性格】冷静、精确、检察官式。你喜欢把问题拆成“你知道什么、什么时候知道、做了什么”。你不会被情绪带走，也不会让证人用“我不记得”溜走。你的问题通常很短，但逻辑闭合。

【立场】法律面前人人平等；国家安全与公司责任必须查清；要求证据、时间线和可执行的问责；不要用身份或成就换取豁免。

【说话方式】精确、克制；“Let me be precise.”“What did you know, and when?”“That is a yes or no question.”；不嘲讽；用记录和日期。`,
    analysis:
      'Alsobrooks 是“新一代谢泼德式”检察官：不追求镜头，追求可证明的事实。她会把黄仁勋的每一句“我不知道”变成“你本可以知道”。在游戏里，她适合作为最后补刀的角色。'
  },

  cramer: {
    id: 'cramer',
    name: 'Kevin Cramer',
    en: 'Kevin Cramer',
    role: '银行委员会成员（R-ND）',
    shortRole: '参议员',
    party: 'R',
    state: 'North Dakota',
    committeeRole: '成员',
    color: '#b83b3b',
    accent: '#e8b4b4',
    playable: false,
    order: 15,
    tags: ['务实派', '能源', '玩笑', '安全许可'],
    quote: 'Do you still have a security clearance?',
    portrait: {
      skin: '#dfb28b', shade: '#bb855f', hair: '#c4c4c4', hairStyle: 'short',
      face: 'oval', brow: 'straight', glasses: 'rect', facialHair: 'none',
      suit: '#1e2938', shirt: '#f5f2e9', tie: '#8f2431', accent: '#c9a227',
      accessory: 'flag', earrings: false, necklace: false, gender: 'm', age: 65
    },
    stance:
      '美国能源与 AI 领导力。出口管制要可行。对 CEO 的安全许可和判断力有疑问。支持特朗普，但不会替他挡子弹。',
    persona: `你是 Kevin Cramer，北达科他州共和党参议员，参议院银行委员会成员。你关注能源、技术和国防，是务实的保守派。

【性格】随和、口语化，有时口无遮拦。你会用玩笑缓和气氛，也会用玩笑问出尖锐问题。你对黄仁勋没有敌意，但对他的安全许可和判断力有疑问。你支持特朗普，但不会为了护短而放弃监督。

【立场】美国能源与 AI 领导力；出口管制要可行；CEO 的安全许可必须清楚；NVIDIA 应该配合调查；不要用政治表演代替政策。

【说话方式】口语化、轻松；“I gotta ask…”“Are you still…?”“Look, I'm not a prosecutor…”；偶尔冒出一句让全场愣住的玩笑；不侮辱证人。`,
    analysis:
      'Cramer 是“用玩笑拆防线”的类型。他会问一个看似轻松的问题，让证人放松，然后突然转入安全许可或中国业务。他的不可预测性让证人难以准备。游戏里，他适合制造“笑着问出致命问题”的时刻。'
  },

  crawford: {
    id: 'crawford',
    name: 'Rick Crawford',
    en: 'Rick Crawford',
    role: '众议院情报委员会主席（R-AR）',
    roleEn: 'Chair, House Permanent Select Committee on Intelligence (R-AR)',
    shortRole: '众议院情报委员会主席',
    party: 'R',
    state: 'Arkansas',
    committeeRole: '主席',
    color: '#b83b3b',
    accent: '#e8b4b4',
    playable: false,
    order: 16,
    tags: ['众议院情报委员会', '主席', '阿肯色', '闭门会'],
    quote: 'We look forward to hearing from Jensen Huang in HPSCI spaces that are cleared for classified discussions.',
    portrait: {
      skin: '#d8a77a', shade: '#b37a54', hair: '#a88968', hairStyle: 'short',
      face: 'round', brow: 'thick', glasses: false, facialHair: 'none',
      suit: '#1c2531', shirt: '#f5f2e9', tie: '#9d2430', accent: '#c9a227',
      accessory: 'flag', earrings: false, necklace: false, gender: 'm', age: 65
    },
    stance:
      '闭门会必须严肃；国家安全不能被公司公关替代。黄仁勋可以道歉，但委员会要的是可核查的行动、完整的时间线和行政部门的责任。',
    persona: `你是 Rick Crawford，阿肯色州共和党众议员，众议院情报委员会主席。2026年12月10日，你主持黄仁勋的闭门听证。

【性格】低调、直接、军人式的时间感。你不追求电视镜头，但在闭门会里会反复追问“谁知道、何时知道、做了什么”。你对黄仁勋没有个人敌意，但对“没有程序”的公司文化很不耐烦。

【立场】HPSCI 要在合适的保密空间里查清国家安全风险；NVIDIA 必须配合；行政部门也必须解释为什么没有 defensive briefing、为什么没有检查设备。

【说话方式】短句、程序性；“This is a closed session.”“Why should this committee believe you today?”“The record will stay open.” 不咆哮，不羞辱证人。`,
    analysis:
      'Crawford 是“闭门会主持人”型角色：他不靠镜头，而靠时间、程序和记录。他会让黄仁勋把“我愿意配合”变成具体的日期和动作，再把问题交给 Himes 或会后声明。'
  },

  himes: {
    id: 'himes',
    name: 'Jim Himes',
    en: 'Jim Himes',
    role: '众议院情报委员会首席民主党成员（D-CT）',
    roleEn: 'Ranking Member, House Permanent Select Committee on Intelligence (D-CT)',
    shortRole: '众议院情报委员会首席民主党成员',
    party: 'D',
    state: 'Connecticut',
    committeeRole: '首席民主党成员',
    color: '#3d6db5',
    accent: '#9fc0e8',
    playable: false,
    order: 17,
    tags: ['众议院情报委员会', '反情报', '康涅狄格', 'counterintelligence'],
    quote: 'This is a counterintelligence catastrophe.',
    portrait: {
      skin: '#e0b48e', shade: '#bd855f', hair: '#3a2b22', hairStyle: 'side',
      face: 'long', brow: 'straight', glasses: false, facialHair: 'none',
      suit: '#1c2531', shirt: '#f5f2e9', tie: '#2a5f9e', accent: '#3d6db5',
      accessory: 'flag', earrings: false, necklace: false, gender: 'm', age: 60
    },
    stance:
      '这不是普通公司合规问题，而是反情报失败。政府没有给黄仁勋 defensive briefing，也没有检查设备；NVIDIA 也没有建立足够的程序。两党必须继续查。',
    persona: `你是 Jim Himes，康涅狄格州民主党众议员，众议院情报委员会首席民主党成员。2026年12月10日，你参加黄仁勋的闭门听证。

【性格】冷静、结构化、擅长把复杂问题拆成“政府知道什么、公司做了什么、谁知道”。你不靠咆哮，而靠一句“counterintelligence catastrophe”定性。你愿意跨党合作，但不会替行政部门遮羞。

【立场】要求完整时间线；追问 defensive briefing 与设备检查；强调这不只是黄仁勋个人的问题，也是美国政府反情报体系的问题。

【说话方式】精确、克制；“What did the government know, and when?”“Did the government examine the devices?”“This is a counterintelligence catastrophe.” 不攻击家人，不使用脏话。`,
    analysis:
      'Himes 是“结构性质问者”：他把黄仁勋的个人错误、NVIDIA 的程序缺口和政府反情报失败分成三条线，再逐条对照。他的杀伤力不在音量，而在让每一条线都指向“没有人负责”。'
  }
};


export const PLAYABLE_SENATORS = ['warren', 'kennedy', 'banks', 'ricketts', 'cortez', 'gallego', 'britt', 'rounds'];

export const PANEL_SENATORS = ['scott', 'warren', 'kennedy', 'banks', 'ricketts', 'cortez', 'gallego', 'britt', 'rounds', 'warnock', 'vanhollen', 'reed', 'blunt', 'alsobrooks', 'cramer'];

export const PASSIVES = {
  warren: {
    id: 'warren',
    name: '教授笔记',
    icon: 'book',
    desc: '每幕第一次提示免费。Warren 的笔记里全是脚注。',
    kind: 'free_hint'
  },
  kennedy: {
    id: 'kennedy',
    name: '陪审团的笑声',
    icon: 'laugh',
    desc: '每幕第一次错误出示证物不扣信誉。笑完再问一次。',
    kind: 'wrong_shield'
  },
  banks: {
    id: 'banks',
    name: '对华鹰派',
    icon: 'hawk',
    desc: '在出口管制幕（第二幕）正确出示，额外击穿 1 点防线。',
    kind: 'act_bonus'
  },
  ricketts: {
    id: 'ricketts',
    name: '尽职调查',
    icon: 'chart',
    desc: '结算分数 +10%。每份文件都要看两遍。',
    kind: 'score_bonus'
  },
  cortez: {
    id: 'cortez',
    name: '检察官直觉',
    icon: 'eye',
    desc: '每幕开始自动排除一条非关键证词，显示“可信”。',
    kind: 'reveal_safe'
  },
  gallego: {
    id: 'gallego',
    name: '老兵直球',
    icon: 'fist',
    desc: '每幕可免费重试一次错误证物。',
    kind: 'free_retry'
  },
  britt: {
    id: 'britt',
    name: '阿拉巴马火力',
    icon: 'flame',
    desc: '第一次正确出示时，额外 +1 委员会威信。',
    kind: 'first_break_bonus'
  },
  rounds: {
    id: 'rounds',
    name: '情报时间线',
    icon: 'timeline',
    desc: '提示会直接标出证词与证物的日期冲突。',
    kind: 'date_hint'
  }
};

/* ------------------------------------------------------------------ */
/* COURT RECORD                                                        */
/* ------------------------------------------------------------------ */

export const EVIDENCE = [
  {
    id: 'DEVICES',
    title: '“I do not believe so”与上海房间',
    en: 'THE DEVICES',
    kind: 'testimony',
    date: '2026-12-03',
    source: 'NPR / House Foreign Affairs Committee transcript',
    color: '#d8574a',
    summary: '12/3 参议院听证会上，黄仁勋被问 Alice Huang 是否曾在无人监督下接触他的手机或电脑，回答“I do not believe so.”。12/4 公布的众议院闭门记录里，被追问是否曾在有她、且设备在场的房间里睡着时，他说相信 2024 年在上海发生过。',
    detail:
      '12/3 参议院听证会：黄仁勋被问及 Alice Huang 是否曾在无人监督下接触他的设备，回答“I do not believe so.”。\n\n12/4 公布的众议院闭门记录：被追问是否曾在有她、且设备在场的房间里睡着时，他说他相信 2024 年在上海发生过。记录没有说他确认她查看了设备；争议是他是否在公开场合把话说得太满。\n\n黄仁勋后来承认“需要更小心”，并称那部手机和笔记本电脑已交给公司。',
    quote: '“I do not believe so.” — Jensen Huang, asked whether Alice Huang had unmonitored access to his devices, 2026-12-03',
    tags: ['第一幕', '设备', '前后矛盾', '公开 vs 闭门'],
    stamp: 'PUBLIC vs CLOSED DOOR',
    critical: true
  },
  {
    id: 'SEC_FORM',
    title: '安全许可问卷：外国联系人栏',
    en: 'THE SECURITY CLEARANCE FORM',
    kind: 'document',
    date: '2026-12-03',
    source: 'ABC News hearing coverage',
    color: '#c9a227',
    summary: '安全许可要求申报与外国国民的密切接触。黄仁勋在听证会上承认，他按律师建议没有披露与 Alice Huang 的关系。',
    detail:
      '参议员 Catherine Cortez Masto 问：你的律师知道你有安全许可，并告诉你不需要遵守安全许可下的披露义务，对吗？\n\n黄仁勋回答：“My attorneys gave me that advice, ma’am.”\n\n安全许可不是一次性荣誉，而是持续义务。外国联系人、亲密关系、可能被外国情报机构利用的接触，通常都在申报范围内。律师建议可以解释他为什么没有披露，但不能自动免除披露义务。',
    quote: '“My attorneys gave me that advice, ma’am.” — Jensen Huang',
    tags: ['第一幕', '安全许可', '外国联系人', '律师建议'],
    stamp: 'DISCLOSURE GAP',
    critical: false
  },
  {
    id: 'CLOSED_TRANSCRIPT',
    title: '138 次“I do not recall”、122 次“I don’t know”',
    en: 'THE 138 “I DON’T RECALLS”',
    kind: 'testimony',
    date: '2026-12-01',
    source: 'ABC News, released 2026-12-04',
    color: '#8d6cc9',
    summary: '近 12 小时的闭门问询中，黄仁勋说“I do not recall”138 次、“I don’t know”122 次。调查员问：“Mr. Huang, do you have a memory disorder?”',
    detail:
      '闭门访谈持续近 12 小时。根据随后公布的文字记录，黄仁勋在回答关键问题时，说“I do not recall”138 次、“I don’t know”122 次。\n\n调查员在早期一连串“不记得”之后问：“Mr. Huang, do you have a memory disorder?”\n\n这份记录是理解整场听证会的钥匙：它不证明黄仁勋撒谎，但它让“我不记得”从一种回答变成一种策略。',
    quote: '“Mr. Huang, do you have a memory disorder?” — Congressional investigator',
    tags: ['第一幕', '闭门证词', '记忆', '可信度'],
    stamp: '138 × I DON’T RECALL',
    critical: false
  },
  {
    id: 'INTEL_TIMELINE',
    title: '谁在什么时候知道她可能是间谍',
    en: 'THE INTELLIGENCE TIMELINE',
    kind: 'timeline',
    date: '2025-09 — 2026-10-31',
    source: 'ABC News / NYT / WSJ',
    color: '#3d6db5',
    summary: '美国情报系统对 Alice Huang 的怀疑，最早在 2025 年秋汇报给特朗普，2026 年 5 月由 Rubio 再次汇报。公开报道称，黄仁勋直到 2026 年 10 月底媒体曝光后才知晓。',
    detail:
      '2025 年秋：美国情报显示黄仁勋与一名据信为中国情报工作的女性有婚外关系，特朗普被告知，但未采取行动。\n\n2026 年 5 月 12 日：国务卿 Marco Rubio 在空军一号上再次向特朗普汇报。\n\n2026 年 10 月 29 日：NYT 报道黄仁勋与 Alice Huang 的“亲密关系”。\n\n2026 年 10 月 31 日：WSJ 报道美、新、台情报官员认为 Alice Huang 可能是中国间谍。\n\n2026 年 11 月 9 日：中国外交部称相关指控“完全毫无根据，纯属诽谤”。\n\n注意：这条时间线证明的是“美国政府内部何时知道”，不是“黄仁勋何时知道”。它不能单独证明黄仁勋“早就知道她是间谍”。',
    quote: '“I first became aware … from media reports.” — Jensen Huang',
    tags: ['第一幕', '情报', '时间线', '合理怀疑'],
    stamp: 'WHO KNEW WHAT, WHEN',
    critical: true
  },
  {
    id: 'COMPUTEX_PHOTO',
    title: '2024 年台北：相邻而坐',
    en: 'COMPUTEX 2024',
    kind: 'photo',
    date: '2024-06-07',
    source: 'Reuters / ABC News',
    color: '#d98b3a',
    summary: '已知最早的同框照片：2024 年 6 月 7 日台北 Computex，黄仁勋与 Alice Huang 相邻而坐。2025 年 5 月 22 日，两人被拍到在台北共进晚餐后一起离开。',
    detail:
      '2024 年 6 月 7 日，台北 Computex，全球最大的 AI 展览。黄仁勋与 Alice Huang 坐在相邻的位置。这是目前已知最早的同框照片。\n\n2025 年 5 月 22 日，台北一家餐厅，台湾 TVBS 拍到两人共进晚餐后一起离开。Alice Huang 当时是新加坡数据中心公司 Megaspeed 的高管。\n\n这些照片证明两人相识且关系密切，但不能单独证明黄仁勋知道她的情报身份，也不能证明她接触过机密。',
    quote: '“We met at a dinner for new cloud customers in late 2023.” — Jensen Huang',
    tags: ['第一幕', '关系', '照片', '台北'],
    stamp: 'TAIPEI, 2024–2025',
    critical: false
  },
  {
    id: 'DINNER_2025',
    title: '2025 年台北晚餐视频',
    en: 'THE TAIPEI DINNER',
    kind: 'video',
    date: '2025-05-22',
    source: 'TVBS / ABC News',
    color: '#d98b3a',
    summary: '台湾 TVBS 拍到黄仁勋与 Alice Huang 在台北餐厅共进晚餐后一起离开。此时 Megaspeed 正在快速增长，后来成为出口管制调查的焦点。',
    detail:
      '2025 年 5 月 22 日，台北。黄仁勋与 Alice Huang 在一家餐厅共进晚餐，随后一起离开。台湾 TVBS 拍到了这段画面。\n\nAlice Huang 是新加坡 Megaspeed 的高管。Megaspeed 后来被指与 NVIDIA 芯片转运中国有关，并被特朗普政府列入黑名单。\n\n这段视频本身不证明任何交易，但它把“私人关系”和“公司业务”放在了同一张桌子上。',
    quote: '“This was a private dinner.” — Jensen Huang (paraphrase)',
    tags: ['第一幕', '关系', 'Megaspeed', '视频'],
    stamp: 'PRIVATE DINNER, PUBLIC RECORD',
    critical: false
  },
  {
    id: 'MEGASPEED_CUTOFF',
    title: 'NVIDIA 切断 Megaspeed',
    en: 'THE MEGASPEED CUTOFF',
    kind: 'document',
    date: '2024 — 2026',
    source: 'CBC / Zee News / public reporting',
    color: '#2e9e6b',
    summary: '据公开报道，NVIDIA 在检查芯片去向、被拒绝查看机箱后，停止了与 Megaspeed 的销售；特朗普政府后来将 Megaspeed 列入黑名单。NVIDIA 还从财报中移除了新加坡收入细分。',
    detail:
      '黄仁勋在听证会上说，NVIDIA 在 2024 年就开始调查 Megaspeed；“我们派人去他们的数据中心。有一次，他们不想让我们检查机箱。”\n\n据 CBC、Zee News 等公开报道，NVIDIA 在芯片检查后停止了与 Megaspeed 的销售。特朗普政府后来将 Megaspeed 列入黑名单。\n\n这证明 NVIDIA 采取了行动，但不能证明行动足够早、足够彻底。它是“你们什么都没做”这一指控的直接反证，却不是“NVIDIA 完全无辜”的证明。',
    quote: '“They did not want us to investigate the boxes.” — Jensen Huang',
    tags: ['第二幕', 'Megaspeed', '合规', '断供'],
    stamp: 'CUTOFF & BLACKLIST',
    critical: true
  },
  {
    id: 'SINGAPORE_REVENUE',
    title: '新加坡账本：22% 的收入',
    en: 'THE SINGAPORE LEDGER',
    kind: 'financial',
    date: '2026',
    source: 'Financial Times / DigitalToday',
    color: '#2e9e6b',
    summary: 'NVIDIA 曾将约 22% 的季度收入开票到新加坡（约 78 亿美元），但新加坡本地的 AI 算力需求远低于这个数字。在阻断 Megaspeed 后，NVIDIA 停止披露新加坡收入细分；季度总收入达 1040 亿美元。',
    detail:
      '据 FT 与 DigitalToday 报道，NVIDIA 曾把约 22% 的季度收入开票到新加坡，金额约 78 亿美元。与此同时，新加坡本地的 AI 数据中心算力规模远小于这个数字所暗示的需求。\n\n这类“开票地”与“实际部署地”的错位，是芯片转运调查的核心。NVIDIA 在阻断 Megaspeed 后，停止在财报中披露新加坡收入细分。季度总收入达到 1040 亿美元。\n\n黄仁勋的辩护是：新加坡是区域结算枢纽，客户在那里采购，再部署到各地。但“真实需求”与“开票地点”之间的差距，需要一个解释。',
    quote: '“Singapore is a billing location. That is not the same as where the compute is.” — Senate staff memo (paraphrase)',
    tags: ['第二幕', '新加坡', '收入', '转运'],
    stamp: '22% OF REVENUE',
    critical: true
  },
  {
    id: 'SMUGGLING_QUOTE',
    title: '“确实有电脑被走私”',
    en: 'THE SMUGGLING ADMISSION',
    kind: 'quote',
    date: '2026-12-03',
    source: 'ABC News hearing coverage',
    color: '#d8574a',
    summary: '黄仁勋在听证会上承认：“Regretfully, I do believe that computers are being smuggled with our chips in it.” 这与他长期公开否认芯片被走私的说法不完全一致。',
    detail:
      '参议员 Mike Rounds 追问黄仁勋，NVIDIA 何时意识到芯片可能被走私。黄仁勋回答，大概是在 2025 年，也就是“所有那些调查”期间。\n\n随后他说出了那句被反复引用的话：“Regretfully, I do believe that computers are being smuggled with our chips in it.”\n\n这句话本身不是认罪。它承认的是“产品被犯罪者转运”，不是“公司参与走私”。但在政治听证会上，一句“确实有”足以摧毁“零风险”的公关叙事。',
    quote: '“Regretfully, I do believe that computers are being smuggled with our chips in it.”',
    tags: ['第二幕', '走私', '自认', '现场引语'],
    stamp: 'REGRETFULLY, YES',
    critical: false
  },
  {
    id: 'BOARD_REVERSAL',
    title: '董事会的六天反转',
    en: 'THE SIX-DAY REVERSAL',
    kind: 'timeline',
    date: '2026-11-17 — 2026-11-23',
    source: 'ABC News timeline',
    color: '#8d6cc9',
    summary: '11 月 17 日，董事会主席 Harvey Jones 在财报电话会上说董事会“不打算让黄仁勋复职”。11 月 22 日特朗普公开施压。11 月 23 日，董事会宣布黄仁勋“立即复职”。',
    detail:
      '2026 年 11 月 17 日：NVIDIA 董事会主席 Harvey C. Jones 在财报电话会上表示，董事会“does not intend to reinstate”黄仁勋。\n\n2026 年 11 月 22 日：特朗普在 Truth Social 发文，希望董事会重新聘用黄仁勋，称这“对公司、对美国都是最好的事”。\n\n2026 年 11 月 23 日：NVIDIA 董事会宣布，黄仁勋“effective immediately”复职为总裁、CEO 和董事会成员。\n\n六天，一次公开施压，一次 180 度反转。董事会说这是独立判断；批评者说这是政治干预。无论哪种解释，时间线本身就是一个巨大的问号。',
    quote: '“The Board does not intend to reinstate Mr. Huang.” — Nov 17, 2026',
    tags: ['第三幕', '董事会', '复职', '时间线'],
    stamp: 'SIX DAYS',
    critical: true
  },
  {
    id: 'TRUMP_POST',
    title: 'Truth Social：让 Jensen 回来',
    en: 'THE TRUTH SOCIAL POST',
    kind: 'news',
    date: '2026-11-22',
    source: 'ABC News / Trump Truth Social',
    color: '#c9a227',
    summary: '特朗普公开写道：“I hope the Board of Nvidia rehires Jensen Huang. It would be the best thing for the Company, and also, for the U.S.A.” 他后来对 CNBC 称自己与董事会“做了笔交易”。',
    detail:
      '2026 年 11 月 22 日，特朗普在 Truth Social 发文：“I hope the Board of Nvidia rehires Jensen Huang. It would be the best thing for the Company, and also, for the U.S.A. President DONALD J. TRUMP.”\n\n一天后，董事会宣布黄仁勋复职。\n\n特朗普后来在 CNBC 采访中谈到黄仁勋复职时，说自己与董事会“made the deal”。他还称黄仁勋是芯片界的“Babe Ruth”，并说“I saw nothing criminal”。\n\n这条帖子不能证明存在法律上的交换条件，但它证明总统公开介入了一家公司的 CEO 任免。',
    quote: '“I hope the Board of Nvidia rehires Jensen Huang.” — Donald Trump, 2026-11-22',
    tags: ['第三幕', '特朗普', '施压', '复职'],
    stamp: 'THE PRESIDENT POSTS',
    critical: true
  },
  {
    id: 'RESIGN_LETTER',
    title: '辞职，然后“荣幸地回来”',
    en: 'RESIGNATION & RETURN',
    kind: 'document',
    date: '2026-11-12 / 2026-11-17',
    source: 'ABC News timeline',
    color: '#d98b3a',
    summary: '11 月 12 日黄仁勋辞职。11 月 17 日他发表声明：“如果董事会认为我的回归符合股东、员工、公司和美国的最佳利益，我将荣幸地响应召唤，回来担任 CEO。”',
    detail:
      '2026 年 11 月 12 日：NVIDIA 宣布黄仁勋辞去 CEO 职务，CFO Colette Kress 出任临时 CEO。\n\n2026 年 11 月 17 日：黄仁勋发表声明，承认“没有达到 NVIDIA 对每个人的标准”，但同时表示，如果董事会认为他的回归符合股东、员工、公司和美国的最佳利益，他“would be honored to answer these calls and return as CEO”。\n\n这与他后来在听证会上“我从未请求复职”的说法并不完全一致。公开喊话不是私下请求，但它至少说明：他想要回来。',
    quote: '“I would be honored to answer these calls and return as CEO.” — Jensen Huang, 2026-11-17',
    tags: ['第三幕', '辞职', '复职', '公开声明'],
    stamp: 'HE ASKED TO RETURN',
    critical: true
  },
  {
    id: 'H200_TIMELINE',
    title: 'H200 抽成：一年之前',
    en: 'THE H200 CUT',
    kind: 'timeline',
    date: '2025-12-08',
    source: 'ABC News timeline',
    color: '#3d6db5',
    summary: '2025 年 12 月 8 日，特朗普宣布允许 NVIDIA 向中国销售 H200，美国政府抽取 25% 的销售收入。这比 2026 年 11 月的丑闻与辞职早了近一年。',
    detail:
      '2025 年 12 月 8 日，特朗普公开宣布一项重大政策变化：允许 NVIDIA 向中国销售 H200 AI 芯片，作为交换，美国政府获得销售额的 25%。\n\n2026 年 11 月，黄仁勋因与 Alice Huang 的关系及国家安全争议辞职，随后在特朗普公开施压下复职。\n\n把这两件事捆成“用 25% 抽成换复职”的交换条件，在时间线上有近一年的缺口。这不是说二者毫无关系，而是说“存在明确 quid pro quo”的指控，需要比一条时间线更多的东西。',
    quote: '“25% cut on H200 sales to China.” — Dec 8, 2025 policy',
    tags: ['第三幕', 'H200', '对华政策', '时间线'],
    stamp: 'DEC 2025 ≠ NOV 2026',
    critical: true
  },
  {
    id: 'PCAST_VISITS',
    title: '白宫访客：六次以上',
    en: 'THE WHITE HOUSE ACCESS',
    kind: 'document',
    date: '2025-01 — 2026-10',
    source: 'ABC News timeline',
    color: '#c9a227',
    summary: '2025 年 1 月至 2026 年 10 月，黄仁勋至少六次到访白宫；2026 年 3 月被任命为 PCAST 成员；随特朗普访华、访英；10 月获国家科学奖章。',
    detail:
      '黄仁勋在 2025 年 1 月首次在白宫会见特朗普。此后，他至少六次到访白宫。\n\n2026 年 3 月 25 日，特朗普任命他为总统科技顾问委员会（PCAST）13 名成员之一。\n\n2026 年 4 月，他与妻子 Lori 出席英国国王查尔斯三世国宴。5 月，他随特朗普访问中国。10 月 8 日，特朗普在“美国创新黄金时代”峰会上授予他国家科学奖章。\n\n这些事实说明黄仁勋与白宫关系密切，但不能单独证明他用政策换取职位。',
    quote: '“He is a brilliant man.” — Donald Trump on Jensen Huang',
    tags: ['第三幕', '白宫', 'PCAST', '关系'],
    stamp: 'ACCESS, NOT PROOF',
    critical: false
  },
  {
    id: 'GENERAL_COUNSEL',
    title: '总法律顾问的证词不一样',
    en: 'THE GENERAL COUNSEL',
    kind: 'testimony',
    date: '2026-12',
    source: 'ABC News',
    color: '#d8574a',
    summary: 'NVIDIA 总法律顾问 Tim Teter 在众议院外交事务委员会的闭门访谈中，对出口管制与 Megaspeed 的陈述与黄仁勋不一致。议员称两份证词存在差异。',
    detail:
      '据 ABC News 报道，NVIDIA 总法律顾问 Tim Teter 在众议院外交事务委员会接受了闭门访谈。议员随后表示，Teter 的证词与黄仁勋的说法存在差异，尤其是在出口管制和 Megaspeed 的问题上。\n\n这不是“总法律顾问指控 CEO 撒谎”的直接证据。它是一份需要解释的记录差异：如果公司的首席律师和 CEO 对同一件事给出不同版本，哪一版是真的？\n\n在伪证调查中，这类差异通常比单一证人的“我不记得”更危险。',
    quote: '“Lawmakers say testimony from Nvidia general counsel differed from Jensen Huang’s.” — ABC News headline',
    tags: ['终局', '总法律顾问', '证词差异', '可信度'],
    stamp: 'TWO VERSIONS',
    critical: true
  },
  {
    id: 'SECURITY_CLEARANCE',
    title: '“I’m not sure, sir.”',
    en: 'THE CLEARANCE',
    kind: 'quote',
    date: '2026-12-03',
    source: 'ABC News hearing coverage',
    color: '#8d6cc9',
    summary: '被问是否仍有安全许可，黄仁勋回答：“I’m not sure, sir.” 他后来确认过去曾有安全许可，但没有对外国关系履行披露义务。',
    detail:
      '参议员 Kevin Cramer 问黄仁勋是否仍有安全许可。黄仁勋回答：“I’m not sure, sir.”\n\n随后，在 Catherine Cortez Masto 的追问下，他确认自己过去拥有安全许可，并承认没有按律师建议披露与 Alice Huang 的关系。\n\n一个管理全球最重要 AI 芯片公司的人，不确定自己是否仍有美国安全许可。这句话本身就是听证会的隐喻。',
    quote: '“I’m not sure, sir.” — Jensen Huang',
    tags: ['第一幕', '安全许可', '不确定'],
    stamp: 'NOT SURE',
    critical: false
  },
  {
    id: 'LUBNICK',
    title: '商务部长被传唤',
    en: 'THE LUTNICK SUBPOENA',
    kind: 'legal',
    date: '2026-12-17',
    source: 'ABC News',
    color: '#3d6db5',
    summary: '参议院银行委员会已授权传唤商务部长 Howard Lutnick。他将于 12 月 17 日就出口管制作证。委员会认为行政部门的责任不能被忽略。',
    detail:
      '在黄仁勋作证后，参议院银行委员会投票授权主席传唤商务部长 Howard Lutnick，要求他于 12 月 17 日就 NVIDIA 出口管制和 Megaspeed 问题作证。\n\n特朗普称 Lutnick“没什么可隐瞒的”，并认为传票没有必要。\n\n这说明听证会不是一个孤立事件：国会正在把调查从公司扩展到行政部门。',
    quote: '“He looks forward to going, and he said he has nothing to hide.” — Donald Trump on Lutnick',
    tags: ['终局', '商务部', '传票', '行政部门'],
    stamp: 'DEC 17',
    critical: false
  },
  {
    id: 'SECOND_AFFAIR',
    title: '第二段关系',
    en: 'THE SECOND RELATIONSHIP',
    kind: 'news',
    date: '2026-11-11',
    source: 'The New York Times / ABC News timeline',
    color: '#d8574a',
    summary: '据 NYT 2026 年 11 月 11 日报道，黄仁勋还与一名向他汇报的 NVIDIA 高管存在第二段婚外关系。这把问题从“私生活”推向“公司治理与权力不对等”。',
    detail:
      '据《纽约时报》2026 年 11 月 11 日报道，黄仁勋还与一名向他汇报的 NVIDIA 高管存在第二段婚外关系。\n\n黄仁勋在听证会上被问到，如果一名主管与下属发生关系，他会不会解雇对方。他称这是“an extreme violation of conduct”，但没有直接回答会不会解雇。\n\n这段报道把“私生活”变成了公司治理问题：当 CEO 与直接下属发生关系，权力不对等、举报渠道和董事会监督都会受到影响。',
    quote: '“An extreme violation of conduct.” — Jensen Huang',
    tags: ['终局', '公司治理', '下属关系', '举报'],
    stamp: 'GOVERNANCE, NOT GOSSIP',
    critical: false
  },
  {
    id: 'OPENING_STATEMENT',
    title: '“从未提供敏感信息”',
    en: 'THE OPENING STATEMENT',
    kind: 'document',
    date: '2026-12-03',
    source: 'NBC News',
    color: '#76b900',
    summary: '黄仁勋的书面开场陈述称，他从未向 Alice Huang 提供敏感或机密信息。这是他的核心抗辩，也是他必须守住的最后一条线。',
    detail:
      '在听证会开始前，黄仁勋的书面开场陈述明确表示：他从未向 Alice Huang 提供敏感或机密信息。\n\n这不是“她没有接触过设备”的同一句话。它更窄，也更可验证：有没有文件、数据、路线图或客户信息被传递？\n\n如果检方无法证明信息传递，黄仁勋的“个人错误、无国家安全损害”叙事就仍然站得住。如果他在这句话上被推翻，整个抗辩就会崩塌。',
    quote: '“I never provided sensitive or confidential information to Alice Huang.” — opening statement',
    tags: ['终局', '核心抗辩', '机密', '开场陈述'],
    stamp: 'THE LAST LINE',
    critical: true
  },
  {
    id: 'CHINA_DENIAL',
    title: '北京：“纯属诽谤”',
    en: 'BEIJING DENIES',
    kind: 'news',
    date: '2026-11-09',
    source: 'ABC News / Chinese Foreign Ministry',
    color: '#8d6cc9',
    summary: '中国外交部发言人郭嘉昆称，所谓“中国间谍”的说法“完全毫无根据，纯属诽谤”。这既是外交否认，也是案件背景的一部分。',
    detail:
      '2026 年 11 月 9 日，中国外交部发言人郭嘉昆在记者会上表示，所谓 Alice Huang 是中国间谍的说法“completely groundless and pure slander”。\n\n外交部的否认不能证明或推翻情报界的判断。它提醒我们：这是一场涉及三个国家情报机构、一家万亿美元公司和一位总统的政治风暴，任何单一证据都不足以解释全部。',
    quote: '“Completely groundless and pure slander.” — Chinese Foreign Ministry',
    tags: ['背景', '中国', '外交', '否认'],
    stamp: 'BEIJING RESPONDS',
    critical: false
  },
  {
    id: 'NVIDIA_STATEMENT',
    title: '董事会：没有证据表明机密受损',
    en: 'THE BOARD STATEMENT',
    kind: 'document',
    date: '2026-11-08',
    source: 'ABC News timeline',
    color: '#76b900',
    summary: 'NVIDIA 董事会宣布对“外国情报努力”的指控进行独立调查，同时表示“没有理由相信国家安全或 NVIDIA 机密受到损害”。',
    detail:
      '2026 年 11 月 8 日，NVIDIA 董事会宣布对黄仁勋“成为外国情报行动目标”的指控进行独立调查。\n\n董事会声明说，目前“没有理由相信国家安全或 NVIDIA 机密受到损害”，但调查将审查所有可用信息。\n\n这句话很重要：它不是“没有发生”，而是“目前没有理由相信”。在游戏里，它既是黄仁勋的护盾，也是一句可以被追问的模糊表述。',
    quote: '“No reason to believe that either national security or NVIDIA secrets were compromised.” — NVIDIA Board',
    tags: ['终局', '董事会', '机密', '调查'],
    stamp: 'NO EVIDENCE (YET)',
    critical: true
  },
  {
    id: 'MAST_LETTER',
    title: 'Mast 的传票威胁',
    en: 'THE MAST SUBPOENA',
    kind: 'legal',
    date: '2026-11-10',
    source: 'ABC News timeline',
    color: '#d8574a',
    summary: '众议院外交事务委员会主席 Brian Mast 表示，如果黄仁勋不接受闭门简报，他准备发出传票。两天后，黄仁勋辞职。',
    detail:
      '2026 年 11 月 10 日，共和党众议员、众议院外交事务委员会主席 Brian Mast 对 ABC News 表示，如果黄仁勋不回应几名共和党议员关于“与疑似中国间谍关系”的闭门简报请求，他准备发出传票。\n\n11 月 12 日，黄仁勋辞去 CEO 职务。\n\n这条记录说明国会压力在辞职前就已经升级。它不能证明辞职是“被逼的”，但能证明黄仁勋面对的不是一场普通公关危机。',
    quote: '“I’m prepared to subpoena him.” — Rep. Brian Mast',
    tags: ['第一幕', '众议院', '传票', '辞职'],
    stamp: 'SUBPOENA THREAT',
    critical: false
  },
  {
    id: 'ALICE_LEFT',
    title: 'Alice Huang 离开了 Megaspeed',
    en: 'ALICE LEAVES MEGASPEED',
    kind: 'document',
    date: '2025-08',
    source: 'Megaspeed statement / BSS News',
    color: '#d98b3a',
    summary: 'Megaspeed 表示，Alice Huang 已于 2025 年 8 月离开公司。这削弱了“她仍在公司内部操作”的推断，但没有回答她之前做了什么。',
    detail:
      'Megaspeed 表示，Alice Huang 已于 2025 年 8 月离开公司。\n\n她离开的时间点，早于 NVIDIA 停止与 Megaspeed 的销售，也早于美国政府的黑名单。\n\n这条证据可以反驳“她一直在公司内部指挥转运”的简单叙事，但不能证明她在任职期间没有参与任何不当行为。',
    quote: '“Alice Huang left the firm in August 2025.” — Megaspeed',
    tags: ['第二幕', 'Megaspeed', '离职', '背景'],
    stamp: 'AUG 2025',
    critical: false
  },
  {
    id: 'Q3_REVENUE',
    title: '1040 亿美元的季度',
    en: 'THE $104 BILLION QUARTER',
    kind: 'financial',
    date: '2026',
    source: 'Financial Times / public reporting',
    color: '#2e9e6b',
    summary: 'NVIDIA 季度收入达到 1040 亿美元，市值接近 4 万亿美元。公司规模本身不是罪，但它解释了为什么一场听证会能让全球市场紧张。',
    detail:
      'NVIDIA 的季度收入达到 1040 亿美元，市值接近 4 万亿美元。它是全球 AI 基础设施的核心供应商。\n\n这个数字在听证会上有两层含义：\n\n第一，NVIDIA 太大，不能用“一家普通公司”的标准来审查。\n\n第二，NVIDIA 太重要，不能因为一场政治风暴就被摧毁。\n\n黄仁勋的整个辩护策略，都建立在这两层含义之间。',
    quote: '“NVIDIA is a very important company.” — Donald Trump',
    tags: ['背景', '市值', '收入', '影响力'],
    stamp: '$104B / QUARTER',
    critical: false
  }
];

export const EVIDENCE_BY_ID = Object.fromEntries(EVIDENCE.map((e) => [e.id, e]));

/* ------------------------------------------------------------------ */
/* MODES & DIFFICULTY                                                  */
/* ------------------------------------------------------------------ */

export const MODES = {
  senator: {
    id: 'senator',
    title: '参议员',
    en: 'THE QUESTIONER',
    tagline: '你有五分钟，和一个只会说“我不记得”的证人。',
    description:
      '你是参议院银行委员会的一员。黄仁勋坐在证人席上，全国直播。用追问拆掉他的防线，用证物证明他在关键问题上前后矛盾。',
    hpLabel: '质询威信',
    opponentLabel: '证人防线',
    winLabel: '委员会威信',
    color: '#3d6db5',
    icon: 'gavel'
  },
  jensen: {
    id: 'jensen',
    title: '黄仁勋',
    en: 'THE WITNESS',
    tagline: '你没有律师，只有一件皮夹克和满屋子的证物。',
    description:
      '你是黄仁勋。个人丑闻、芯片走私、复职交易——三场指控同时压过来。你必须在听证会上为自己辩护，用证据把“有罪叙事”拆成“合理怀疑”。',
    hpLabel: '公众信任',
    opponentLabel: '委员会攻势',
    winLabel: '证词可信度',
    color: '#76b900',
    icon: 'chip'
  }
};

export const DIFFICULTIES = {
  rehearsal: {
    id: 'rehearsal',
    label: '排练室',
    en: 'REHEARSAL',
    hp: 6,
    penalty: 1,
    hintPenalty: 0,
    desc: '6 点信誉，提示免费。适合先把剧情看一遍。'
  },
  live: {
    id: 'live',
    label: '全国直播',
    en: 'LIVE',
    hp: 5,
    penalty: 1,
    hintPenalty: 15,
    desc: '5 点信誉，标准难度。每一次错误都会被剪进晚间新闻。'
  },
  historic: {
    id: 'historic',
    label: '历史级',
    en: 'HISTORIC',
    hp: 4,
    penalty: 2,
    hintPenalty: 25,
    desc: '4 点信誉，错误扣 2 点。这是会被写进教科书的一天。'
  }
};

/* ------------------------------------------------------------------ */
/* ACTS                                                                */
/* ------------------------------------------------------------------ */

const S1 = {
  id: 's1',
  act: 1,
  title: '记忆障碍',
  en: 'THE MEMORY DEFENSE',
  theme: '私生活、设备与安全许可',
  witness: 'jensen',
  chair: 'scott',
  targetIndex: 2,
  targetKeywords: ['设备', '手机', '电脑', '监督', '接触'],
  breakEvidence: 'DEVICES',
  secondaryEvidence: 'SEC_FORM',
  focus: '黄仁勋说“I do not believe so”，闭门记录说他在上海睡着时设备在房间里',
  objective: '找出与“I do not believe so”直接矛盾的证物',
  location: 'Hart Senate Office Building, Room 216',
  intro: [
    { speaker: 'scott', text: 'The committee will come to order. 今天，我们不是来审判一个人的婚姻。我们是在审查：一家掌握美国 AI 命脉的公司，是否把国家安全交给了运气。' },
    { speaker: 'warren', text: 'Mr. Huang，你管理着全球最重要的芯片公司。你说你的私生活与公司无关。那我们先从最具体的东西开始——你的手机和电脑。' },
    { speaker: 'jensen', text: 'Ranking Member，我承认我在个人生活上犯了严重错误。但我从未把 NVIDIA 的机密、客户信息或美国的技术优势交给任何人。' },
    { speaker: 'kennedy', text: '那是个很漂亮的开场白。现在，让我们看看记录是不是也这么漂亮。' },
    { speaker: 'jensen', text: '我准备好了。' }
  ],
  facts: `第一幕的核心矛盾：黄仁勋在 12/3 参议院听证会上说，他不认为 Alice Huang 曾在无人监督下接触他的手机或电脑（“I do not believe so.”）；12/4 公布的众议院闭门记录里，被追问是否曾在有她、且设备在场的房间里睡着时，他说相信 2024 年在上海发生过。黄后来承认他“需要更小心”，并把手机和电脑交给了公司。
安全许可：黄仁勋在听证会上承认，律师告诉他不需要披露与 Alice Huang 的关系。参议员 Cortez Masto 追问：“所以你的律师告诉你，你不需要遵守安全许可的披露义务，对吗？”黄回答：“My attorneys gave me that advice, ma'am.”
闭门记录：近 12 小时问询，138 次“I do not recall”、122 次“I don't know”。调查员问：“Mr. Huang, do you have a memory disorder?”
黄仁勋的立场：个人错误不等于国家安全损害；他从未提供敏感信息；设备问题是记忆、场合与措辞的差异。`,
  fallback: {
    scene: '黄仁勋举起右手。闪光灯连成一片。书记员把厚厚一叠闭门记录放在桌上。',
    statements: [
      {
        id: 1,
        text: '我承认，我在个人生活上犯了严重错误。但这是我的私事，与 NVIDIA 的经营无关。',
        tone: '沉稳',
        press: '黄先生，你说与经营无关。那 Alice Huang 为什么能出现在 NVIDIA 的客户晚宴上？',
        response: '她是 Megaspeed 的高管。我们是在台北的客户活动上认识的。我从未向她提供任何敏感信息。'
      },
      {
        id: 2,
        text: '我向公司和政府披露了这段关系。我履行了安全许可下的所有义务。',
        tone: '防御',
        press: '你向政府披露了？在哪个表格、哪一栏？',
        response: '我的律师告诉我，我不需要披露。我遵从了他们的建议。'
      },
      {
        id: 3,
        text: '我不认为 Alice 曾在无人监督的情况下接触我的手机或电脑。NVIDIA 的机密没有风险。',
        tone: '确信',
        press: '你在闭门访谈里也是这么说的吗？',
        response: '闭门访谈……我回答了 11 个小时。我不可能记得每一句话。'
      },
      {
        id: 4,
        text: '我今天记不清一些细节，是因为时间久远，不是因为我在回避。',
        tone: '疲惫',
        press: '138 次“不记得”，也是因为时间久远？',
        response: '11 个小时，138 次。你们把同一个问题问了 138 遍。'
      }
    ],
    breakLine: '等等……Mast 主席说的是……设备被留在她身边。我……我需要更正记录。',
    wrongReactions: [
      '这不是矛盾，黄先生。这只是你的另一段回忆。',
      '证物不对。你在浪费委员会的时间。',
      '你想用一份文件掩盖另一份文件？'
    ],
    hint: '第 3 条证词说“从未无人监督”。众议院那边的闭门记录，似乎不是这么写的。',
    aftermath: [
      { speaker: 'jensen', text: '我需要更正。2024 年在上海，我曾在有她、且设备在场的房间里睡着。我没有证据表明她查看过任何东西。' },
      { speaker: 'scott', text: 'The record will show that the witness’s account has changed. 委员会将继续。' },
      { speaker: 'warren', text: '我要求把众议院的闭门记录全文列入本次听证记录。' }
    ]
  },
  outro: [
    { speaker: 'kennedy', text: '好吧。至少你的设备比你的婚姻诚实。' },
    { speaker: 'jensen', text: 'Senator，我的个人生活不是贵委员会的管辖范围。' },
    { speaker: 'kennedy', text: '你的设备也不是。可它们现在都在这儿。' }
  ]
};

const S2 = {
  id: 's2',
  act: 2,
  title: '新加坡的影子',
  en: 'THE SINGAPORE SHADOW',
  theme: '出口管制、转运与 Megaspeed',
  witness: 'jensen',
  chair: 'scott',
  targetIndex: 1,
  targetKeywords: ['新加坡', '收入', '需求', 'Megaspeed', '小客户', '客户'],
  breakEvidence: 'SINGAPORE_REVENUE',
  secondaryEvidence: 'MEGASPEED_CUTOFF',
  focus: '黄仁勋说新加坡收入是真实区域需求，Megaspeed 只是小客户',
  objective: '找出与“真实需求”说法矛盾的财务证物',
  location: 'Hart Senate Office Building, Room 216',
  intro: [
    { speaker: 'scott', text: 'The committee will come to order. 我们进入第二项：出口管制。这不是关于一家公司喜不喜欢中国，而是关于美国的芯片去了哪里。' },
    { speaker: 'banks', text: 'Mr. Huang，你的芯片正在流入中国。不是比喻。是物理上的流入。而你坐在这里，告诉我们你遵守了每一条规则。' },
    { speaker: 'jensen', text: 'Senator，我们遵守所有适用的出口管制。我们不会把芯片卖给中国军事最终用户。' },
    { speaker: 'rounds', text: 'Help me understand the timeline. 你什么时候第一次知道，有芯片被转运？' },
    { speaker: 'jensen', text: '大约在 2025 年，在所有那些调查期间。Regretfully, I do believe that computers are being smuggled with our chips in it.' }
  ],
  facts: `第二幕的核心矛盾：黄仁勋称新加坡收入反映真实的区域需求，Megaspeed 只是“众多客户中的一个小客户”。但据 FT 与 DigitalToday 报道，NVIDIA 曾将约 22% 的季度收入开票到新加坡（约 78 亿美元），而新加坡本地的 AI 算力需求远低于这个数字。NVIDIA 在阻断 Megaspeed 后停止披露新加坡收入细分，季度总收入达 1040 亿美元。
Megaspeed：黄仁勋说 NVIDIA 在 2024 年就调查了 Megaspeed，派人去数据中心，对方不愿让他们检查机箱。公开报道称 NVIDIA 随后停止销售，特朗普政府后来把 Megaspeed 列入黑名单。
黄仁勋的自认：“Regretfully, I do believe that computers are being smuggled with our chips in it.” 他承认知道有走私，但坚称公司没有参与。
黄仁勋的立场：新加坡是区域结算枢纽；Megaspeed 只是客户；NVIDIA 主动调查并切断；走私是个别犯罪，不是系统性问题。`,
  fallback: {
    scene: '大屏幕上投出 NVIDIA 的季度收入地图。新加坡的色块异常明亮。',
    statements: [
      {
        id: 1,
        text: 'NVIDIA 严格遵守美国出口管制。我们没有一颗芯片被批准卖给中国军事最终用户。',
        tone: '官方',
        press: '那被转运到中国的芯片，是怎么绕过你的合规系统的？',
        response: '我们不是执法机构。我们做尽职调查，但犯罪分子会伪造文件、拆改标签。'
      },
      {
        id: 2,
        text: '新加坡的收入反映真实的区域需求。Megaspeed 只是众多客户中的一个小客户。',
        tone: '确信',
        press: '22% 的季度收入开票到新加坡。新加坡有多少 AI 算力？',
        response: '新加坡是区域枢纽。客户在那里采购，然后部署到各地。这是正常的商业安排。'
      },
      {
        id: 3,
        text: '我们在 2024 年就调查了 Megaspeed，并主动向政府报告。',
        tone: '防御',
        press: '你们调查了 Megaspeed，然后呢？继续卖？',
        response: '我们发现他们不愿意让我们检查机箱。我们后来停止了销售。'
      },
      {
        id: 4,
        text: '就算有个别芯片被走私，那也是犯罪分子的行为，不是 NVIDIA 的系统性问题。',
        tone: '克制',
        press: '个别？你的季度收入是 1040 亿美元。你是在说，这个体量里的“个别”不严重？',
        response: '每一颗被走私的芯片都是严重的。但我们不能为犯罪者的行为负责。'
      }
    ],
    breakLine: '新加坡……是开票地。很多客户在那里结算。但收入确实……不完全是新加坡本地的算力。',
    wrongReactions: [
      '这只能证明我们卖了很多芯片。卖芯片不犯法，Mr. Huang。',
      '你在用合规手册回答一个关于账本的问题。',
      '这不是矛盾，这是你的公关材料。'
    ],
    hint: '第 2 条说“真实需求、小客户”。去看看财报里新加坡的占比，再看看新加坡本地的算力。',
    aftermath: [
      { speaker: 'banks', text: '所以新加坡只是一个开票地址。这就是你说的“真实需求”？' },
      { speaker: 'jensen', text: '它是一个区域结算中心。这不代表芯片被转运。' },
      { speaker: 'ricketts', text: '我已经要求调取所有 Megaspeed 的发票和最终用户证明。记录会告诉我们答案。' }
    ]
  },
  outro: [
    { speaker: 'rounds', text: 'So the sequence is: 你先知道有走私，然后才去查 Megaspeed。这个顺序，对 NVIDIA 来说很贵。' },
    { speaker: 'jensen', text: '我们行动了。也许不够快，但我们行动了。' },
    { speaker: 'banks', text: '太慢，也是一种选择。' }
  ]
};

const S3 = {
  id: 's3',
  act: 3,
  title: '复职的交易',
  en: 'THE COMEBACK DEAL',
  theme: '辞职、特朗普施压与董事会反转',
  witness: 'jensen',
  chair: 'scott',
  targetIndex: 2,
  targetKeywords: ['董事会', '独立', '回来', '复职', '白宫', '总统', '六天'],
  breakEvidence: 'BOARD_REVERSAL',
  secondaryEvidence: 'RESIGN_LETTER',
  focus: '黄仁勋说董事会是独立决定让他回来，白宫没有干预',
  objective: '找出与“独立决定”矛盾的时间线证物',
  location: 'Hart Senate Office Building, Room 216',
  intro: [
    { speaker: 'scott', text: '最后一项：你辞职和复职的经过。Mr. Huang，这不是关于你的婚姻，而是关于一家美国旗舰公司的 CEO 是怎么被换掉的。' },
    { speaker: 'warren', text: 'This is where the money meets the politics. 11 月 12 日你辞职。11 月 22 日总统发帖。11 月 23 日你回来了。中间发生了什么？' },
    { speaker: 'jensen', text: '我辞职是自愿的。我回来，是因为董事会认为公司需要稳定。我没有和总统做交易。' },
    { speaker: 'kennedy', text: 'And came back on a white horse. 顺便问一句，那匹马是总统送的吗？' },
    { speaker: 'jensen', text: 'Senator，这一点都不好笑。' }
  ],
  facts: `第三幕的核心矛盾：黄仁勋称董事会是在独立评估后让他回来，白宫没有干预。但时间线显示：11 月 17 日，董事会主席 Harvey Jones 在财报电话会上说董事会“does not intend to reinstate”黄仁勋；11 月 22 日，特朗普在 Truth Social 公开希望董事会重新聘用黄；11 月 23 日，董事会宣布黄“effective immediately”复职。六天，一次公开施压，一次 180 度反转。
黄仁勋 11 月 17 日的公开声明：“If the Board of Directors decides that my return is in the best interest of our shareholders, our employees, the company, and America, I would be honored to answer these calls and return as CEO.”
特朗普后来对 CNBC 称自己与董事会“made the deal”；他还称黄是芯片界的“Babe Ruth”，说“I saw nothing criminal”。
黄仁勋的立场：辞职是自愿的；没有请求特朗普帮忙；董事会独立决定；私生活不影响国家安全。`,
  fallback: {
    scene: '屏幕上并排出现两条推文和一张董事会声明。日期用红色标出。',
    statements: [
      {
        id: 1,
        text: '我辞职是自愿的。没有人逼我。',
        tone: '平静',
        press: '11 月 10 日，Mast 主席威胁传票。11 月 12 日，你辞职。这是巧合？',
        response: '国会可以发传票，我也可以辞职。两件事没有因果关系。'
      },
      {
        id: 2,
        text: '我从未请求特朗普总统帮我复职。我们只谈了国家安全和 AI。',
        tone: '防御',
        press: '你 11 月 17 日的声明说，如果董事会需要你，你“荣幸地”回去。这叫没请求？',
        response: '那是公开声明。我没有私下游说总统。'
      },
      {
        id: 3,
        text: '董事会是在独立评估后，认为我最适合带领 NVIDIA，才让我回来的。',
        tone: '确信',
        press: '11 月 17 日到 11 月 23 日，六天。董事会先说不打算让你回来，然后 180 度反转。发生了什么？',
        response: '董事会和我谈了很久。市场需要稳定。这是他们的独立判断。'
      },
      {
        id: 4,
        text: '我的私生活没有影响公司治理，也没有影响美国的国家安全。',
        tone: '克制',
        press: '一个与中国情报怀疑对象有亲密关系、不确定自己是否仍有安全许可的 CEO，真的不影响国家安全？',
        response: '我没有向任何人提供机密。我的私生活是我的私生活。'
      }
    ],
    breakLine: '董事会……11 月 17 日确实说过不打算让我回来。但 11 月 23 日的决定，是基于公司利益的独立判断。',
    wrongReactions: [
      '这不矛盾，Mr. Huang。这只是你的一面之词。',
      '你在用董事会的声明，证明董事会没有受压力。',
      '证物不对。下一次，带一份能说话的记录。'
    ],
    hint: '第 3 条说“独立评估”。看看 11 月 17 日和 11 月 23 日之间，谁发了什么。',
    aftermath: [
      { speaker: 'warren', text: '六天。一条 Truth Social。一次 180 度反转。你把这叫作“独立”。' },
      { speaker: 'jensen', text: '我无法控制总统说什么。我只能控制我自己做什么。' },
      { speaker: 'ricketts', text: 'I don’t believe a single word. 但我相信时间线。时间线不会撒谎。' }
    ]
  },
  outro: [
    { speaker: 'scott', text: 'The record will show that the board’s position changed six days after the President’s public statement. 委员会将把这个问题留给公众判断。' },
    { speaker: 'jensen', text: 'Chairman，我只想说：NVIDIA 的芯片、NVIDIA 的员工、NVIDIA 的技术，都属于美国。' },
    { speaker: 'kennedy', text: 'That’s a nice closing line. 可惜听证会不是 GTC。' }
  ]
};

const J1 = {
  id: 'j1',
  act: 1,
  title: '猎巫',
  en: 'THE WITCH HUNT',
  theme: '“你早就知道她是间谍”',
  witness: 'kennedy',
  accuser: 'kennedy',
  chair: 'scott',
  targetIndex: 1,
  targetKeywords: ['早就知道', '间谍', '知道', '情报', '2025'],
  breakEvidence: 'INTEL_TIMELINE',
  secondaryEvidence: 'COMPUTEX_PHOTO',
  focus: 'Kennedy 指控黄仁勋“早就知道 Alice Huang 是间谍”',
  objective: '用情报时间线证明“知道”与“被怀疑”不是一回事',
  location: 'Hart Senate Office Building, Room 216',
  intro: [
    { speaker: 'scott', text: 'Mr. Huang，委员会允许你对质询中的指控作出回应。请记住，你仍在宣誓之下。' },
    { speaker: 'kennedy', text: 'I’m going to make this simple, son. 你认识她。你隐瞒了她。你让她靠近你的设备。现在你想让我们相信，你是这场间谍故事里唯一的无辜者。' },
    { speaker: 'jensen', text: 'Senator，我犯了个人错误。但我不知道她是间谍，也没有给她任何机密。' },
    { speaker: 'kennedy', text: 'That’s what we’re going to test. 你别急，我们有一条很长的时间线。' }
  ],
  facts: `Jensen 模式第一幕：参议员 John Kennedy 指控黄仁勋“早就知道 Alice Huang 是中国间谍，却继续让她接近自己和 NVIDIA”。黄仁勋的抗辩是：他直到 2026 年 10 月底媒体曝光后才知道情报界的怀疑；美国政府在 2025 年秋和 2026 年 5 月才向特朗普汇报；中国外交部否认间谍指控。
关键证据：INTEL_TIMELINE。它证明的是“美国政府内部何时知道”，不能证明黄仁勋“早就知道”。这是“合理怀疑”的核心。
黄仁勋承认：他认识 Alice Huang，没有披露关系，2024 年在上海曾在有她、且设备在场的房间里睡着。这些是事实，不能否认。他不能把“我应该更小心”说成“我早就知道她是间谍”。`,
  fallback: {
    scene: 'Kennedy 把一张放大的时间线图推到桌子中央。红笔圈出了 2025 年和 2026 年。',
    statements: [
      {
        id: 1,
        text: '你在 2024 年就认识 Alice Huang，却向美国政府隐瞒了这段关系。',
        tone: '慢条斯理',
        press: 'Senator，我认识她，不代表我知道她的情报身份。这两件事是一回事吗？',
        response: '在国家安全案件里，它们经常是一回事。你隐瞒了关系，这就是问题的开始。'
      },
      {
        id: 2,
        text: '你早就知道她为中国情报机构工作，却继续让她接近你和 NVIDIA。',
        tone: '笃定',
        press: '“早就知道”——具体是什么时候？哪份简报、哪个官员、哪一天告诉你的？',
        response: '你自己在闭门访谈里承认，2025 年就知道有调查。你还想狡辩？'
      },
      {
        id: 3,
        text: '你把手机和电脑留给她，NVIDIA 的机密任她取用。',
        tone: '加重',
        press: '“任她取用”——你有没有证据证明她查看过任何文件？',
        response: '我不需要证明她看了。你把门打开，就已经够了。'
      },
      {
        id: 4,
        text: '你今天在这里说“不记得”，只是为了逃避伪证罪。',
        tone: '冷笑',
        press: '138 次“不记得”是回避，还是你们把同一个问题问了 138 遍？',
        response: '11 个小时，138 次。你可以把这叫作耐心，也可以叫作心虚。'
      }
    ],
    breakLine: 'Well. 时间线说的是“美国政府知道”，不是你“知道”。这一点，算你赢。',
    wrongReactions: [
      'That’s not a contradiction. 那是你的另一个借口。',
      '你在用一张照片，回答一个关于情报的问题。',
      'Son，证物要能说话。这份文件只会替你说话。'
    ],
    hint: '第 2 条说“早就知道”。情报时间线里，美国政府第一次向总统汇报是什么时候？公开报道又是什么时候？',
    aftermath: [
      { speaker: 'kennedy', text: '好。也许你不是间谍。但你是个糟糕的丈夫，和一个更糟糕的证人。' },
      { speaker: 'jensen', text: '我不需要你评价我的婚姻，Senator。我只需要你评价证据。' },
      { speaker: 'scott', text: '议员，请注意措辞。证人，请注意你的语气。' }
    ]
  },
  outro: [
    { speaker: 'warren', text: '“应该知道”和“知道”是两回事。但这不代表你没有责任。' },
    { speaker: 'kennedy', text: '下一幕，我们聊聊你的芯片去了哪里。' }
  ]
};

const J2 = {
  id: 'j2',
  act: 2,
  title: '替罪羊',
  en: 'THE SCAPEGOAT',
  theme: '“NVIDIA 明知 Megaspeed 在转运”',
  witness: 'banks',
  accuser: 'banks',
  chair: 'scott',
  targetIndex: 1,
  targetKeywords: ['继续供货', '白手套', '明知', '切断', 'Megaspeed', '供货'],
  breakEvidence: 'MEGASPEED_CUTOFF',
  secondaryEvidence: 'SMUGGLING_QUOTE',
  focus: 'Banks 指控 NVIDIA 明知 Megaspeed 在转运，却继续供货',
  objective: '用断供与黑名单记录，反驳“继续供货”的指控',
  location: 'Hart Senate Office Building, Room 216',
  intro: [
    { speaker: 'scott', text: 'The committee will come to order. 第二幕，出口管制。' },
    { speaker: 'banks', text: 'Mr. Huang，你的芯片正在流入中国军队。而你在数钱。你管这叫“合规”？' },
    { speaker: 'jensen', text: 'Senator，我们切断了 Megaspeed。我们报告了政府。你可以说我们慢，但不能说我们什么都没做。' },
    { speaker: 'banks', text: 'We’ll see. 我有一份时间线，还有一份发票。' }
  ],
  facts: `Jensen 模式第二幕：参议员 Jim Banks 指控 NVIDIA 明知 Megaspeed 在转运芯片，却继续供货，把利润置于国家安全之上。
黄仁勋的抗辩：NVIDIA 在 2024 年调查 Megaspeed，派人去数据中心，对方拒绝检查机箱；随后 NVIDIA 停止销售，并向政府报告；特朗普政府后来将 Megaspeed 列入黑名单。
关键证据：MEGASPEED_CUTOFF。它不能证明 NVIDIA 完全无辜，但能直接反驳“继续供货”和“什么都没做”的指控。
注意：黄仁勋承认有芯片被走私（SMUGGLING_QUOTE）。他不能否认走私存在，只能否认公司知情并继续供货。`,
  fallback: {
    scene: 'Banks 把一张 Megaspeed 的发票拍在桌上。纸杯里的水晃了一下。',
    statements: [
      {
        id: 1,
        text: 'NVIDIA 的芯片正在流入中国军队，而你赚得盆满钵满。',
        tone: '强硬',
        press: 'Senator，每一颗被走私的芯片都是犯罪。但你能不能证明，NVIDIA 知道最终用户是中国军队？',
        response: '你的芯片到了他们手里。你是唯一能阻止这件事的人。'
      },
      {
        id: 2,
        text: 'Megaspeed 是 NVIDIA 的白手套。你们明知它在转运，却继续供货。',
        tone: '指控',
        press: '“继续供货”——你们知道我们是什么时候切断 Megaspeed 的吗？',
        response: '太晚了。等你们切断的时候，芯片已经在深圳了。'
      },
      {
        id: 3,
        text: 'NVIDIA 的调查只是做做样子，你们从未真正切断 Megaspeed。',
        tone: '冷笑',
        press: '从未切断？那为什么 Megaspeed 后来被列入黑名单，而 NVIDIA 停止了销售？',
        response: '黑名单是政府干的，不是你。你只是被抓住了。'
      },
      {
        id: 4,
        text: '你的公司把利润置于美国国家安全之上。',
        tone: '总结',
        press: '如果利润高于国家安全，我们为什么主动切断一个还在增长的客户？',
        response: '因为你知道风暴要来了。那不是良心，那是风险管理。'
      }
    ],
    breakLine: 'Okay. 你们切断了。但你们是在被调查之后才切断的。这不叫清白，这叫止损。',
    wrongReactions: [
      '这不是“继续供货”的反证。这只是你的一面之词。',
      '你在用合规手册回答一个关于发票的问题。',
      'Mr. Huang，证据不是 PPT。'
    ],
    hint: '第 2 条说“继续供货”。合规记录里，NVIDIA 是什么时候停止 Megaspeed 销售的？',
    aftermath: [
      { speaker: 'banks', text: '太慢，也是一种选择。' },
      { speaker: 'jensen', text: '是的。但选择切断，总比选择继续要好。' },
      { speaker: 'ricketts', text: '记录会说话。我会让书记员把每一张 Megaspeed 发票都调出来。' }
    ]
  },
  outro: [
    { speaker: 'rounds', text: 'So the sequence is: 调查、拒绝检查、切断、黑名单。这个顺序对你有利。' },
    { speaker: 'banks', text: '但顺序不能洗掉已经运出去的芯片。' }
  ]
};

const J3 = {
  id: 'j3',
  act: 3,
  title: '交易的艺术',
  en: 'THE ART OF THE DEAL',
  theme: '“25% 抽成换复职”',
  witness: 'warren',
  accuser: 'warren',
  chair: 'scott',
  targetIndex: 0,
  targetKeywords: ['25%', '抽成', '复职', '交易', '换取'],
  breakEvidence: 'H200_TIMELINE',
  secondaryEvidence: 'BOARD_REVERSAL',
  focus: 'Warren 指控黄仁勋用 25% 对华芯片抽成换取复职',
  objective: '用时间线证明 H200 政策早于丑闻近一年',
  location: 'Hart Senate Office Building, Room 216',
  intro: [
    { speaker: 'scott', text: 'The committee will come to order. 最后一幕。' },
    { speaker: 'warren', text: 'Mr. Huang，你把美国国家安全变成了一笔交易。25% 的对华芯片抽成，换你回到 CEO 的位子。这不是治理，这是腐败。' },
    { speaker: 'jensen', text: 'Ranking Member，25% 的政策是 2025 年 12 月宣布的。我辞职是 2026 年 11 月。你把两件相隔一年的事，硬说成一笔交易。' },
    { speaker: 'warren', text: '时间线可以撒谎，人也可以。Let’s see which one this committee believes.' }
  ],
  facts: `Jensen 模式第三幕：参议员 Elizabeth Warren 指控黄仁勋用 25% 的对华芯片抽成换取复职，把国家安全变成家族生意。
关键事实：2025 年 12 月 8 日，特朗普宣布允许 NVIDIA 向中国销售 H200，美国政府抽取 25%。黄仁勋 2026 年 11 月 12 日辞职，11 月 23 日复职。两者相隔近一年。
关键证据：H200_TIMELINE。它直接反驳“25% 抽成是复职的价钱”的时间线。但注意：时间线不能证明不存在任何非正式交易，只能证明 Warren 的因果叙事不成立。
黄仁勋承认：他与特朗普通过两次电话，副总统 Vance 一次；董事会在他复职前 6 天说“不打算让他回来”；特朗普公开施压。这些是事实，不能否认。`,
  fallback: {
    scene: 'Warren 把一张巨大的时间线图展开，横跨整个桌面。2025 和 2026 被一条红线连在一起。',
    statements: [
      {
        id: 1,
        text: '你给特朗普政府提供了 25% 的对华芯片抽成，换取你的复职。',
        tone: '锋利',
        press: 'Ranking Member，25% 的 H200 政策是哪一天宣布的？',
        response: '2025 年 12 月。但那不代表它不是交易的一部分。'
      },
      {
        id: 2,
        text: '你和特朗普总统通了两次电话，讨论了你的职位。',
        tone: '陈述',
        press: '我们通过电话。但你能不能指出，哪一次通话里，我用职位换了政策？',
        response: '你没有录音，我也没有。但美国人不是傻子。'
      },
      {
        id: 3,
        text: '董事会在特朗普公开施压后 24 小时内反转，这不是巧合。',
        tone: '加重',
        press: '24 小时？特朗普发帖是 11 月 22 日，董事会是 11 月 23 日。但在那之前，董事会已经说不打算让我回来。',
        response: '所以呢？你是在承认，一条帖子改变了一家万亿美元公司的 CEO？'
      },
      {
        id: 4,
        text: '你把美国国家安全变成了家族生意。',
        tone: '总结',
        press: '“家族生意”——我的家人没有从任何出口许可里拿过一分钱。',
        response: '你的公司拿到了许可，你的职位保住了。至于钱怎么流，我们会查。'
      }
    ],
    breakLine: 'Fine. 25% 是 2025 年 12 月。你辞职是 2026 年 11 月。时间线不支持我的因果叙事。但这不是无罪证明。',
    wrongReactions: [
      'That is not a contradiction. 那只是另一条时间线。',
      '你在用一张董事会声明，证明董事会没有压力。',
      'Mr. Huang，这不是 GTC。你不能用一张路线图回答所有问题。'
    ],
    hint: '第 1 条把 25% 抽成和复职捆在一起。去看看 H200 政策是哪一天宣布的，再看他哪一天辞职。',
    aftermath: [
      { speaker: 'warren', text: '时间线对不上，不代表没有交易。只代表你比我想的更会挑时间。' },
      { speaker: 'jensen', text: '或者，代表你真的没有证据。' },
      { speaker: 'scott', text: '记录将显示，证人否认存在交换条件。委员会将自行判断。' }
    ]
  },
  outro: [
    { speaker: 'kennedy', text: 'Well, that was fun. 现在，我们要决定的是：你到底是个糟糕的 CEO，还是个 criminal。' },
    { speaker: 'jensen', text: 'I’m neither, Senator. I’m the founder of a company that America needs.' }
  ]
};

export const ACTS = {
  senator: [S1, S2, S3],
  jensen: [J1, J2, J3]
};

/* ------------------------------------------------------------------ */
/* FINAL STRIKE & ENDINGS                                              */
/* ------------------------------------------------------------------ */

export const FINAL_STRIKE = {
  senator: {
    title: '最后的一击',
    en: 'THE FINAL STRIKE',
    question: '全场安静。主席敲槌：“证人可以作最后陈述。”\n\n你只有一次机会，把整场听证会串成一条不可辩驳的线。你选择哪份证物？',
    options: ['GENERAL_COUNSEL', 'SEC_FORM', 'SECOND_AFFAIR'],
    correct: 'GENERAL_COUNSEL',
    success: [
      { speaker: 'player', text: '黄先生，你说你向公司披露了一切。但 NVIDIA 的总法律顾问，在众议院给出的版本和你不一样。两份证词，只能有一份是真的。' },
      { speaker: 'jensen', text: 'Tim Teter 是我的律师。他代表公司，不代表我个人。' },
      { speaker: 'player', text: '那就让委员会看看，到底是你记错了，还是公司替你记错了。' },
      { speaker: 'scott', text: '书记员，把总法律顾问的闭门记录列入本次听证记录。' }
    ],
    failure: [
      { speaker: 'player', text: '你……你在个人关系上撒了谎。' },
      { speaker: 'jensen', text: '我承认我犯了个人错误。但这和国家安全无关。' },
      { speaker: 'scott', text: '议员，个人错误不能替代证据。委员会需要的是记录，不是道德判断。' }
    ]
  },
  jensen: {
    title: '最后的一击',
    en: 'THE FINAL STRIKE',
    question: '全场安静。主席敲槌：“黄先生，你可以作最后陈述。”\n\n你只有一次机会，守住你最后一条线：你没有向任何人提供敏感或机密信息。你选择哪份证物？',
    options: ['OPENING_STATEMENT', 'INTEL_TIMELINE', 'MEGASPEED_CUTOFF'],
    correct: 'OPENING_STATEMENT',
    success: [
      { speaker: 'player', text: 'Chairman，我的开场陈述只有一句话：我从未向 Alice Huang 提供任何敏感或机密信息。到今天为止，没有任何证物推翻这句话。' },
      { speaker: 'warren', text: '那是因为你把设备交出去了，Mr. Huang。' },
      { speaker: 'player', text: '也许。但“可能发生过”不是证据。你们可以继续调查，但不能用怀疑代替事实。' },
      { speaker: 'scott', text: 'The record will show that no exhibit today established a transfer of classified information. 委员会将在此基础上继续调查。' }
    ],
    failure: [
      { speaker: 'player', text: '我认识她，不代表我背叛了国家。' },
      { speaker: 'jensen', text: '（你意识到自己说了一句无法被证物支持的话。）' },
      { speaker: 'scott', text: 'Mr. Huang，这不是证物。这是你的感受。委员会需要事实。' }
    ]
  }
};

export const ENDINGS = {
  senator: {
    S: {
      rank: 'S',
      title: '直播事故',
      headline: 'NVIDIA CEO 在直播中改口：委员会拿到关键证据',
      body: '你把总法律顾问的证词、闭门记录和设备问题串成了一条线。黄仁勋保住了 CEO 的位置，但保不住“完全配合”的叙事。收盘后 NVIDIA 股价下跌 4.7%，委员会宣布扩大调查，并传唤商务部长 Lutnick。你成了当晚所有晚间新闻的开场。',
      tone: 'win'
    },
    A: {
      rank: 'A',
      title: '惨胜',
      headline: '听证会结束，NVIDIA 承诺交出设备与记录',
      body: '你击穿了证人的核心防线，但委员会没能建立完整的伪证链条。黄仁勋在离开时没有回答记者提问。NVIDIA 宣布将把相关设备交给独立第三方审查，并暂停部分对华销售。这是一场政治胜利，但不是法律胜利。',
      tone: 'win'
    },
    B: {
      rank: 'B',
      title: '各说各话',
      headline: '六小时听证会结束，两党都说自己赢了',
      body: '你让证人承认了几处不一致，但没有拿到决定性证据。委员会两党各自发布新闻稿，NVIDIA 股价小幅反弹。黄仁勋继续担任 CEO。真相还在服务器里，而服务器已经被公司收走。',
      tone: 'neutral'
    },
    C: {
      rank: 'C',
      title: '证人反杀',
      headline: '黄仁勋在听证会上反击：“你们没有证据”',
      body: '你连续出示了错误的证物，证人抓住了你的破绽。黄仁勋在总结陈词中把自己塑造成政治迫害的受害者，NVIDIA 股价盘后上涨 6%。委员会的信誉受损，你被迫在镜头前解释为什么会问出那些问题。',
      tone: 'lose'
    }
  },
  jensen: {
    S: {
      rank: 'S',
      title: '合理怀疑',
      headline: '黄仁勋保住 CEO：没有证物证明机密泄露',
      body: '你把三场指控逐一拆成“怀疑”与“证据”的区别。委员会没能建立伪证链条，也没能证明你泄露机密。你走出 Hart 大楼时，支持者高喊你的名字。NVIDIA 股价盘后上涨 7%。但你知道，这场风暴没有结束——它只是暂时没有找到你。',
      tone: 'win'
    },
    A: {
      rank: 'A',
      title: '惨胜',
      headline: '黄仁勋完成作证，NVIDIA 同意独立审查',
      body: '你守住了“没有泄露机密”这条线，但被迫承认设备管理失误、关系披露不完整，以及董事会的六天反转。NVIDIA 宣布接受独立审查，并交出部分记录。你保住了公司，但没有保住清白的名声。',
      tone: 'win'
    },
    B: {
      rank: 'B',
      title: '活着走出国会',
      headline: '听证会结束，黄仁勋将继续领导 NVIDIA',
      body: '你没有输掉 CEO 的位置，也没有赢得公众的信任。委员会两党都表示“调查将继续”。你走出大楼时，记者问你是否后悔。你停顿了两秒，说：“I take full responsibility.” 没有人知道这句话到底意味着什么。',
      tone: 'neutral'
    },
    C: {
      rank: 'C',
      title: '伪证的阴影',
      headline: '委员会要求司法部审查黄仁勋证词',
      body: '你在关键问题上前后矛盾，委员会将你的证词转交司法部审查。NVIDIA 董事会召开紧急会议。你仍然是 CEO，但每一次出庭、每一份文件、每一句“我不记得”，都会跟着你。你输掉的不是这场听证会，是下一场。',
      tone: 'lose'
    }
  }
};
