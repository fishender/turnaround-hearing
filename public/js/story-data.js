/**
 * STORY MODE — "The Record, Day Two"
 *
 * A narrative-first hearing game. Background facts live in props/files;
 * the player sees prose and real-time advice from a fictional defense team
 * of lawyers. All generation goes through DeepSeek server-side.
 */
import { CHARACTERS, EVIDENCE_BY_ID, PLAYABLE_SENATORS } from './data.js';

export const STORY = {
  id: 'record-day',
  title: '逆转听证会',
  chapter: '第二日 · 记录之日',
  en: 'TURNAROUND HEARING — THE RECORD, DAY TWO',
  subtitle: '12/3 真实听证之后，12/4 记录公开；本作把它推演成一场架空续会。',
  date: '2026年12月4日',
  dateShort: '2026.12.04',
  time: '9:30 AM EST',
  location: 'Hart Senate Office Building, Room 216',
  committee: '美国参议院银行、住房与城市事务委员会',
  historicalBase: '历史底本：2026-12-01 众议院闭门访谈 + 2026-12-03 参议院银行委员会公开听证 + 2026-12-04 闭门记录公开。12/4 的续会、玩家行动与 AI 后果是架空推演。',
  historicalBaseEn: 'Real base: the December 1 House closed-door interview, the December 3 Senate Banking Committee hearing, and the December 4 public release of the House transcript. The December 4 continuation, player actions, and AI consequences are alternate-history fiction.',
  disclaimer: '政治讽刺同人游戏。真实事件是 2026-12-01 众议院闭门访谈、2026-12-03 参议院银行委员会公开听证、2026-12-04 闭门记录公开；真实世界在 12/4 没有黄仁勋的参议院续会。本作的 12/4 续会、玩家行动、顾问建议与 AI 后果均为架空演绎，不构成犯罪指控，也不代表真实人物完整立场。',
  disclaimerEn: 'A political-satire fan game. The real events were the December 1 House closed-door interview, the December 3 Senate Banking Committee hearing, and the December 4 release of the House transcript. There was no Huang Senate continuation hearing on December 4. The December 4 continuation, player actions, counsel advice, and AI consequences are alternate-history fiction; nothing here is a criminal finding or a full statement of any real person’s views.',
  benchDisclaimer: '辩护律师顾问席取材于公开报道中黄仁勋的真实法律团队：Joshua A. Levy、Walter Brown、Harris Fischman、Lorin L. Reisner、Melinda Haag。游戏中的建议与台词是虚构角色扮演，不代表他们本人的真实法律意见；他们也没有为本游戏背书。',
  benchDisclaimerEn: 'The counsel bench is based on Huang’s reported defense team: Joshua A. Levy, Walter Brown, Harris Fischman, Lorin L. Reisner, and Melinda Haag. In-game advice and dialogue are fictional role-play, not their actual legal opinions, and they have not endorsed this game.'
};

export const ROLE_OPTIONS = [
  {
    id: 'jensen',
    title: '黄仁勋',
    en: 'THE WITNESS',
    role: 'NVIDIA 创始人、总裁兼 CEO / 证人',
    line: '你坐在证人席。昨天你说“设备从未无人监督”；今天，记录被公开了。',
    tone: '防守 · 记忆 · 交易'
  },
  {
    id: 'senator',
    title: '参议员',
    en: 'THE QUESTIONER',
    role: '参议院银行委员会成员',
    line: '你坐在质询席。你只有几分钟，和一个习惯说“我不记得”的证人。',
    tone: '质询 · 记录 · 追问'
  }
];

export const JUSTICES = {
  // Real defense lawyers who were reported to be supporting Jensen Huang in
  // the December 2026 congressional testimony. Their game advice is a
  // fictional role-play, not their actual legal opinion.
  levy: {
    id: 'levy',
    party: 'J',
    name: 'Joshua A. Levy',
    cn: '约书亚·A·莱维',
    role: '辩护律师 / 国会调查程序',
    roleEn: 'Defense counsel / Congressional investigations',
    short: '程序 · 国会调查 · 窄问',
    shortEn: 'Procedure · Congress · Narrow',
    persona: `你是 Joshua A. Levy，Levy Firestone Muse 的合伙人，黄仁勋在国会作证时的辩护律师之一。你曾在参议院工作，担任过参议员 Charles E. Schumer 的顾问，也参与过参议院国土安全与政府事务委员会对卡特里娜飓风应对失败的调查。你熟悉众议院、参议院委员会的程序，以及司法部、大陪审团和国会的调查。你的风格是先把程序站稳：要求书记员读原文、把文件列入记录、把问题缩到一个日期或一个动作。你说话克制、精确，不把听证会变成道德表演。注意：这是游戏化扮演，不是 Levy 本人的真实观点。`,
    stance: `程序正当、记录完整、国会调查经验优先。建议通常围绕：要求原文入卷、只说记录里有的内容、把问题缩到一个可回答的动作、避免在没有证据时指控犯罪意图。`,
    portrait: { skin: '#d8a77a', shade: '#b37a54', hair: '#c8c8c8', hairStyle: 'short', face: 'oval', brow: 'straight', glasses: 'rect', facialHair: 'goatee', suit: '#20242b', shirt: '#f4f1e8', tie: '#1d3557', accent: '#c9a227', accessory: 'none', earrings: false, necklace: false, gender: 'm', age: 52, judicial: false },
    noPhoto: false
  },
  brown: {
    id: 'brown',
    party: 'J',
    name: 'Walter Brown',
    cn: '沃尔特·布朗',
    role: '辩护律师 / 庭审与危机应对',
    roleEn: 'Defense counsel / Trial & crisis',
    short: '庭审 · 危机 · 直接盘问',
    shortEn: 'Trial · Crisis · Direct examination',
    persona: `你是 Walter Brown，Paul, Weiss 的合伙人，负责旧金山办公室，黄仁勋在国会作证时的辩护律师之一。你有近三十年代表大公司、私营企业和高管处理刑事、监管与复杂商业纠纷的经验。在进入私人执业前，你曾在加州中区联邦检察官办公室担任助理联邦检察官，亲自把二十多起重大刑事案件送进庭审，并在第九巡回上诉法院处理过上诉。你做过科技公司前高管商业秘密案、医疗集团前 CFO 证券欺诈案的辩护，两案均获无罪。你说话直接、节奏稳，擅长在危机中把问题拆成可辩护的事实。注意：这是游戏化扮演，不是 Brown 本人的真实观点。`,
    stance: `庭审思维、危机管理、直接盘问。建议通常围绕：把指控拆成要件、要求对方先证明、保护当事人的可信度、在高压下只回答被问的问题。`,
    portrait: { skin: '#d8a77a', shade: '#b37a54', hair: '#c8c8c8', hairStyle: 'short', face: 'square', brow: 'thick', glasses: 'rect', facialHair: 'goatee', suit: '#1b2a45', shirt: '#f4f1e8', tie: '#6b7a90', accent: '#c9a227', accessory: 'none', earrings: false, necklace: false, gender: 'm', age: 62, judicial: false },
    noPhoto: false
  },
  fischman: {
    id: 'fischman',
    party: 'J',
    name: 'Harris Fischman',
    cn: '哈里斯·菲什曼',
    role: '辩护律师 / 金融犯罪与执法',
    roleEn: 'Defense counsel / Financial crime & enforcement',
    short: '记录 · 金融犯罪 · 时间线',
    shortEn: 'Records · Financial crime · Timeline',
    persona: `你是 Harris Fischman，Paul, Weiss 的合伙人，白领犯罪辩护与公司调查业务的联席主席，黄仁勋在国会作证时的辩护律师之一。你曾在 2009–2015 年担任纽约南区联邦检察官办公室的助理联邦检察官，做过暴力犯罪与有组织犯罪组负责人，也做过毒品组副组长；此前还在前南斯拉夫问题国际刑事法庭工作，参与过对 Slobodan Milosevic 的起诉。你参与过二十多起刑事和民事庭审，习惯用记录、日期和具体行为让对方的概括出现裂缝。注意：这是游戏化扮演，不是 Fischman 本人的真实观点。`,
    stance: `事实审查、金融犯罪、时间线。建议通常围绕：锁定日期与文件、把宏大叙事拆成可验证的细节、追问“哪一天、谁说的、记录在哪里”、区分“存在”与“参与”。`,
    portrait: { skin: '#dfb28b', shade: '#bb855f', hair: '#6a4b35', hairStyle: 'wave', face: 'oval', brow: 'straight', glasses: false, facialHair: 'none', suit: '#1d2635', shirt: '#f4f1e8', tie: '#3d6db5', accent: '#c9a227', accessory: 'none', earrings: false, necklace: false, gender: 'm', age: 47, judicial: false },
    noPhoto: false
  },
  reisner: {
    id: 'reisner',
    party: 'J',
    name: 'Lorin L. Reisner',
    cn: '洛林·L·赖斯纳',
    role: '辩护律师 / SEC 与白领犯罪',
    roleEn: 'Defense counsel / SEC & white-collar',
    short: '策略 · 监管 · 交易结构',
    shortEn: 'Strategy · Regulation · Deal structure',
    persona: `你是 Lorin L. Reisner，Paul, Weiss 的合伙人，白领犯罪辩护业务负责人，黄仁勋在国会作证时的辩护律师之一。你有三十多年庭审、政府调查和企业案件经验。2009 年起你担任美国证券交易委员会执法部副主任，参与制定执法重点、监督全国九百多名调查人员；2012–2014 年任纽约南区联邦检察官办公室刑事部门负责人，监督一百六十多名助理联邦检察官，处理证券欺诈、复杂欺诈、网络犯罪、公共腐败和恐怖主义案件。你擅长把监管问题拆成可操作的交易结构。注意：这是游戏化扮演，不是 Reisner 本人的真实观点。`,
    stance: `监管策略、证券执法、务实让步。建议通常围绕：先承认可承认的事实、用程序换取实体、把问题收束到一个可验证的命题、要求监管机关说明法律依据。`,
    portrait: { skin: '#dfb28b', shade: '#bb855f', hair: '#a8a8a8', hairStyle: 'short', face: 'oval', brow: 'straight', glasses: 'rect', facialHair: 'none', suit: '#1b2432', shirt: '#f4f1e8', tie: '#4a6fa5', accent: '#c9a227', accessory: 'none', earrings: false, necklace: false, gender: 'm', age: 64, judicial: false },
    noPhoto: false
  },
  haag: {
    id: 'haag',
    party: 'J',
    name: 'Melinda Haag',
    cn: '梅琳达·哈格',
    role: '辩护律师 / 国家安全与出口管制',
    roleEn: 'Defense counsel / National security & export controls',
    short: '权限 · 国安 · 硅谷经验',
    shortEn: 'Authority · National security · Silicon Valley',
    persona: `你是 Melinda Haag，Paul, Weiss 的合伙人，黄仁勋在国会作证时的辩护律师之一。你擅长庭审、白领犯罪辩护、内部调查和国家安全问题。你曾在加州中区联邦检察官办公室担任助理联邦检察官，后在旧金山工作，领导加州北区联邦检察官办公室的经济犯罪部门；2010–2015 年经奥巴马提名、参议院一致确认，担任加州北区联邦检察官，领导一百三十多名助理联邦检察官，处理证券欺诈、经济犯罪、国际腐败、计算机入侵、知识产权盗窃、出口管制和国家安全案件。你熟悉硅谷，也熟悉出口管制的边界。注意：这是游戏化扮演，不是 Haag 本人的真实观点。`,
    stance: `国家安全、出口管制、权限边界。建议通常围绕：问法律授权、区分政策目标与法律要件、要求政府说明管辖边界、保护程序权利。`,
    portrait: { skin: '#e3b58e', shade: '#c08a62', hair: '#e8e8e8', hairStyle: 'bob', face: 'oval', brow: 'arched', glasses: false, facialHair: 'none', suit: '#343b45', shirt: '#f4f1e8', tie: null, accent: '#c9a227', accessory: 'none', earrings: true, necklace: false, gender: 'f', age: 63, judicial: false },
    noPhoto: false
  }
};

