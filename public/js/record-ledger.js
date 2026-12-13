/**
 * PUBLIC RECORD LEDGER
 * --------------------
 * One place for every public-record anchor used by the two hearings.
 *
 * Rules:
 * - `quote` records are direct quotations from a public source. Do not
 *   paraphrase inside the quote fields.
 * - `fact` records are verifiable public facts, not quotations.
 * - `aftermath` records are statements made after the hearing. They must not
 *   be presented as things said inside the SCIF.
 * - The closed 12/10 Q&A has no public transcript. Only its public written
 *   opening statement, official notices and post-hearing statements belong
 *   in this ledger.
 *
 * `SCENE_RECORDS` maps a scene to its anchors, so the in-game "公开记录"
 * modal can show what the scene is standing on and what is reconstruction.
 */

const NPR_1201 = "https://text.npr.org/2026/12/04/nx-s1-6066030/jensen-huang-nvidia-house-testimony";
const NPR_1203 = "https://text.npr.org/nx-s1-6062183";
const DD_1210 = "https://ddindia.co.in/2026/12/us-lawmakers-blast-nvidia-despite-new-move-to-fight-chip-smuggling/";
const SBS_1210 = "https://news.sbs.co.kr/english/article.do?news_id=N1008888114";
const HILL_1210 = "https://hill.house.gov/news/documentsingle.aspx?DocumentID=10618";
const CBS_1210 = "https://www.cbsnews.com/news/nvidia-jensen-huang-house-intelligence-committee-classified-hearing/";
const HPSCI_NOTICE = "https://intelligence.house.gov/2026/12/04/nvidias-jensen-huang-set-to-appear-for-classified-hearing-before-house-intel-committee-on-december-10/";
const FT_SINGAPORE = "https://www.ft.com/content/dbde7a30-548c-4f9d-a4be-7898a0c24dcf";
const CGTN_REINSTATEMENT = "https://news.cgtn.com/news/2026-11-23/news-1SjqPxGC9MI/p.html";

export const RECORDS = [
  {
    id: "R-1201-138",
    date: "2026-12-04",
    speaker: "house-committees",
    kind: "fact",
    venueZh: "众议院外交事务委员会 + 中国问题特别委员会（12/1 闭门访谈记录，12/4 公开）",
    venueEn: "House Foreign Affairs + Select Committee on China (12/1 closed interview, released 12/4)",
    zh: "公开记录统计：黄仁勋在近 12 小时闭门访谈中说“I do not recall”138 次，“I don’t know”122 次。",
    en: "The released transcript records 138 uses of “I do not recall” and 122 uses of “I don’t know” during the nearly 12-hour closed interview.",
    source: "NPR, 2026-12-04",
    url: NPR_1201,
    noteZh: "数字来自委员会公开新闻稿与记录统计；不是游戏虚构。",
    noteEn: "The counts come from the committees’ public release and transcript review; they are not game invention."
  },
  {
    id: "R-1201-DEVICES",
    date: "2026-12-04",
    speaker: "jensen",
    kind: "quote",
    venueZh: "12/1 闭门访谈记录（12/4 公开）",
    venueEn: "12/1 closed interview transcript (released 12/4)",
    zh: "“我不认为如此（I do not believe so）。”——被问 Alice Huang 是否曾在无人监督下接触设备；随后被追问是否曾在有她、且设备在场的房间里睡着时，他说相信 2024 年在上海发生过。",
    en: "“I do not believe so.” — on whether Alice Huang ever had unmonitored access to his devices; pressed later on whether he fell asleep in a room with her and his devices present, he said he believed it happened in Shanghai in 2024.",
    source: "NPR, 2026-12-04",
    url: NPR_1201,
    noteZh: "记录公开后的关键矛盾；12/4 架空续会的第一幕就建立在这句上。",
    noteEn: "The key contradiction after the transcript release; the alternate 12/4 continuation builds its first scene on it."
  },
  {
    id: "R-1201-AFFAIR",
    date: "2026-12-04",
    speaker: "jensen",
    kind: "quote",
    venueZh: "12/1 闭门访谈记录（12/4 公开）",
    venueEn: "12/1 closed interview transcript (released 12/4)",
    zh: "“我不愿这么说。我后悔。” / “我从未想过她是中国情报人员、资产或间谍。”",
    en: "“I’m not proud to say it. I regret it.” / “It never crossed my mind that she was a Chinese intelligence agent or asset or spy.”",
    source: "NPR, 2026-12-04",
    url: NPR_1201,
    noteZh: "直接引语。用于理解 12/10 书面道歉与 12/4 对“是否构成安全风险”的追问。",
    noteEn: "Direct quotation. It anchors the 12/10 written apology and the 12/4 questions about whether the relationship was a security risk."
  },
  {
    id: "R-1201-BRIEFING",
    date: "2026-12-04",
    speaker: "jensen",
    kind: "fact",
    venueZh: "12/1 闭门访谈记录（12/4 公开）",
    venueEn: "12/1 closed interview transcript (released 12/4)",
    zh: "黄仁勋称他从未收到美国政府就 Alice Huang 关系给他的反情报通报（counterintelligence debriefing）；他还称自己经常删除信息，但不记得是否删过与总统的信息。",
    en: "Huang said he never received a U.S. government counterintelligence debriefing about the Alice Huang relationship; he also said he routinely deleted messages but could not recall whether he deleted messages with the president.",
    source: "NPR, 2026-12-04",
    url: NPR_1201,
    noteZh: "12/10 第三幕“有没有 defensive briefing”的公开事实底本。",
    noteEn: "The public factual basis for the 12/10 scene asking whether he received a defensive briefing."
  },
  {
    id: "R-1203-SMUGGLE",
    date: "2026-12-03",
    speaker: "jensen",
    kind: "quote",
    venueZh: "参议院银行委员会公开听证",
    venueEn: "Senate Banking Committee public hearing",
    zh: "“很遗憾，我确实相信，有装着我们的芯片的电脑正在被走私。”",
    en: "“Regretfully, I do believe that computers are being smuggled with our chips in it.”",
    source: "NPR, 2026-12-03",
    url: NPR_1203,
    noteZh: "黄仁勋首次公开承认芯片可能被走私；12/4 第八幕的直接来源。",
    noteEn: "Huang’s first public acknowledgment that Nvidia chips could be smuggled; the direct source for 12/4 scene eight."
  },
  {
    id: "R-1203-MEGASPEED",
    date: "2026-12-03",
    speaker: "jensen",
    kind: "fact",
    venueZh: "参议院银行委员会公开听证",
    venueEn: "Senate Banking Committee public hearing",
    zh: "黄仁勋称 2024 年知道政府调查 Megaspeed；公司后来发现 Megaspeed 不愿让 NVIDIA 检查其数据中心的部分芯片；NVIDIA 于 2025 年 6 月把 Megaspeed 列入 no-sell 名单。",
    en: "Huang said he became aware in 2024 of a government investigation into Megaspeed; the company later learned Megaspeed did not want Nvidia to inspect some chips at its data centers; Nvidia put Megaspeed on a no-sell list in June 2025.",
    source: "NPR, 2026-12-03",
    url: NPR_1203,
    noteZh: "时间线锚点；用于 12/4 第六幕与 12/10 第六幕。",
    noteEn: "Timeline anchor for 12/4 scene six and 12/10 scene six."
  },
  {
    id: "R-1203-CLEARANCE",
    date: "2026-12-03",
    speaker: "jensen",
    kind: "fact",
    venueZh: "参议院银行委员会公开听证",
    venueEn: "Senate Banking Committee public hearing",
    zh: "黄仁勋称自己持有安全许可，并称律师建议他不需要在外国联系人栏披露这段关系；Cortez Masto 追问“也许你的律师需要看看法律”。",
    en: "Huang said he held a security clearance and that his attorneys advised him the relationship did not need to be disclosed in the foreign-contacts section; Cortez Masto replied that perhaps his attorneys needed to look at the law.",
    source: "NPR, 2026-12-03",
    url: NPR_1203,
    noteZh: "12/4 第三、四幕与 12/10 第五幕的公开事实底本。",
    noteEn: "Public factual basis for 12/4 scenes three and four and 12/10 scene five."
  },
  {
    id: "R-1203-CORTEZ",
    date: "2026-12-03",
    speaker: "cortez",
    kind: "quote",
    venueZh: "参议院银行委员会公开听证",
    venueEn: "Senate Banking Committee public hearing",
    zh: "“你的判断力、可信度、诚实度，今天都受到严重质疑……我真的不知道，这是刻意视而不见，还是纯粹无能。”",
    en: "“Your judgment, your trustworthiness, your truthfulness, is coming into serious doubt today… I don’t know honestly whether it is willful blindness or just plain incompetence.”",
    source: "NPR, 2026-12-03",
    url: NPR_1203,
    noteZh: "Cortez Masto 的公开原话；用于校准她在游戏中的语气。",
    noteEn: "Cortez Masto’s public wording; used to calibrate her in-game voice."
  },
  {
    id: "R-1203-SCOTT",
    date: "2026-12-03",
    speaker: "scott",
    kind: "quote",
    venueZh: "参议院银行委员会公开听证",
    venueEn: "Senate Banking Committee public hearing",
    zh: "“如果国家安全受到损害——不管是有意还是无意——你可以选择做清理者，或者做掩盖者。”",
    en: "“If national security was jeopardized, wittingly or unwittingly, you can be part of the cleanup crew or the cover-up crew.”",
    source: "NPR, 2026-12-03",
    url: NPR_1203,
    noteZh: "主席 Tim Scott 的公开原话；不是游戏编剧台词。",
    noteEn: "Chair Tim Scott’s public wording; not a game-written line."
  },
  {
    id: "R-1203-WARREN",
    date: "2026-12-03",
    speaker: "warren",
    kind: "quote",
    venueZh: "参议院银行委员会公开听证",
    venueEn: "Senate Banking Committee public hearing",
    zh: "“你是世界上唯一一个不读自己公司头版新闻的 CEO 吗？”",
    en: "“Are you the only CEO in the world who doesn’t read front-page stories about your own business?”",
    source: "NPR, 2026-12-03",
    url: NPR_1203,
    noteZh: "Warren 的公开原话；用于校准她在游戏中的追问方式。",
    noteEn: "Warren’s public wording; used to calibrate her in-game questioning."
  },
  {
    id: "R-1203-GALLEGO",
    date: "2026-12-03",
    speaker: "gallego",
    kind: "quote",
    venueZh: "参议院银行委员会公开听证",
    venueEn: "Senate Banking Committee public hearing",
    zh: "“作为这个国家培养出的最有权势、最聪明的 CEO 之一，你对很多会让自己难堪的事情似乎都记不起来。”",
    en: "“For one of the most powerful, smartest CEOs that this country has ever produced, you seem to not have any recall of a lot of things that are going to be very inconvenient.”",
    source: "NPR, 2026-12-03",
    url: NPR_1203,
    noteZh: "公开原话。Gallego 不在 12/4 的固定参议员席中，但作为公开语境保留。",
    noteEn: "Public wording. Gallego is not in the fixed 12/4 senator row, but the quote is kept as public context."
  },
  {
    id: "R-1203-KENNEDY",
    date: "2026-12-03",
    speaker: "kennedy",
    kind: "quote",
    venueZh: "参议院银行委员会公开听证",
    venueEn: "Senate Banking Committee public hearing",
    zh: "“我没有不敬的意思，但你觉得猫王还活着吗？” / “你觉得晚上出发就能登陆太阳吗？”",
    en: "“I don’t mean any disrespect, but do you think Elvis is still alive?” / “Do you think you can land on the sun if you go at night?”",
    source: "NPR, 2026-12-03",
    url: NPR_1203,
    noteZh: "Kennedy 的公开原话；游戏保留了 Elvis 这一句，并把它放在正确的问话人身上。",
    noteEn: "Kennedy’s public wording; the game keeps the Elvis line and puts it on the correct questioner."
  },
  {
    id: "R-1203-LUMMIS",
    date: "2026-12-03",
    speaker: "jensen",
    kind: "quote",
    venueZh: "参议院银行委员会公开听证",
    venueEn: "Senate Banking Committee public hearing",
    zh: "“我需要更小心。我们变成的这家公司，已经不是我当年创建的那家公司了。”",
    en: "“I need to be more careful. The company that we became is not the company I built.”",
    source: "NPR, 2026-12-03",
    url: NPR_1203,
    noteZh: "黄仁勋对 Lummis 参议员的公开回答；12/10“是否天真”一幕的对照。",
    noteEn: "Huang’s public answer to Senator Lummis; a reference point for the 12/10 “naive” scene."
  },
  {
    id: "R-1203-DOJ",
    date: "2026-12-03",
    speaker: "jensen",
    kind: "fact",
    venueZh: "参议院银行委员会公开听证",
    venueEn: "Senate Banking Committee public hearing",
    zh: "黄仁勋称“据我所知没有”被告知自己是调查目标；司法部已就芯片走私调查向 NVIDIA 发出传票，公司配合调查但据报道不被视为目标。",
    en: "Huang said “not to my knowledge” he had been told he was a target; DOJ has subpoenaed Nvidia in the chip-smuggling investigation, and the company is cooperating but reportedly not viewed as a target.",
    source: "NPR, 2026-12-03",
    url: NPR_1203,
    noteZh: "12/4 第十二幕与 12/10 第九幕的事实底本。",
    noteEn: "Factual basis for 12/4 scene twelve and 12/10 scene nine."
  },
  {
    id: "R-1203-TRUMP",
    date: "2026-12-03",
    speaker: "trump",
    kind: "fact",
    venueZh: "参议院银行委员会公开听证期间",
    venueEn: "During the Senate Banking Committee hearing",
    zh: "特朗普在 Truth Social 发帖支持黄仁勋，称他是芯片产业的“Babe Ruth”；NVIDIA 曾向白宫舞厅项目捐赠 2500 万美元，这些关系在听证中被追问。",
    en: "Trump posted on Truth Social supporting Huang and calling him the “Babe Ruth” of the chip industry; Nvidia’s $25 million donation to the White House ballroom project was also raised at the hearing.",
    source: "NPR, 2026-12-03",
    url: NPR_1203,
    noteZh: "公开事实与公开帖文；用于 12/4 第九、十幕的政治压力背景。",
    noteEn: "Public fact and public post; used for the political-pressure context in 12/4 scenes nine and ten."
  },
  {
    id: "R-1203-VANCE",
    date: "2026-12-03",
    speaker: "jensen",
    kind: "fact",
    venueZh: "参议院银行委员会公开听证",
    venueEn: "Senate Banking Committee public hearing",
    zh: "黄仁勋称在辞去 CEO 的 11 天里与特朗普通话、与副总统 Vance 通话；Vance 表示政府愿意向董事会保证他回归不构成国家安全风险。",
    en: "Huang said he spoke with Trump and Vice President Vance during the 11 days he was not CEO; Vance indicated the administration would be willing to assure the board that his return would not pose a national-security risk.",
    source: "NPR, 2026-12-03",
    url: NPR_1203,
    noteZh: "12/4 第十幕的公开事实底本；不把通话内容扩写成未经报道的细节。",
    noteEn: "Public factual basis for 12/4 scene ten; the game does not invent undisclosed call details."
  },
  {
    id: "R-1203-REINSTATEMENT",
    date: "2026-11-23",
    speaker: "nvidia-board",
    kind: "fact",
    venueZh: "NVIDIA 董事会 / 公开报道",
    venueEn: "NVIDIA board / public reporting",
    zh: "黄仁勋于 2026-11-12 辞去 CEO；11-17 董事会称不打算让他复职；11-22 特朗普公开支持；11-23 董事会恢复其 CEO 与董事职务。",
    en: "Huang resigned as CEO on November 12, 2026; on November 17 the board said it did not plan to reinstate him; Trump publicly backed him on November 22; the board reinstated him as CEO and director on November 23.",
    source: "CGTN / public reporting, 2026-11-23",
    url: CGTN_REINSTATEMENT,
    noteZh: "时间线锚点；用于 12/4 第九、十幕。",
    noteEn: "Timeline anchor for 12/4 scenes nine and ten."
  },
  {
    id: "R-1203-SINGAPORE",
    date: "2026-12-03",
    speaker: "public-record",
    kind: "fact",
    venueZh: "参议院银行委员会公开听证 / FT 报道",
    venueEn: "Senate Banking Committee hearing / FT reporting",
    zh: "NVIDIA 曾把约 22% 的季度收入开票到新加坡（约 78 亿美元），而新加坡本地算力需求远低于这个数字；该差异是转运调查的核心之一。",
    en: "Nvidia once billed about 22% of quarterly revenue to Singapore — roughly $7.8 billion — while local compute demand was far smaller; the gap is central to the transshipment inquiry.",
    source: "Financial Times / Senate record",
    url: FT_SINGAPORE,
    noteZh: "12/4 第七幕的事实底本；具体问答仍为戏剧化重演。",
    noteEn: "Factual basis for 12/4 scene seven; the specific exchange is still a dramatization."
  },
  {
    id: "R-1210-INFRA",
    date: "2026-12-10",
    speaker: "jensen",
    kind: "quote",
    venueZh: "众议院情报委员会闭门会 · 公开书面开场陈述",
    venueEn: "HPSCI closed hearing · public written opening statement",
    zh: "“英伟达已经不只是一家成功的美国科技公司，它成了全世界的关键基础设施，也是美国国家安全的支柱。”",
    en: "“NVIDIA is no longer merely a successful American tech company; it has become critical infrastructure for the entire world and a pillar of U.S. national security.”",
    source: "SBS News, 2026-12-11; Rep. French Hill release, 2026-12-12",
    url: SBS_1210,
    noteZh: "公开书面声明节选，不是闭门问答。Hill 12/12 新闻稿也引述“critical infrastructure”。",
    noteEn: "Excerpt from the public written statement, not the closed Q&A. Hill’s 12/12 release also quotes “critical infrastructure.”"
  },
  {
    id: "R-1210-APOLOGY",
    date: "2026-12-10",
    speaker: "jensen",
    kind: "quote",
    venueZh: "众议院情报委员会闭门会 · 公开书面开场陈述",
    venueEn: "HPSCI closed hearing · public written opening statement",
    zh: "“我和 Alice Huang 的婚外情是一个严重的个人错误。它也反映出我在安全问题上判断力很差。”",
    en: "“My affair with Alice Huang was a serious personal mistake. It also reflected poor judgment about security.”",
    source: "Reuters via DD India, 2026-12-11",
    url: DD_1210,
    noteZh: "公开书面声明原句；游戏把它作为 12/10 第一、二幕的语气底本。",
    noteEn: "Public written-statement line; the game uses it as the voice anchor for 12/10 scenes one and two."
  },
  {
    id: "R-1210-CAREFUL",
    date: "2026-12-10",
    speaker: "jensen",
    kind: "quote",
    venueZh: "众议院情报委员会闭门会 · 公开书面开场陈述",
    venueEn: "HPSCI closed hearing · public written opening statement",
    zh: "“I should have been more careful. I’m sorry.”",
    en: "“I should have been more careful. I’m sorry.”",
    source: "SBS News, 2026-12-11",
    url: SBS_1210,
    noteZh: "公开书面声明原句；游戏默认道歉卡据此。",
    noteEn: "Public written-statement line; the default apology card follows it."
  },
  {
    id: "R-1210-CLOUD",
    date: "2026-12-10",
    speaker: "jensen",
    kind: "quote",
    venueZh: "众议院情报委员会闭门会 · 公开书面开场陈述",
    venueEn: "HPSCI closed hearing · public written opening statement",
    zh: "“云服务商不能转售它并不拥有的系统。”",
    en: "“A cloud provider cannot resell systems it does not own.”",
    source: "Reuters via DD India, 2026-12-11",
    url: DD_1210,
    noteZh: "公开书面声明原句；12/10 Vera Rubin 一幕的机制说明。",
    noteEn: "Public written-statement line; the mechanism described in the 12/10 Vera Rubin scene."
  },
  {
    id: "R-1210-VISIBILITY",
    date: "2026-12-10",
    speaker: "jensen",
    kind: "quote",
    venueZh: "众议院情报委员会闭门会 · 公开书面开场陈述",
    venueEn: "HPSCI closed hearing · public written opening statement",
    zh: "NVIDIA 的目标是获得“对每一套系统在哪里、谁在使用它的可见性”。",
    en: "Nvidia’s goal was “visibility into where every system is and who is using it.”",
    source: "Reuters via DD India, 2026-12-11",
    url: DD_1210,
    noteZh: "公开书面声明原句；不是闭门问答泄露。",
    noteEn: "Public written-statement line; not a leak from the closed Q&A."
  },
  {
    id: "R-1210-HIMES",
    date: "2026-12-10",
    speaker: "himes",
    kind: "aftermath",
    venueZh: "闭门会结束后对记者",
    venueEn: "To reporters after the closed hearing",
    zh: "“从开始到结束，这是一场反情报灾难。这是政府在保护我们最敏感资产方面的重大失败。”",
    en: "“From start to finish, this is a counterintelligence catastrophe. This is a massive failure on the part of the government to protect one of our most sensitive equities.”",
    source: "Reuters via DD India, 2026-12-11",
    url: DD_1210,
    noteZh: "会后公开声明，不是 SCIF 室内的发言。",
    noteEn: "Post-hearing public statement, not a line spoken inside the SCIF."
  },
  {
    id: "R-1210-FALLON",
    date: "2026-12-10",
    speaker: "fallon",
    kind: "aftermath",
    venueZh: "闭门会结束后对记者",
    venueEn: "To reporters after the closed hearing",
    zh: "“NVIDIA CEO 的天真令人震惊。我不知道这算不算犯罪，但这丝毫没有让我感到安心。”",
    en: "“The naivete of Nvidia’s CEO is remarkable and stunning, and I don’t know if it’s criminal or not, but it’s nothing that gave me any comfort at all.”",
    source: "Reuters via DD India, 2026-12-11",
    url: DD_1210,
    noteZh: "会后公开声明，不是 SCIF 室内的发言。",
    noteEn: "Post-hearing public statement, not a line spoken inside the SCIF."
  },
  {
    id: "R-1210-CRAWFORD",
    date: "2026-12-10",
    speaker: "crawford",
    kind: "aftermath",
    venueZh: "闭门会结束后对记者",
    venueEn: "To reporters after the closed hearing",
    zh: "“已经向黄先生说得再清楚不过：委员会对他和 NVIDIA 有重大期待，要保护让美国保持领先的先进技术。”",
    en: "“It was made abundantly clear to Mr. Huang the significant expectations this committee has of him and his company to safeguard the US advanced technology that makes the US a leader in this space.”",
    source: "Reuters via DD India, 2026-12-11",
    url: DD_1210,
    noteZh: "Crawford 会后公开原话；他也表示对黄无法回答所有问题感到失望。",
    noteEn: "Crawford’s public post-hearing wording; he also said he was disappointed Huang could not answer all questions."
  },
  {
    id: "R-1210-HILL",
    date: "2026-12-12",
    speaker: "hill",
    kind: "aftermath",
    venueZh: "众议员 French Hill 新闻稿",
    venueEn: "Rep. French Hill press release",
    zh: "“黄先生在开场陈述中把 NVIDIA 称为‘关键基础设施’。然而，我离开听证会时的明确印象是：NVIDIA 的公司治理、合规基础设施和安全实践，与这家公司对美国国家安全的重要性并不相称。”",
    en: "“In his opening statement, Mr. Huang described Nvidia as ‘critical infrastructure.’ Yet, I left the hearing with the distinct impression that Nvidia’s corporate governance, compliance infrastructure, and security practices are not commensurate with the company’s importance to America’s national security.”",
    source: "Rep. French Hill, 2026-12-12",
    url: HILL_1210,
    noteZh: "会后公开声明；同时确认“critical infrastructure”来自开场陈述。",
    noteEn: "Post-hearing public statement; it also confirms “critical infrastructure” came from the opening statement."
  },
  {
    id: "R-1210-NOTRANSCRIPT",
    date: "2026-12-10",
    speaker: "hpsci",
    kind: "fact",
    venueZh: "众议院情报委员会闭门会",
    venueEn: "HPSCI closed hearing",
    zh: "12/10 为 classified 闭门会，没有公开 transcript。公开可核对的是书面开场陈述、议员会后发言和官方通知。",
    en: "The December 10 session was a classified closed hearing with no public transcript. What is public are the written opening statement, members’ post-hearing remarks, and official notices.",
    source: "HPSCI notice / CBS News, 2026-12-10",
    url: HPSCI_NOTICE,
    noteZh: "这是 12/10 章节的边界：室内问答是重构，不是泄露记录。",
    noteEn: "This is the 12/10 boundary: the in-room exchanges are reconstruction, not a leaked record."
  },
  {
    id: "R-1210-LUTNICK",
    date: "2026-12-17",
    speaker: "public-record",
    kind: "notice",
    venueZh: "参议院银行委员会 · 商务部长 Lutnick",
    venueEn: "Senate Banking Committee · Commerce Secretary Lutnick",
    zh: "Lutnick 预计于 12/17 在参议院银行委员会接受问询；是否公开、是否宣誓仍待确认。",
    en: "Lutnick is expected before the Senate Banking Committee on December 17; whether the session is public or sworn is still unconfirmed.",
    source: "Public schedule / reporting",
    url: NPR_1201,
    noteZh: "作为结尾的下一场记录提示；本作尚未把它做成章节。",
    noteEn: "Used only as the next-record teaser; not yet a playable chapter."
  }
];