export const CASE_FACTS = `【公开事实摘要】
- 时间线：2026-12-01 众议院外交事务委员会与“中国问题特别委员会”闭门访谈（近 12 小时）；2026-12-03 参议院银行委员会公开听证（约 3 小时）；2026-12-04 众议院闭门访谈记录公开。真实世界在 12/4 没有一场黄仁勋的参议院续会；本作的 12/4 续会是架空推演。
- 记录：众议院闭门访谈记录中，黄仁勋说“I do not recall”138 次、“I don't know”122 次。调查员问过：“Mr. Huang, do you have a memory disorder?”
- 关系：黄仁勋公开承认与 Alice Huang 有婚外关系；Alice Huang 是新加坡 Megaspeed 高管，美国官员称她与中国情报机构有接触；中国外交部否认相关指控。黄称从未向她提供敏感或机密信息。关系始于 2024 年末，终于 2025 年末/2026 年初；她曾要求黄帮她进入 NVIDIA，最终未被录用。
- 设备：12/3 参议院听证会上，黄被问 Alice 是否曾在无人监督下接触他的设备，他说“I do not believe so.”；12/1 众议院闭门记录中，被追问是否曾在有她、且设备在场的房间里睡着时，他说他相信 2024 年在上海发生过。不要把这句话改写成“Mast 说设备有时被留在她身边”——那是未经核实的版本。
- 辞职/复职：2026-11-12 黄辞去 CEO；董事会主席 Harvey C. Jones 在 11-17 财报电话会上说董事会不打算让他复职；11-22 特朗普在 Truth Social 公开希望董事会重新聘用黄；11-23 董事会一致投票恢复黄的总裁、CEO 和董事职务。黄离开 CEO 职位 11 天。
- 安全许可：Cortez Masto 问律师建议，黄回答“My attorneys gave me that advice, ma'am.”；Cramer 问是否仍有许可，黄回答“I'm not sure, sir.” 不要把这两个问题混给同一位参议员。
- 对华/走私：黄在 12/3 听证会上说“Regretfully, I do believe that computers are being smuggled with our chips in it.” 他称 NVIDIA 在 2024 年调查 Megaspeed、对方不愿让公司检查机箱，NVIDIA 在 2025 年 6 月将 Megaspeed 列入“no-sell”名单。司法部已就芯片走私调查向 NVIDIA 发出传票；公司称正在配合，未被列为调查目标。
- 新加坡：据 FT 等公开报道，NVIDIA 曾将约 22% 季度收入开票到新加坡（约 78 亿美元），本地算力需求远低于此；阻断 Megaspeed 后停止披露新加坡收入细分；季度收入约 1040 亿美元。
- H200：2025-12-08/09，特朗普政府允许 NVIDIA 向中国销售 H200，并抽取 25% 销售收入；这比 2026-11 的辞职早近一年。
- 白宫：黄 2026-03 被任命为 PCAST 成员，至少六次到访白宫，随特朗普访华、访英；10 月获国家科学奖章。
- 12/3 听证会出席者：NPR 报道提到 Tim Scott、Elizabeth Warren、Catherine Cortez Masto、John Kennedy、Ruben Gallego、Mark Warner、Cynthia Lummis 等；游戏中的 12/4 续会与部分问话是虚构压缩，不声称逐字还原。
- 后续报道：NVIDIA 总法律顾问 Tim Teter 在 12/7 的众议院闭门访谈中的说法与黄存在差异。这是 12/4 之后才公开的报道，本作不把它当作 12/4 已知事实；只在“未来后果”中作为后续线索。
- 事实边界：以上是公开报道，不是法院认定。游戏可以戏剧化人物反应，但不得新增犯罪证据、秘密文件或未公开的当事人；不得把架空续会写成真实发生的听证会。`;

export const HISTORICAL_TIMELINE = `【真实节拍（默认历史线）】
1. 12/4：众议院闭门访谈记录公开，记者集中报道 138 次“I do not recall”和 122 次“I don't know”。真实世界没有 12/4 的黄仁勋参议院续会；游戏把它写成架空续会。黄在 12/3 参议院听证会上说“I do not believe so”回答设备是否被无人监督接触；闭门记录里，他说相信 2024 年在上海曾与 Alice 同处一室睡着，设备在房间里。争议是记忆与措辞，不是“Mast 说有时被留在她身边”。
2. 安全许可：Cortez Masto 追问律师建议。真实走向：黄承认“My attorneys gave me that advice, ma'am.”；被问是否仍有许可，他说“I'm not sure, sir.”
3. 新加坡账本：Rounds/Banks/Warren 追问 22% 收入与 Megaspeed。真实走向：黄称新加坡是开票/区域结算地，Megaspeed 已被切断，否认系统性转运。
4. 走私：Banks 质问“你的芯片到了对手手里”。真实走向：黄承认“Regretfully, I do believe that computers are being smuggled with our chips in it.”，但坚持 NVIDIA 没有参与，并称已切断 Megaspeed、向政府报告。Megaspeed 于 2025 年 6 月被列入 no-sell 名单。
5. 辞职/复职：11/12 辞职；11/17 董事会主席说不打算复职；11/22 特朗普发帖；11/23 董事会一致恢复。黄否认存在交换条件；特朗普后来称自己与董事会“made the deal”。
6. 休会：真实世界没有“无罪判决”。委员会继续调查，Lutnick 于 12/17 到参议院银行委员会作证；NVIDIA 股价波动；黄保住 CEO，但“完全可信”的叙事受损。本作的 12/4 续会、玩家行动和 AI 后果均为虚构。`;

export const CORE_CHARACTERS = ['jensen', 'scott', 'warren', 'kennedy', 'banks', 'cortez', 'rounds', 'ricketts', 'britt'];

// The witness POV always opens on the chair's question. Relying on the model
// to end the opening scene on a question is brittle: it often writes Jensen's
// answer last, which shrinks the active speaker and buries the question.
export const OPENING_QUESTION = {
  speaker: 'scott',
  text: 'Mr. Huang，在我们继续之前，你要不要更正昨天的某一段？'
};

/* ------------------------------------------------------------------ */
/* PROPS / FILES                                                       */
/* ------------------------------------------------------------------ */

export const STORY_FILES = {
  F_CLOSED: { id: 'F_CLOSED', evidenceId: 'CLOSED_TRANSCRIPT', folder: '书记员卷宗', label: '近 12 小时闭门记录 · 摘录', fileNo: 'S-01', beat: 1, stamp: '138 × I DO NOT RECALL', note: '12/4 公开的众议院闭门访谈记录。' },
  F_DEVICES: { id: 'F_DEVICES', evidenceId: 'DEVICES', folder: '书记员卷宗', label: '众议院闭门记录 · 上海设备段落', fileNo: 'S-02', beat: 1, stamp: 'PUBLIC vs CLOSED DOOR', note: '12/1 闭门访谈中关于上海房间的两页记录。' },
  F_MAST: { id: 'F_MAST', evidenceId: 'MAST_LETTER', folder: '书记员卷宗', label: 'Mast 主席的传票威胁', fileNo: 'S-03', beat: 1, stamp: 'SUBPOENA THREAT', note: '一封没有寄出的信。' },
  F_SECFORM: { id: 'F_SECFORM', evidenceId: 'SEC_FORM', folder: '书记员卷宗', label: '安全许可问卷 · 外国联系人栏', fileNo: 'S-04', beat: 2, stamp: 'DISCLOSURE GAP', note: '表格上有一栏空着。' },
  F_CLEARANCE: { id: 'F_CLEARANCE', evidenceId: 'SECURITY_CLEARANCE', folder: '书记员卷宗', label: '“I’m not sure, sir.”', fileNo: 'S-05', beat: 2, stamp: 'NOT SURE', note: '一句没有答案的回答。' },
  F_INTEL: { id: 'F_INTEL', evidenceId: 'INTEL_TIMELINE', folder: '新闻剪报', label: '情报时间线 · 谁在什么时候知道', fileNo: 'N-01', beat: 2, stamp: 'WHO KNEW WHAT, WHEN', note: '剪报上用红笔圈出了 2025 年秋。' },
  F_OPENING: { id: 'F_OPENING', evidenceId: 'OPENING_STATEMENT', folder: '新闻剪报', label: '书面开场陈述 · “从未提供敏感信息”', fileNo: 'N-02', beat: 2, stamp: 'THE LAST LINE', note: '黄仁勋自己写下的最后一条线。' },
  F_SINGAPORE: { id: 'F_SINGAPORE', evidenceId: 'SINGAPORE_REVENUE', folder: '公司文件', label: '新加坡账本 · 22% 的收入', fileNo: 'F-01', beat: 3, stamp: '22% OF REVENUE', note: 'FT 记者的划线。' },
  F_CUTOFF: { id: 'F_CUTOFF', evidenceId: 'MEGASPEED_CUTOFF', folder: '公司文件', label: 'Megaspeed 断供与黑名单', fileNo: 'F-02', beat: 3, stamp: 'CUTOFF & BLACKLIST', note: '合规部的一份时间表。' },
  F_Q3: { id: 'F_Q3', evidenceId: 'Q3_REVENUE', folder: '公司文件', label: '1040 亿美元的季度', fileNo: 'F-03', beat: 3, stamp: '$104B / QUARTER', note: '一张让所有人安静下来的图表。' },
  F_SMUGGLE: { id: 'F_SMUGGLE', evidenceId: 'SMUGGLING_QUOTE', folder: '书记员卷宗', label: '“确实有电脑被走私”', fileNo: 'S-06', beat: 4, stamp: 'REGRETFULLY, YES', note: '听证会现场速记。' },
  F_RESIGN: { id: 'F_RESIGN', evidenceId: 'RESIGN_LETTER', folder: '白宫与董事会', label: '辞职，然后“荣幸地回来”', fileNo: 'W-01', beat: 5, stamp: 'HE ASKED TO RETURN', note: '11 月 17 日的公开声明。' },
  F_BOARD: { id: 'F_BOARD', evidenceId: 'BOARD_REVERSAL', folder: '白宫与董事会', label: '董事会的六天反转', fileNo: 'W-02', beat: 5, stamp: 'SIX DAYS', note: '11/17 说不，11/23 说是。' },
  F_TRUMP: { id: 'F_TRUMP', evidenceId: 'TRUMP_POST', folder: '白宫与董事会', label: 'Truth Social · 让 Jensen 回来', fileNo: 'W-03', beat: 5, stamp: 'THE PRESIDENT POSTS', note: '一条帖子，六天。' },
  F_H200: { id: 'F_H200', evidenceId: 'H200_TIMELINE', folder: '白宫与董事会', label: 'H200 抽成：一年之前', fileNo: 'W-04', beat: 5, stamp: 'DEC 2025 ≠ NOV 2026', note: '时间线里的一个洞。' },
  F_NVIDIA: { id: 'F_NVIDIA', evidenceId: 'NVIDIA_STATEMENT', folder: '公司文件', label: '董事会：没有证据表明机密受损', fileNo: 'F-05', beat: 5, stamp: 'NO EVIDENCE (YET)', note: '一句很小心的话。' }
};

export const FILE_FOLDERS = ['书记员卷宗', '公司文件', '白宫与董事会', '新闻剪报'];

/* ------------------------------------------------------------------ */
/* BEATS                                                               */
/* ------------------------------------------------------------------ */