export const SCENE_RECORDS = {
  "1204:C01": ["R-1201-138", "R-1201-DEVICES"],
  "1204:C02": ["R-1201-DEVICES", "R-1201-BRIEFING"],
  "1204:C03": ["R-1203-CLEARANCE", "R-1203-CORTEZ"],
  "1204:C04": ["R-1203-CLEARANCE"],
  "1204:C05": ["R-1201-AFFAIR", "R-1203-MEGASPEED"],
  "1204:C06": ["R-1203-MEGASPEED"],
  "1204:C07": ["R-1203-SINGAPORE"],
  "1204:C08": ["R-1203-SMUGGLE"],
  "1204:C09": ["R-1203-REINSTATEMENT", "R-1203-TRUMP"],
  "1204:C10": ["R-1203-VANCE", "R-1203-REINSTATEMENT"],
  "1204:C11": ["R-1203-KENNEDY", "R-1203-LUMMIS"],
  "1204:C12": ["R-1203-DOJ"],
  "1210:H01": ["R-1210-INFRA", "R-1210-APOLOGY", "R-1210-CAREFUL"],
  "1210:H02": ["R-1210-APOLOGY"],
  "1210:H03": ["R-1201-BRIEFING", "R-1210-NOTRANSCRIPT"],
  "1210:H04": ["R-1201-DEVICES"],
  "1210:H05": ["R-1203-CLEARANCE"],
  "1210:H06": ["R-1203-MEGASPEED"],
  "1210:H07": ["R-1210-CLOUD", "R-1210-VISIBILITY"],
  "1210:H08": ["R-1203-LUMMIS"],
  "1210:H09": ["R-1203-DOJ"],
  "1210:H10": ["R-1210-HILL", "R-1210-NOTRANSCRIPT"],
  "1210:H11": ["R-1210-HIMES", "R-1210-NOTRANSCRIPT"],
  "1210:H12": ["R-1210-CRAWFORD", "R-1210-FALLON", "R-1210-HILL", "R-1210-NOTRANSCRIPT"]
};