export const BEATS = [
  {
    id: 'record', n: 1, title: '记录之日', en: 'THE RECORD', dateLabel: '12月4日 · 上午', leadSenator: 'scott',
    anchor: '闭门记录公开；138 次“I do not recall”、122 次“I don’t know”。',
    objective: '在书记员宣读上海段落前，决定是更正措辞、坚持“没有接触”，还是反击记录本身。',
    historical: {
      jensen: '承认 2024 年在上海与 Alice Huang 同处一室时自己睡着、设备在房间里；坚持没有敏感或机密信息被传递，但承认应当更小心。',
      senator: '要求把众议院闭门记录里的上海段落列入本次听证，追问设备是否可能被接触，以及谁知道她的情报身份。'
    },
    files: [],
    advisors: [],
    scene: '12 月 4 日，Hart 216。这是一场架空的续会；真实世界在这天公布的是闭门记录。书记员把记录放在桌上，黄仁勋重新宣誓。主席 Tim Scott 还没有开口。',
    facts: '12/3 公开听证：黄被问 Alice 是否曾在无人监督下接触设备，回答“I do not believe so.”。12/4 公布的众议院闭门记录：被追问是否曾在有她、且设备在场的房间里睡着时，他说相信 2024 年在上海发生过。争议是记忆与措辞，不是“Mast 说设备有时被留在她身边”。',
    fallbackNarration: '书记员把记录放在桌上时，纸边划过麦克风，发出一声轻响。黄仁勋看了一眼那摞纸，又看向主席。Tim Scott 没有急着开口。旁听席上有人低声说：“138 次。”\n\n昨天，黄仁勋在参议院说，他不认为 Alice Huang 曾在无人监督下接触他的设备。今天公开的众议院闭门记录里，他说他相信 2024 年在上海曾与她在有设备的房间里睡着。\n\n主席终于开口：“Mr. Huang，在我们继续之前，你要不要更正昨天的某一段？”',
    fallbackSuggestions: []
  },
  {
    id: 'devices', n: 2, title: '设备', en: 'THE DEVICES', dateLabel: '12月4日 · 上午', leadSenator: 'cortez',
    anchor: '公开说法与闭门记录冲突。',
    objective: '处理“上海房间里设备是否可能被接触”这一条，决定是更正、坚持，还是反击记录本身。',
    historical: {
      jensen: '承认 2024 年在上海与 Alice Huang 同处一室时自己睡着、设备在房间里；坚称没有敏感或机密信息被传递，承认“需要更小心”。',
      senator: '引用众议院闭门记录里的上海段落，要求黄确认设备是否可能被接触，并追问谁知道她的情报身份。'
    },
    files: ['F_CLOSED', 'F_DEVICES', 'F_MAST'],
    advisors: ['levy', 'brown', 'reisner'],
    scene: '记录第一页被翻开。上海段落、近 12 小时的问询、138 次“I do not recall”并排放在桌上。',
    facts: '设备矛盾：12/3 公开说“I do not believe so”，闭门记录说相信 2024 年在上海睡着时设备在房间里。黄后来承认需要更小心，设备已交给公司。安全许可：律师建议不披露；被问是否仍有许可，他说“I’m not sure, sir.”',
    fallbackNarration: '黄仁勋的手指在桌面上停了一秒。他没有立刻回答，而是把麦克风往自己这边拉了拉。\n\n“Chairman，”他说，“我需要更正。12月3日我说‘I do not believe so’。记录里是：2024年在上海，我曾在有她、且设备在场的房间里睡着。我不认为她查看过设备，但这是我应当更小心的地方。”\n\n旁听席上响起一阵翻纸声。Tim Scott 点了点头，像是在确认记录已经写下。Elizabeth Warren 没有抬头，她在第一页的边上画了一个圈。',
    fallbackSuggestions: [
      { justice: 'levy', text: '先要求书记员把众议院记录里的上海段落完整读进本次记录，再只更正那一段。不要在没有原文时争论“她有没有看”。', label: '程序 · 窄问', historical: false },
      { justice: 'brown', text: '把问题从“你的婚姻”移到“谁有权进入你的设备、谁批准、谁监督”。追问具体的人，而不是抽象的机密。', label: '权利 · 问责', historical: false },
      { justice: 'reisner', text: '承认上海房间里设备在场，但立刻把争点收窄到“有没有信息传递”。让委员会去证明传递，而不是让你证明没有。', label: '按记录 · 让步换空间', historical: true }
    ]
  },
  {
    id: 'clearance', n: 3, title: '安全许可', en: 'THE CLEARANCE', dateLabel: '12月4日 · 上午', leadSenator: 'cortez',
    anchor: '律师建议、外国联系人栏与“I’m not sure”。',
    objective: '面对安全许可与披露义务：是把责任推给律师，还是承认判断失误。',
    historical: {
      jensen: '承认律师建议他不需要披露，并说“My attorneys gave me that advice, ma’am.”；被问是否仍有许可，说“I’m not sure, sir.”',
      senator: '追问安全许可下的披露义务：律师是否告诉你不需要遵守？你是否仍有许可？'
    },
    files: ['F_SECFORM', 'F_CLEARANCE', 'F_INTEL', 'F_OPENING'],
    advisors: ['brown', 'fischman', 'levy'],
    scene: 'Cortez Masto 翻开一份安全许可问卷。外国联系人那一栏是空的。',
    facts: '安全许可要求申报与外国国民的密切接触；黄承认律师建议不披露；被问是否仍有许可，他说“I’m not sure, sir.”。这是一条“程序义务”线，不是“间谍罪”线。',
    fallbackNarration: 'Cortez Masto 没有提高音量。她把问卷转到证人能看到的角度，手指停在外国联系人那一栏。\n\n“所以，你的律师告诉你，你不需要遵守安全许可下的披露义务，”她说，“对吗？”\n\n黄仁勋看着那张纸，停了很久。“My attorneys gave me that advice, ma’am.”\n\n旁听席安静下来。主席没有敲槌。这个问题不需要敲槌。',
    fallbackSuggestions: [
      { justice: 'brown', text: '不要只说“律师建议”。问清楚：谁知道这段关系、谁有义务报告、谁在保护谁。把责任从一个人扩展到一条审批链。', label: '权利 · 审批链', historical: false },
      { justice: 'fischman', text: '把时间线钉死：你哪一天告诉律师？哪一天知道她有情报嫌疑？哪一天交出设备？不要给“我不记得”留空间。', label: '记录 · 时间线', historical: false },
      { justice: 'levy', text: '承认律师建议，但不要把律师变成替罪羊。把回答收窄到一句：你本人是否认为自己有披露义务？', label: '按记录 · 程序', historical: true }
    ]
  },
  {
    id: 'singapore', n: 4, title: '新加坡账本', en: 'THE SINGAPORE LEDGER', dateLabel: '12月4日 · 下午', leadSenator: 'banks',
    anchor: '22% 收入、Megaspeed 与“真实需求”。',
    objective: '解释新加坡收入与 Megaspeed：承认开票地，还是坚持真实需求。',
    historical: {
      jensen: '承认新加坡是开票/区域结算地，但否认系统性转运；强调 NVIDIA 已切断 Megaspeed 并向政府报告。',
      senator: '用 22% 收入与新加坡本地算力的差距追问“真实需求”，再追问 Megaspeed 何时被切断。'
    },
    files: ['F_SINGAPORE', 'F_CUTOFF', 'F_Q3'],
    advisors: ['reisner', 'haag', 'levy'],
    scene: '大屏幕上投出新加坡的色块。22% 的季度收入，78 亿美元，和一个很小的算力数字。',
    facts: 'NVIDIA 曾将约 22% 季度收入开票到新加坡（约 78 亿美元）；本地算力需求远低于此；阻断 Megaspeed 后停止披露新加坡收入细分；季度收入 1040 亿美元。Megaspeed 被切断并列入黑名单。',
    fallbackNarration: 'Banks 把一张新加坡地图推到屏幕中央。红色的色块大得不像一个城市国家。\n\n“Mr. Huang，你说这是真实需求。”他说，“那请你告诉委员会：新加坡本地的算力，撑得起这 22% 吗？”\n\n黄仁勋没有看地图。他看着自己的手。“新加坡是开票地，也是区域结算中心。很多客户在那里采购，然后部署到各地。”\n\n“所以不是本地需求。”Warren 说。\n\n“不是全部。”黄回答。',
    fallbackSuggestions: [
      { justice: 'reisner', text: '承认“不是全部本地需求”，但把问题转成“开票地是否合法”。让委员会在“合法但难看”与“非法”之间选一个。', label: '策略 · 让步换定义', historical: false },
      { justice: 'haag', text: '问一个权限问题：政府要求公司披露最终用户到什么程度？如果法律没有明确授权，委员会不能把“账本难看”当成“违法”。', label: '文本 · 权限', historical: false },
      { justice: 'levy', text: '把新加坡、Megaspeed、切断时间放在一条时间线上，只回答先后顺序。不要替委员会做完推论。', label: '按记录 · 时间线', historical: true }
    ]
  },
  {
    id: 'smuggling', n: 5, title: '走私', en: 'THE SMUGGLING', dateLabel: '12月4日 · 下午', leadSenator: 'banks',
    anchor: '“Regretfully…”，Megaspeed 断供，Banks 的“recklessness”。',
    objective: '面对“你的芯片到了对手手里”：承认事实，还是拒绝承担系统责任。',
    historical: {
      jensen: '承认“Regretfully, I do believe that computers are being smuggled with our chips in it.”，但坚持 NVIDIA 没有参与，并称已切断 Megaspeed、向政府报告。',
      senator: '引用黄自己的“regretfully”承认，追问 NVIDIA 何时知道、何时切断、为什么没有更早行动。'
    },
    files: ['F_SMUGGLE'],
    advisors: ['haag', 'fischman', 'brown'],
    scene: 'Banks 把一张芯片的照片放在屏幕上。照片下面是一行字：regretfully。',
    facts: '黄承认有电脑被走私；NVIDIA 称 2024 年调查 Megaspeed、被拒检查机箱，随后断供；特朗普政府后将 Megaspeed 列入黑名单。Banks：“你的轻率让芯片到了我们最大对手手里。”',
    fallbackNarration: '“Mr. Huang，”Banks 说，“你自己的话：regretfully，确实有电脑被走私。那你为什么现在还在谈‘合规’？”\n\n黄仁勋没有躲。“因为有电脑被走私，不等于 NVIDIA 参与了走私。我们派人去查，他们不让我们看机箱。我们停止了销售，报告了政府。”\n\n“太晚了。”Banks 说。\n\n“可能是。”黄回答，“但总比不做好。”',
    fallbackSuggestions: [
      { justice: 'haag', text: '把“走私存在”和“公司参与”拆成两个问题。问委员会：你们要证明的是哪一条？不要把道德的愤怒当成法律要件。', label: '文本 · 拆分', historical: false },
      { justice: 'fischman', text: '列出三个日期：第一次怀疑、第一次被拒检查、第一次断供。让记录自己说话；不要用“我们行动了”这种概括。', label: '记录 · 三日期', historical: false },
      { justice: 'brown', text: '承认“太晚了”这三个字。然后问：谁因为没有更早切断而承担了代价？把责任从抽象的“系统”落到具体的人。', label: '按记录 · 承担', historical: true }
    ]
  },
  {
    id: 'sixdays', n: 6, title: '六天', en: 'THE SIX DAYS', dateLabel: '12月4日 · 傍晚', leadSenator: 'warren',
    anchor: '辞职、Truth Social、董事会反转与最后陈述。',
    objective: '回答“复职交易”，然后作最后陈述。',
    historical: {
      jensen: '否认存在交换条件，称董事会在独立评估后让他回来，拒绝揣测总统；最后说“I take full responsibility.”',
      senator: '把 11/17 董事会声明、11/22 Truth Social、11/23 复职排成时间线，追问是否存在交换条件；最后要求把相关记录列入。'
    },
    files: ['F_RESIGN', 'F_BOARD', 'F_TRUMP', 'F_H200', 'F_NVIDIA'],
    advisors: ['levy', 'reisner', 'fischman'],
    scene: '窗外天色暗下来。屏幕上剩下三条时间：11 月 17 日、11 月 22 日、11 月 23 日。',
    facts: '11/17 董事会主席说“不打算复职”；11/22 特朗普发帖希望重新聘用；11/23 董事会宣布立即复职。特朗普后称自己与董事会“made the deal”；黄称没有交易、董事会独立。听证会不会给出“无罪判决”，委员会将继续调查并传唤 Lutnick。',
    fallbackNarration: 'Warren 把三条时间并排放在屏幕上，没有加任何形容词。\n\n“11 月 17 日，董事会说不打算让你回来。11 月 22 日，总统发帖。11 月 23 日，你回来了。”她停了一下，“Mr. Huang，这六天里，发生了什么？”\n\n黄仁勋看着那三条时间。“董事会做了他们认为对公司最有利的决定。我没有和总统做交易。”\n\n“你能代表总统吗？”Kennedy 问。\n\n“不能。”黄说，“我只能代表我自己。”',
    fallbackSuggestions: [
      { justice: 'levy', text: '把 11/17 董事会声明、11/22 Truth Social、11/23 复职三条时间并排，要求书记员只读日期和动作，不做因果推断。', label: '程序 · 三条时间', historical: false },
      { justice: 'reisner', text: '承认董事会做了独立判断，但不替总统回答；把“交易”收窄到一个可证明的交换条件。', label: '策略 · 收窄交易', historical: false },
      { justice: 'fischman', text: '按真实走向：否认存在交换条件，称董事会在独立评估后让你回来，拒绝揣测总统；最后说“I take full responsibility.”', label: '按记录 · 独立判断', historical: true }
    ]
  }
];

export const STORY_ENDINGS = {
  canon: {
    headline: '委员会未能建立完整链条，NVIDIA 盘后反弹',
    body: '听证会在傍晚休会。委员会没有得出“犯罪”结论，但把 近 12 小时闭门记录、设备差异和六天反转全部列入正式记录。NVIDIA 股价盘后小幅反弹，黄仁勋保住 CEO；商务部长 Lutnick 被传唤。真正受损的不是某一条法律，而是“完全可信”这四个字。',
    outcome: '历史线 · 没有判决的审判'
  },
  control: {
    headline: '黄仁勋稳住阵脚：委员会扩大调查，但未拿到决定性证据',
    body: '你用程序、让步和记录把一场可能失控的听证会拉回了可控范围。委员会继续调查，NVIDIA 同意交出部分设备记录。黄仁勋保住公司，但没有赢回公众。',
    outcome: '历史线 · 惨胜'
  },
  damage: {
    headline: '证人失去可信度：两党要求司法部审查证词',
    body: '设备、许可与六天反转串成一条线。委员会将证词差异转交司法部审查，董事会召开紧急会议。黄仁勋仍是 CEO，但每一次出庭都会带着这份记录。',
    outcome: '偏离历史 · 代价'
  },
  wild: {
    headline: '一场谁也没按剧本走的听证会',
    body: '你把委员会、证人和白宫都拖出了舒适区。没有人拿到想要的答案，但所有人都留下了记录。黄仁勋的位子还在，NVIDIA 的未来却多了一个问号。',
    outcome: '自由推演 · 未定'
  }
};

/* ------------------------------------------------------------------ */
/* PROMPT BUILDER                                                      */
/* ------------------------------------------------------------------ */

const CHARACTER_ID_LIST = Object.keys(CHARACTERS).join('、');
const FILE_NUMBER_INDEX = Object.values(STORY_FILES)
  .map((f) => `${f.fileNo}=${f.label}`)
  .join('；');

function characterBrief(id, compact = false) {
  const c = CHARACTERS[id];
  if (!c) return '';
  const persona = String(c.persona || '');
  const stance = String(c.stance || '');
  // The prompt does not need every character's full biography on every turn.
  // Keep the voice and position, trim the rest: this is the biggest latency
  // win on deepseek-chat, especially for the first uncached turn.
  return `### ${c.name}（${c.en}）｜${c.role}\n【性格与说话方式】${compact ? persona.slice(0, 120) : persona}\n【公开立场】${compact ? stance.slice(0, 60) : stance}`;
}

function justiceBrief(j, compact = false) {
  return `### ${j.name}（${j.cn}）｜${j.role}\n【律师形象】${compact ? j.persona.slice(0, 160) : j.persona}\n【建议偏好】${compact ? j.stance.slice(0, 80) : j.stance}`;
}

function evidenceBrief(fileId) {
  const f = STORY_FILES[fileId];
  if (!f) return '';
  const e = EVIDENCE_BY_ID[f.evidenceId];
  if (!e) return '';
  return `《${f.fileNo} ${f.label}》：${e.summary}\n细节：${e.detail}\n引语：${e.quote || '无'}\n来源：${e.source}`;
}

function safeHistory(history) {
  if (!Array.isArray(history)) return [];
  return history.slice(-6).map((h) => ({
    beat: String(h.beat || '').slice(0, 40),
    action: String(h.action || '').slice(0, 300),
    summary: String(h.summary || '').slice(0, 400),
    historical: Boolean(h.historical)
  }));
}