export const FULL_RECORD_LINKS = {
  "1204": {
    labelZh: "打开 12/1 闭门访谈公开 transcript",
    labelEn: "Open the public 12/1 closed-interview transcript",
    url: "https://www.scribd.com/document/1104073157/Jensen-Huang-Full-Transcribed-Interview-Redacted"
  },
  "1210": {
    labelZh: "打开 HPSCI 12/10 闭门会通知（无公开 transcript）",
    labelEn: "Open the HPSCI 12/10 closed-hearing notice (no public transcript)",
    url: HPSCI_NOTICE
  }
};

export const HEARING_RECORD_NOTE = {
  "1204": {
    zh: "12/4 续会本身是架空推演；可核对的是 12/1 闭门记录与 12/3 公开听证。引文卡只列公开来源，中文引文为游戏内翻译、英文原句为准，其余议员/玩家台词为戏剧化演绎。",
    en: "The December 4 continuation is alternate-history fiction. What can be checked are the December 1 closed-interview transcript and the December 3 public hearing. Quote cards list public sources only; Chinese quotes are in-game translations, and the English source text controls. The rest of the exchanges are dramatization."
  },
  "1210": {
    zh: "12/10 是 classified 闭门会，没有公开 transcript。引文卡只列公开书面声明、官方通知与议员会后发言，中文引文为游戏内翻译、英文原句为准；室内的具体问答是重构。",
    en: "December 10 was a classified closed hearing with no public transcript. Quote cards list only the public written statement, official notices, and members’ post-hearing remarks; Chinese quotes are in-game translations, and the English source text controls. The in-room exchanges are reconstruction."
  }
};

const BY_ID = new Map(RECORDS.map((r) => [r.id, r]));

export function recordKindLabel(kind, lang = "zh") {
  const labels = {
    zh: { quote: "直接引语", fact: "公开事实", aftermath: "会后声明", notice: "官方通知" },
    en: { quote: "DIRECT QUOTE", fact: "PUBLIC FACT", aftermath: "AFTER THE HEARING", notice: "OFFICIAL NOTICE" }
  };
  return labels[lang]?.[kind] || labels.zh[kind] || kind;
}

export function recordsFor(hearingId, sceneId) {
  const ids = SCENE_RECORDS[`${hearingId}:${sceneId}`] || [];
  return ids.map((id) => BY_ID.get(id)).filter(Boolean);
}

export function recordById(id) {
  return BY_ID.get(id) || null;
}