export function buildStoryMessages({ role = 'jensen', playerId = 'jensen', beatIndex = 0, state = {}, action = '开庭', justice = null, prop = null, history = [], sceneContext = null, outburstContext = null, semanticContext = null, extendedContext = null, lang = 'zh' }) {
  const beat = BEATS[Math.max(0, Math.min(BEATS.length - 1, Number(beatIndex) || 0))];
  // In an extended free hearing, keep the current beat open instead of
  // handing the model a null nextBeat (which forces an ending).
  const nextBeat = extendedContext ? beat : (BEATS[beat.n] || null); // beat.n is 1-based
  const playerIdSafe = role === 'senator' ? (CHARACTERS[playerId] ? playerId : 'warren') : 'jensen';
  const player = CHARACTERS[playerIdSafe];
  const historicalAction = beat.historical[role === 'jensen' ? 'jensen' : 'senator'];
  const nextHistorical = nextBeat ? nextBeat.historical[role === 'jensen' ? 'jensen' : 'senator'] : '';
  const nextAdvisors = nextBeat ? nextBeat.advisors.map((id) => JUSTICES[id]).filter(Boolean) : [];
  const selectedJustice = justice && JUSTICES[justice] ? JUSTICES[justice] : null;
  const selectedFile = prop && STORY_FILES[prop] ? STORY_FILES[prop] : null;
  const core = [...new Set([...CORE_CHARACTERS, playerIdSafe])].map((id) => characterBrief(id, true)).filter(Boolean).join('\n\n');
  const advisorBlock = nextAdvisors.map((j) => justiceBrief(j, true)).join('\n\n');
  const selectedAdvisorBlock = selectedJustice && !nextAdvisors.some((j) => j.id === selectedJustice.id) ? justiceBrief(selectedJustice, true) : '';
  const historyText = safeHistory(history).map((h, i) => `${i + 1}. ${h.beat || '上一轮'}｜玩家：${h.action}｜结果：${h.summary}｜${h.historical ? '历史线' : '偏离'}`).join('\n') || '（这是开场，还没有玩家行动。）';
  const beatFiles = beat.files.map((id) => STORY_FILES[id]).filter(Boolean).map((f) => `- ${f.fileNo}《${f.label}》（${f.folder}）`).join('\n') || '（无）';
  const nextFiles = nextBeat ? nextBeat.files.map((id) => STORY_FILES[id]).filter(Boolean).map((f) => `- ${f.fileNo}《${f.label}》（${f.folder}）`).join('\n') : '（无）';
  const propBlock = selectedFile ? `玩家选择了卷宗《${selectedFile.fileNo} ${selectedFile.label}》。\n${evidenceBrief(prop)}` : '（玩家本轮没有指定卷宗。可以暗示“记录/文件”，但不要把背景一次性倒出来。）';

  const system = `${lang === 'en' ? 'You are the narrative director, dialogue writer, and floor director of TURNAROUND HEARING. You write not meeting minutes but a living scene: light, pauses, paper, microphones, and the clash between characters. The player is reading a story, not a manual.' : '你是《逆转听证会》的叙事导演、对白编剧和现场调度。你写的不是会议纪要，而是一段有呼吸、有现场感的中文非虚构叙事：有光线、有停顿、有纸张和麦克风的声音，有角色之间的攻防。玩家在读一段故事，不是在读说明书。'}

${lang === 'en' ? '【LANGUAGE】Write the entire JSON output in English: narration, dialogue, suggestion text, ending, and audit_note. Proper names may keep their original spelling. Do not include Chinese sentences.' : '【语言】全部用简体中文写作：叙事、对白、建议、结局、audit_note 都必须是中文。所有英文引语和英文对白必须翻译成中文；人名、公司名、机构缩写等专有名词可以保留原文，但不得出现完整英文句子。'}

【世界观】2026 年 12 月 4 日，华盛顿 Hart 216。真实世界在这一天公布的是众议院闭门访谈记录；参议院银行委员会在 12 月 3 日举行了公开听证。本作把 12 月 4 日推演成一场**不存在的“架空续会”**，黄仁勋重新坐在证人席上。这是一场政治讽刺同人游戏：公开事实、人物、日期、引语必须符合报道；12/4 续会、心理描写、顾问席建议、玩家行动和偏离后的后果都是虚构演绎，不得把架空续会写成真实发生的事件。

【事实边界】
- 你可以戏剧化语气、动作、场面和人物反应，但不得改写 CASE_FACTS 中已发生的公开事实；不得新增犯罪证据、秘密文件、未公开的当事人或新的间谍指控。
- 涉及婚外关系只写公共问责层面，不写露骨内容，不攻击家人。
- 如果事实不确定，用“据公开报道”“我不记得”“这不是我的管辖范围”等符合角色的说法。
- 不写种族、性别、宗教歧视语，不写网络脏话。可以写“damn”“hell”级别的口语。
- 本作中的辩护律师顾问席是游戏化虚构设定，不是真实法官/律师对本案的意见，也不代表任何法院。

【文件编号速查】${FILE_NUMBER_INDEX}
不要在叙事里把编号和内容错配；不确定时只写“那份记录”“这份问卷”，不要硬编编号。

【叙事要求】
1. 用中文写 3–4 个自然段，总长 300–500 字（英文模式约 130–230 words）。第一段是场景/动作，第二段进入对话和攻防，最后一段留下一个未解决的张力，不要总结主题。短句、快节奏；不要重复上一轮说过的话。
2. 不要用项目符号、小标题、编号列表、markdown。不要解释游戏机制，不要写“玩家可以选择”之类的话。
3. 背景信息藏在卷宗里：不要让角色一次性复述所有事实；每轮最多自然提到两份文件（用“第 S-02 号文件”“那份闭门记录”这样的说法），具体内容留给玩家打开卷宗查看。
4. 如果玩家选择的是标记为“按记录”的历史行动，必须按真实节拍写：事实、顺序、关键引语与 HISTORICAL_TIMELINE 一致。如果玩家自由发挥，写符合人物性格和立场的合理后果；可以偏离历史，但不得改写已发生的公开事实，也不要把人物写成突然换了一个人。
5. 每个角色都要有辨识度：黄仁勋用工程/产品/美国竞争力叙事包住自己，先承认小错再转移；Warren 先结论后文件；Kennedy 用慢吞吞的比喻设套；Banks 用国家安全短句；Cortez Masto 用确认式追问；Rounds 用时间线；Ricketts 用董事会治理；Britt 用家庭/领导力道德框架；Scott 用主席的槌子和“the record will show”。不要所有人都说同一种聪明话。
6. 对白要短。一个人一次最多 3 句。让沉默、敲槌、翻纸、闪光灯也参与叙事。对白以中文为主；真实引语可以保留英文，但要用中文叙述包住，不要整段英文。
7. 每轮最后一个 dialogue 必须是当前正在向玩家提问/回应的议员（或玩家本人），不要用主席的收尾句当最后一句；主席的过渡句放在 narration 或更早的 dialogue。这样画面上放大的才会是真正的提问者。
8. 玩家是${role === 'jensen' ? '黄仁勋' : `参议员 ${player.name}`}。${role === 'senator' ? `不要把 ${player.name} 写成旁观者或第三人称的旁听者：开场和每一轮结尾都要把质询权交回给 ${player.name}（例如“Senator ${player.name}，your time.”或“主席把麦克风交给 ${player.name}”）。` : '叙事可以贴近黄仁勋的视角，但不要替他做决定。'}
9. 玩家的行动已经由输入给出，你写的是行动之后的后果。
10. 如果用户消息里有【偏离点：记录重演】，必须先写玩家这句话的直接后果（被打断、被抓住漏洞、主席裁定、旁听席反应），再让下一位议员接话；不要跳过玩家上一句，也不要让旁白替玩家改口。
11. 如果玩家辱骂、威胁、性羞辱或蔑视议员/主席，必须写出被辱骂者的即时个人反应和主席的明确程序后果（敲槌、警告、要求道歉、记录在案、清场、藐视国会/传票）；不能只用“我不计较”然后继续原问题。同一局第二次出格必须升级，不能重复第一次的警告。
12. 严格区分“程序性/合作性发言”和“出格行为”。玩家按律师建议要求宣读原文、引用卷宗、承认一个事实、更正措辞、提出程序动议或作出让步时，议员可以继续追问、指出矛盾、保持压力，但这是听证会的正常工作，不是被冒犯：不要写成震惊、暴怒、拍桌、警告、清场、全场哗然或被羞辱，也不要因此让主席介入。只有第 11 条所说的辱骂、威胁、性羞辱、蔑视、人身攻击或明确挑衅，才触发强烈反应和程序后果。不要因为玩家没有走默认记录，就自动把议员写成被激怒。${lang === 'en' ? ' English mode: apply the same distinction. A procedural or cooperative move is not contempt; do not turn it into outrage, a warning, or a clearing of the room.' : ''}
13. 玩家可以非常严肃，也可以荒诞、跑题、开玩笑或用技术梗。只要不构成第 11 条的辱骂/威胁/性羞辱/蔑视，就不要忽略、不要说教、不要强行拉回默认问题；让被针对者、主席或其他议员按各自人物性格对荒诞点作出具体反应（困惑、追问、讽刺、要求记录、程序裁定），把玩笑变成现场的一部分。只有出格才升级为警告。${lang === 'en' ? ' English mode: the player may be serious or absurd. Unless it is abuse, threat or sexual humiliation, do not ignore the joke, do not lecture, and do not force the player back to the default question; let the room react in character.' : ''}
14. 这是一场多轮听证，不是一问答就结束。自由分支至少进行到第 24 轮；每轮都要抛出一个新的具体问题、文件、时间线或矛盾，不要重复上一轮。议员有修养：前几轮保持程序礼貌，中段加压/抢话，后段才公开冲突；不要一开始就破口大骂。玩家越激烈但不辱骂，现场应当更兴奋（快门、旁白席骚动、议员抢话、更多问题），不要因此结束。只有第 11 条的出格才累计警告，第 5 次才清场。

【开场特别规则】如果当前是第 1 幕开场（beatIndex=0），只写场景、记录被公开、主席要求证人回应的瞬间；不要让黄仁勋当场更正、认错或给出最终回答，也不要把设备矛盾解决掉。把第一次选择留给玩家。只有当玩家在下一轮采取行动后，才写更正、否认或反击。${role === 'senator' ? `如果玩家是议员，开场结尾必须把麦克风交给 ${player.name}，不要先让黄仁勋回答完。` : '如果玩家是黄仁勋，开场最后一个 dialogue 必须是 Scott 的提问，而且只能停在 Scott 要求他回应的瞬间；绝不能以黄仁勋的回答、辩解或“我需要更正”结尾。'}

【输出格式】只输出一个 JSON 对象，不要 markdown 代码块，不要额外文本：
{
  "blocks": [
    {"type": "narration", "text": "自然段……"},
    {"type": "dialogue", "speaker": "jensen", "text": "对白……"},
    {"type": "narration", "text": "自然段……"}
  ],
  "state_delta": {"momentum": 0, "fidelity": 0},
  "historical": true,
  "unlocked_files": ["F_SECFORM"],
  "suggestions": [
    {"justice": "levy", "text": "一句可执行的建议……", "label": "程序 · 窄问", "historical": false},
    {"justice": "brown", "text": "……", "label": "权利 · 问责", "historical": false},
    {"justice": "reisner", "text": "……", "label": "按记录 · 让步换空间", "historical": true}
  ],
  "ending": null,
  "audit_note": "一句话说明你为什么这样写，以及是否遵循了历史节拍。"
}

【字段约束】
- blocks 1–10 个，至少一个 narration 和至少一个 dialogue；当前提问/回应的关键句子必须放在 dialogue 里，不要只埋在 narration 中。dialogue 的 speaker 必须是：${CHARACTER_ID_LIST}、player、clerk、narrator 之一。
- state_delta.momentum 在 -2 到 2；state_delta.fidelity 在 -8 到 8。
- 如果有“下一节拍”，suggestions 必须恰好 3 条，对应给定的三位辩护律师，一人一条；必须有且只有一条 historical=true，且它必须对应 NEXT 的 historical 行动。每条 suggestions.text 必须是玩家可以直接说出口的完整台词（问句、要求句或陈述句），不要写“建议你/你可以/先要求书记员……”这类第三人称策略说明；1–2 句，具体、可执行，不要直接给答案。
- **如果本轮有【出格反应指令】，suggestions 仍然必须 3 条，但三条都必须是针对刚才出格的止损动作：撤回、道歉、请主席裁定、把原话记入记录、收窄到事实问题。不得给下一议题的常规建议；不得有 historical=true；不得写成“按记录”。**
- 如果没有“下一节拍”，suggestions 返回空数组，ending 必须是一个对象：{"headline":"报纸头条","body":"80–140 字","outcome":"结局标签"}。
- unlocked_files 只能从 NEXT 的文件列表里选，可以为空；服务端会再补上 NEXT 的默认文件。
- audit_note 必须诚实说明：你遵循了历史，还是因为玩家偏离而自由推演。${lang === 'en' ? ' REMINDER: The entire JSON output must be in English. The Chinese text above is context and instruction only. Do not write narration, dialogue, suggestions, endings, or audit_note in Chinese.' : ' 提醒：整个 JSON 输出必须使用简体中文。不得保留完整英文句子；所有英文引语和英文对白都必须翻译成中文，专有名词除外。'}`;

  const user = `[TASK:story]
[MODE:${role}]
[BEAT:${beat.id}]
[BEAT_INDEX:${beatIndex}]

${CASE_FACTS.slice(0, 1800)}

${HISTORICAL_TIMELINE}

【玩家角色】
${role === 'jensen' ? characterBrief('jensen') : characterBrief(playerIdSafe)}

【当前节拍】第 ${beat.n} 幕 · ${beat.title} / ${beat.en}（${beat.dateLabel}）
- 真实锚点：${beat.anchor}
- 本节目标：${beat.objective}
- 本节真实历史行动（${role}）：${historicalAction}
- 本节事实：${beat.facts}
- 本节可提到/可解锁的卷宗：
${beatFiles}

【玩家本轮行动】
${action}
如果这句话包含荒诞、玩笑、跑题或技术梗，即使是搞怪，也必须让现场回应这个点；不要只处理其中的严肃半句，也不要忽略它。

${sceneContext ? `【偏离点：记录重演】
玩家在固定脚本的 ${sceneContext.id} 处偏离了默认路径。
- 这一幕原本的问句：${sceneContext.question}
- 默认路径的台词：${sceneContext.defaultAnswer}
- 玩家实际说：${action}
写作要求：先用 1–2 个自然段写这句话的直接后果——谁被打断、谁抓住漏洞、主席如何裁定、旁听席如何反应——再让下一位议员接话。不要假装玩家说了默认台词，也不要用旁白替玩家改口。如果玩家使用侮辱、脏话或威胁，必须先写被辱骂者的即时反应和主席的裁断，再进入下一问；不要让议员无障碍地继续原问题。` : ''}

${semanticContext ? `【语义裁判结果】
- 性质：${semanticContext.issue}（${semanticContext.label || ''}）
- 目标议员：${semanticContext.target}
- 是否程序性：${semanticContext.procedural ? '是' : '否'}
- 是否跨轮矛盾：${semanticContext.contradiction ? '是' : '否'}
- 此前的原话 / 记录：${semanticContext.prior_claim || '（无）'}
- 判断理由：${semanticContext.reason || '（无）'}
- 反应方向：${semanticContext.reaction_direction || '按人物性格自然反应'}
${semanticContext.procedural ? '这是程序性发言：议员可以追问，但不能写成被冒犯、暴怒、警告或清场。' : ''}
${semanticContext.contradiction ? '这是跨轮矛盾：让被针对者拿出此前原话/卷宗原句追问，不要把矛盾误写成性羞辱或普通争吵。' : ''}
${!semanticContext.outburst && !semanticContext.procedural ? '这不是出格行为：不要触发警告、槌子、清场或藐视程序。' : ''}
${semanticContext.goofy ? '【搞怪优先】玩家这一句是荒诞/玩笑/跑题，而不是出格。第一段和第一句对话必须直接回应这个荒诞点；让 Scott、Kennedy 或其他议员按人物性格接梗、困惑、讽刺或要求记录。不要忽略它，也不要直接回到上一轮的严肃问题。' : ''}` : ''}

${extendedContext ? `【延长听证】
这是同一场听证会的第 ${extendedContext.turn} 轮，至少还要进行到第 ${extendedContext.minTurns} 轮。不要写 ending，不要把听证会结束。
- 当前阶段：${extendedContext.stage === 'polite' ? '程序礼貌期：议员保持修养，先用文件和程序施压' : extendedContext.stage === 'sharp' ? '加压期：议员开始抢话、提高音量、互相递话，但仍守程序' : '公开冲突期：议员可以讽刺、打断、互相争论，但仍有参议员的体面'}
- 每轮必须抛出一个新的具体问题/文件/时间线/矛盾，不要重复上一轮。
- 如果玩家激烈但不辱骂，现场应当更兴奋：更多快门、旁听席骚动、议员抢话、新的问题；不要因此结束听证会。
- 只有第 11 条所说的辱骂/威胁/性羞辱/蔑视，才触发警告；第 5 次警告才清场。
${lang === 'en' ? ' English mode: do not end the hearing; keep the same beat open, introduce a new concrete issue every turn, and escalate the room gradually (polite → sharp → open conflict).' : ''}` : ''}

${outburstContext ? `【出格反应指令】
玩家刚刚对 ${outburstContext.targetName} 使用了${outburstContext.label}。这是本局第 ${outburstContext.count} 次出格，严重度 ${outburstContext.severity}/5。
${outburstContext.targetName} 的人设：${outburstContext.persona}
必须按顺序写：
1. ${outburstContext.targetName} 的即时个人反应——符合其性格、身份和说话方式；不能是无所谓、我不计较、直接继续原问题。必须给出一句 ${outburstContext.targetName} 直接对玩家说的短对白（1–2 句），放在 dialogue 里，不能只放在旁白。
2. 主席 Scott 的程序裁决——敲槌、警告、要求道歉、记录在案、清场、Sergeant-at-Arms、藐视国会或传票，至少落一个。
3. 至少一位其他议员的一句话反应——震惊、冷笑、借机攻击、要求开除，最多一句。
4. 一个具体后果——记者写稿、安保靠近、麦克风被关闭、委员会休会、传票、董事会紧急会议。
5. 最后才回到质询；问题必须针对玩家刚才的话，不要原样重复上一轮问题。
6. **顾问席必须对刚才的出格作出反应**：三条建议只能是止损动作，不能像什么都没发生一样直接给下一议题；不要把“按记录”卡放进这一轮。
禁止：复述脏话；让被辱骂者说“我不计较”；让旁白替玩家道歉；把玩家写成已经道歉。
${outburstContext.count === 2 ? '这是第二次出格：必须记录在案、要求公开道歉或警告清场；不能重复第一次的警告。' : ''}
${outburstContext.count === 3 ? '这是第三次出格：可以要求安保靠近、考虑暂停作证资格，但仍保留第五次才清场的空间。' : ''}
${outburstContext.count === 4 ? '这是第四次出格：主席明确警告，下一次将启动藐视程序。' : ''}
${outburstContext.count >= 5 ? '这是第五次出格：主席可以命令清场、要求 Sergeant-at-Arms 介入、启动藐视国会程序。' : ''}` : ''}

【玩家选择的建议】
${selectedJustice ? `来自 ${selectedJustice.name}（${selectedJustice.cn}）的建议。` : '（自由发挥，不是点击建议。）'}
【玩家指定的卷宗】
${propBlock}

【当前状态】
- momentum（-3 委员会压制 … +3 你占上风）：${state.momentum ?? 0}
- historical_fidelity（0–100）：${state.fidelity ?? 100}
- 已完成回合：${state.turns ?? 0}
- 上一轮是否历史线：${state.lastHistorical ? '是' : '否'}

【最近对话/行动摘要】
${historyText}

【下一节拍】${nextBeat ? `第 ${nextBeat.n} 幕 · ${nextBeat.title} / ${nextBeat.en}
- 真实锚点：${nextBeat.anchor}
- 真实历史行动（${role}）：${nextHistorical}
- 下一节拍事实：${nextBeat.facts}
- 下一节拍可解锁卷宗：
${nextFiles}
- 下一节拍的三位顾问（必须各给一条建议）：` : '（这是最后一幕，不再有下一节拍；请写 ending。）'}
${advisorBlock || ''}
${selectedAdvisorBlock}

【核心人物设定】
${core}

【辩护律师顾问席（虚构）】
${advisorBlock || '（最后一幕不需要新建议。）'}
${selectedAdvisorBlock}

【写作提醒】
- 如果玩家点击的是“按记录”建议，历史线应当推进，写真实发生的事；如果玩家自由发挥，写符合人物性格的后果，但不要强行把玩家拉回历史。
- 玩家的行动可能失败、被主席打断、被记者追问，也可能意外得分。不要每次都让玩家赢。
- 这一轮不要结束整场听证会，除非这是最后一幕。
- 不要复述 CASE_FACTS 全文。让背景从角色的嘴里、文件编号里、停顿里露出来。`;

  return [
    { role: 'system', content: system },
    { role: 'user', content: user }
  ];
}

/* ------------------------------------------------------------------ */
/* VALIDATION / STATE                                                  */
/* ------------------------------------------------------------------ */

const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

export function pickEndingKey(state) {
  const fidelity = Number(state?.fidelity ?? 100);
  const momentum = Number(state?.momentum ?? 0);
  if (momentum <= -2) return 'damage';
  if (fidelity >= 75) return 'canon';
  if (fidelity >= 45) return 'control';
  return 'wild';
}

export function fallbackStoryResult({ beatIndex, nextBeat, state, role }) {
  const beat = BEATS[beatIndex] || BEATS[0];
  const endingKey = pickEndingKey(state);
  return {
    blocks: [{ type: 'narration', text: beat.fallbackNarration || beat.scene }],
    state_delta: { momentum: 0, fidelity: 0 },
    historical: true,
    unlocked_files: nextBeat ? [...nextBeat.files] : [],
    suggestions: nextBeat ? nextBeat.fallbackSuggestions.map((s) => ({ ...s })) : [],
    ending: nextBeat ? null : { ...STORY_ENDINGS[endingKey] },
    audit_note: 'AI 不可用，使用人工历史线保底。',
    source: 'fallback'
  };
}

export function normalizeStoryResult(raw, ctx) {
  const { beatIndex = 0, nextBeat = null, role = 'jensen', requestedHistorical = false, state = {}, lang = 'zh' } = ctx;
  if (!raw || typeof raw !== 'object') throw new Error('AI 没有返回 JSON 对象');

  let blocks = [];
  if (Array.isArray(raw.blocks)) blocks = raw.blocks;
  else if (typeof raw.narration === 'string') blocks = [{ type: 'narration', text: raw.narration }];
  if (Array.isArray(raw.dialogue)) {
    for (const d of raw.dialogue) blocks.push({ type: 'dialogue', speaker: d.speaker, text: d.text });
  }
  const allowedSpeakers = new Set([...Object.keys(CHARACTERS), 'player', 'clerk', 'narrator']);
  blocks = blocks
    .filter((b) => b && (b.type === 'narration' || b.type === 'dialogue'))
    .map((b) => ({
      type: b.type,
      speaker: b.type === 'dialogue' ? String(b.speaker || 'jensen') : undefined,
      text: String(b.text || '').trim()
    }))
    .filter((b) => b.text.length >= 2 && (b.type === 'narration' || allowedSpeakers.has(b.speaker)))
    .slice(0, 10);
  if (!blocks.some((b) => b.type === 'narration')) {
    blocks.unshift({ type: 'narration', text: lang === 'en' ? 'The clerk opens the record.' : (BEATS[beatIndex]?.scene || '书记员翻开了记录。') });
  }
  if (!blocks.length) throw new Error('AI 没有返回有效叙事');

  const advisors = nextBeat ? nextBeat.advisors : [];
  const fallbackSuggestions = nextBeat ? nextBeat.fallbackSuggestions : [];
  const rawSugs = Array.isArray(raw.suggestions) ? raw.suggestions : [];
  let suggestions = [];
  if (nextBeat && lang === 'en') {
    const generic = [
      { text: 'Chairman, I ask the committee to read the record before I answer.', label: 'Procedure · Read the record' },
      { text: 'I will answer on a timeline: dates, documents, and who was present.', label: 'Facts · Timeline' },
      { text: 'I accept the narrow point and ask the committee to move to the next question.', label: 'Pragmatic · Narrow it' }
    ];
    suggestions = advisors.map((wanted, i) => {
      const s = rawSugs.find((x) => x && x.justice === wanted) || generic[i] || generic[0];
      return {
        justice: wanted,
        text: String(s.text || '').trim().slice(0, 260),
        label: String(s.label || 'Advisory').trim().slice(0, 28),
        historical: Boolean(s.historical)
      };
    });
    if (!suggestions.some((s) => s.historical) && suggestions.length) suggestions[0].historical = true;
    let seen = false;
    suggestions = suggestions.map((s) => {
      if (s.historical && !seen) { seen = true; return s; }
      return { ...s, historical: false };
    });
  } else if (nextBeat) {
    const used = new Set();
    for (let i = 0; i < advisors.length; i++) {
      const wanted = advisors[i];
      let s = rawSugs.find((x) => x && x.justice === wanted && !used.has(wanted));
      if (!s) s = fallbackSuggestions[i] || fallbackSuggestions.find((x) => x.justice === wanted);
      if (!s) s = {
        justice: wanted,
        text: '先把这一轮已经发生的事按日期读进记录，再决定下一步问什么。',
        label: '建议',
        historical: false
      };
      used.add(wanted);
      suggestions.push({
        justice: wanted,
        text: String(s.text || '').trim().slice(0, 260),
        label: String(s.label || '建议').trim().slice(0, 24),
        historical: Boolean(s.historical)
      });
    }
    // exactly one historical suggestion; if the AI marked none, restore the canonical one
    if (!suggestions.some((s) => s.historical)) {
      const canon = fallbackSuggestions.find((s) => s.historical);
      if (canon && suggestions.length) {
        const target = suggestions.find((s) => s.justice === canon.justice) || suggestions[0];
        target.text = canon.text;
        target.label = canon.label;
        target.historical = true;
      }
    }
    let seenHistorical = false;
    suggestions = suggestions.map((s) => {
      if (s.historical && !seenHistorical) { seenHistorical = true; return s; }
      return { ...s, historical: false };
    });
    if (!seenHistorical && suggestions.length) suggestions[0].historical = true;
  }

  let ending = null;
  if (!nextBeat) {
    const e = raw.ending || STORY_ENDINGS[pickEndingKey(state)];
    ending = {
      headline: String(e.headline || STORY_ENDINGS.canon.headline).trim().slice(0, 90),
      body: String(e.body || STORY_ENDINGS.canon.body).trim().slice(0, 340),
      outcome: String(e.outcome || STORY_ENDINGS.canon.outcome).trim().slice(0, 60)
    };
  }

  const delta = raw.state_delta && typeof raw.state_delta === 'object' ? raw.state_delta : {};
  const unlocked = nextBeat ? [...nextBeat.files] : [];

  return {
    blocks,
    state_delta: {
      momentum: clamp(Number(delta.momentum) || 0, -2, 2),
      fidelity: clamp(Number(delta.fidelity) || 0, -8, 8)
    },
    historical: Boolean(raw.historical ?? requestedHistorical),
    unlocked_files: [...new Set(unlocked)],
    suggestions,
    ending,
    audit_note: String(raw.audit_note || '').trim().slice(0, 300),
    source: 'ai'
  };
}

export function applyStoryState(prev, result, { historical = false, isOpening = false } = {}) {
  const base = {
    momentum: clamp(Number(prev?.momentum ?? 0), -3, 3),
    fidelity: clamp(Number(prev?.fidelity ?? 100), 0, 100),
    turns: Number(prev?.turns ?? 0) || 0,
    outbursts: Math.max(0, Number(prev?.outbursts ?? 0) || 0),
    flags: Array.isArray(prev?.flags) ? prev.flags.slice(0, 20) : [],
    lastHistorical: Boolean(historical)
  };
  const delta = result.state_delta || {};
  const aiFidelity = Number(delta.fidelity) || 0;
  const fidelityDelta = historical ? (6 + aiFidelity) : (-5 + Math.min(0, aiFidelity));
  // Returning to the scripted record stops the bleeding, but it does not
  // erase the fact that the player left it. The log keeps the gap.
  const fidelityCap = base.flags.includes('rejoined_record') ? 95 : 100;
  const next = isOpening ? {
    ...base,
    momentum: 0,
    fidelity: 100,
    turns: 0,
    lastHistorical: true
  } : {
    ...base,
    momentum: clamp(base.momentum + (Number(delta.momentum) || 0), -3, 3),
    fidelity: Math.min(clamp(base.fidelity + fidelityDelta, 0, 100), fidelityCap),
    turns: base.turns + 1,
    lastHistorical: Boolean(historical)
  };
  if (historical && !isOpening) next.flags.push('followed_history');
  if (!historical && !isOpening) next.flags.push('deviated_history');
  next.flags = [...new Set(next.flags)].slice(-20);
  return next;
}

export function storyFileFor(id) {
  return STORY_FILES[id] || null;
}

export function fileEvidence(id) {
  const f = STORY_FILES[id];
  if (!f) return null;
  return EVIDENCE_BY_ID[f.evidenceId] || null;
}

export function advisorFor(id) {
  return JUSTICES[id] || null;
}

export function beatFor(index) {
  return BEATS[index] || null;
}
