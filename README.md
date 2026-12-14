# 逆转听证会 · 两场听证 / TURNAROUND HEARING — THE RECORD

> 2026 年 12 月 4 日，华盛顿 Hart 216。
> 真实世界在这一天公布的是众议院闭门记录；本作把它推演成一场**架空的参议院续会**。
> 你坐在证人席。**这一次，决定谁在说谎的，是你。**（参议员质询模式尚未完成，入口按钮暂时隐藏。）

**GitHub:** [fishender/turnaround-hearing](https://github.com/fishender/turnaround-hearing) · **无 Key 静态试玩：** https://fishender.github.io/turnaround-hearing/

**Version:** v2.6.0 · [Changelog](CHANGELOG.md) · [Release policy](docs/RELEASING.md) · [Hearing timeline](docs/HEARINGS.md)

**License:** code **MIT** · original narrative/prompts/docs **CC BY-NC-SA 4.0** · third-party photos, quotes and likenesses excluded. See [`NOTICE`](NOTICE).

一个 **叙事优先**、由 DeepSeek 实时驱动的《逆转裁判》式美国参议院听证会游戏。

- 故事背景、真实录音摘要、账本、推文、董事会声明——全部藏在可翻阅的 **卷宗道具** 里，主画面只给你娓娓道来的文字和角色对白。
- **第一人称证人席**：前方是议席上排开的参议员，谁发言谁放大；脚下是证人桌，前方是记者席的长枪短炮。
- 左侧是 **辩护律师顾问席**：3 位轮流出现的真实辩护律师（游戏化扮演，池中共 5 位）实时给出行动建议。你可以直接点一张卡片，也可以自己写。
- 右侧是 **文件架**：背景事实只在卷宗文件里；主画面不灌设定。
- 12/4 章节默认沿 **2026-12-03 公开听证 + 2026-12-04 闭门记录** 的真实节拍推进；一旦你自由发挥，DeepSeek 会立刻按每个人物的人设与立场继续推演，不强行拉回历史。12/10 章节是 **HPSCI 闭门会固定重构**，不开放即兴。
- 每一轮都写入 **服务端日志文件**：完整提示词、AI 原始输出、归一化结果、玩家选择、状态变化，方便倒查逻辑。

---

## 现在怎么玩

需要 Node.js 22+，无第三方依赖（B站弹幕桥使用 Node 内置 WebSocket）。

```bash
git clone https://github.com/fishender/turnaround-hearing.git
cd turnaround-hearing
npm start
```

**http://127.0.0.1:4173**

如果需要从局域网访问，可以启动时设置访问口令，入口形如：

**http://<你的局域网 IP>:4173/?token=<你的访问口令>**

1. 打开先弹 **DeepSeek Key 设置**。检测到服务端 Key（环境变量或 DSH 凭据）可直接点“开始游戏”；也可以填自己的 Key。没有 Key 不能进入。
2. 标题页选择 **以黄仁勋出庭**。**以参议员质询** 模式目前尚未完成，入口按钮已隐藏，避免进入未完成的功能。
3. 一进画面就是证人席视角：前方一排参议员，谁提问谁放大；桌面下方是 **大字提问字幕**（移动端在画面上方），左侧是 3 张 **律师建议**，右侧是 **文件架**，下方是输入框。
4. 点左侧建议直接发送；或在底部输入框自由写一句话/一个动作，按 Enter。**进入听证会、每轮回答完成、从文件弹窗返回后，输入框会自动获得焦点**；不需要每次用鼠标点一下。**输入框留空直接点“发言”** 时，记录模式会自动采用“按记录”默认卡，自由模式会自动采用第一条建议。
5. 想查背景点右侧文件；想回看全文点 **记录**；想倒查点 **日志**。
6. 12/4 章节默认路径 12 幕（对应 6 个节拍，每个节拍 1–3 幕）；点“自动播放”可像录像一样走完。自由发挥后按 6 个节拍继续推演，最后生成报纸结局，并提供 Markdown / JSONL 日志下载。12/10 章节为 12 幕固定重构，每幕一张“按公开记录”卡。

## 立即试玩（无需 Key）

如果只是想先看两场听证会长什么样，不需要安装 Node、不需要 DeepSeek Key：

**https://fishender.github.io/turnaround-hearing/**

静态试玩**直接复用正式版的完整布局**：同样的参议员席、证人席、左侧律师建议、右侧文件架、底部输入框和右下角对话记录。输入框变灰，但**底部“发言”按钮可点**：它默认使用第一张“默认 · 按记录”律师卡；每幕另有 **3 张律师建议 + 3 句预写“心里话”**（粗口 / 嘲弄 / 挑衅）：

- 点“发言”：按第一张律师卡（真实记录/公开记录口径）回答；分支出现后按钮变成“下一幕”；
- 选律师建议：按程序推进，不累计警告；
- 选心里话：议员会按人设反应，累计现场警告；
- 所有内容都是固定分支，不能自己写；
- 顶部/底部/结局都会明确提示：**带 Key 才能输入自己的下一句，让 AI 现场回应**。

12/10 的 12 幕律师备选是逐幕写的，不使用循环通用句；默认卡明确标为“默认 · 按公开记录”，避免把闭门重构说成已公开 transcript。开场还会显示已核实来源的书面声明原话：“英伟达已经不只是一家成功的美国科技公司，它成了全世界的关键基础设施，也是美国国家安全的支柱。”

公开记录不再靠零散补句：`public/js/record-ledger.js` 维护 **29 条可核对锚点**，24 幕每一幕都能打开 **“公开记录 / Public record”**，看到本幕的直接引语、公开事实、会后声明、日期和来源；哪些是重构也写在卡片底部。完整矩阵见 **[docs/PUBLIC-RECORD.md](docs/PUBLIC-RECORD.md)**。

带 Key 后能做什么：

- 自由输入、DeepSeek 实时回应、5 段警告、24 轮延长听证（12/4 章节）
- 12/10 闭门会即使带 Key 也保持固定重构，因为真实闭门会没有公开 transcript

完整版仍然从 GitHub 运行，见下一节。

## B站弹幕直播

`live.html` 是给 OBS 用的 1920×1080 直播布局：左边 1600×900 游戏，右边指令/最近弹幕栏，底部弹幕指令 ticker。观众发 **`1–3` 律师建议、`4–6` 心里话、`发言` 按记录回答、`N` 下一幕、`R` 重开**，游戏就跟着走。

技术上已经打通：**B站公开弹幕 WebSocket → Node 弹幕桥 → SSE → live.html → 游戏 demo 分支**，带 800ms 全局节流、2.5s 同用户节流、非指令弹幕忽略、结束后 15 秒自动重开。只用无 Key 分支，不会把任意弹幕发给 DeepSeek。

> 直播模式需要本机运行 Node 服务；GitHub Pages 静态演示没有 `/api/live/*`，不能直接读取 B站弹幕。

需要你自己完成：B站账号登录、直播实名/直播认证、在直播中心创建直播间、把推流地址和推流码填进 OBS。**我没有你的账号，不能代替实名认证、创建直播间或点开播；推流码也不要发到聊天或提交到仓库。**

完整步骤、OBS 配置、指令表和风控说明见 **[docs/LIVE.md](docs/LIVE.md)**。

## 两场听证 / 两个章节

标题页现在直接给两张听证卡：

| 章节 | 日期 | 形式 | 适合 |
|---|---|---|---|
| **12月4日 · 公开续会** | 2026-12-04 | 12 幕固定记录 + DeepSeek 自由发挥 | 想玩“逆转裁判式”自由质证、对骂、延长听证 |
| **12月10日 · 闭门听证** | 2026-12-10 | 12 幕固定公开记录重构，不开放即兴 | 想看 HPSCI 闭门会后的两党反应与 Vera Rubin 新模式 |

12/10 是 **classified hearing，没有公开 transcript**。游戏不假装知道密室里的真实问答：它只用黄仁勋的公开开场陈述、议员会后公开发言和公开报道做戏剧化重构，并在界面和结局中明确标注。完整时间线与“下一场公开听证”状态见 [`docs/HEARINGS.md`](docs/HEARINGS.md)。

---

经典证词模式（4 条证词、追问、出示证物、OBJECTION、S/A/B/C 结局）仍保留在：

**http://127.0.0.1:4173/classic.html**

---

## 语言 / Language

- **中文 / English** 开关在 Key 门、标题页、设置里；切换会刷新页面，并写入 `?lang=en` / `?lang=zh`。
- **中文模式**：默认 12 幕脚本、AI 自由分支、对白和叙事全部中文；英文引语会翻译，专有名词（人名、公司、机构缩写）保留。系统提示词会强制模型不得输出完整英文句子。
- **English mode**：默认 12 幕使用 `canonical.en.js` 的英文脚本；自由分支仍由 DeepSeek 生成，但服务端会再做一次翻译 pass，把 JSON 里的叙事、对白、建议、结局翻成英文，保留 speaker/justice/file ID。标题、Key 门、HUD、律师席、事实边界/来源、人物档案、设置、开场 138/122 修正、结局、文件标题、**卷宗卡片摘要与正文、记录/完整实录/日志弹窗、18 位人物分析**都已英文同步。
- 英文模式的卷宗正文已由 `public/js/evidence-en.js` 独立提供；英文自由分支会比中文多一次模型调用（生成 + 翻译）。旧版 `classic.html` 是独立旧剧本，仍以中文为主，不在主叙事路径内。

## 新版核心机制

### 1. 叙事优先，而不是面板堆叠

主界面只有：

- 第一人称证人席：前方议席上 8 位参议员一字排开，谁发言谁放大并移到中间；
- **大字提问字幕** + 两行现场记录（桌面在证人桌上方，移动端在参议员上方）；字幕优先显示真正提问的议员，不会把黄仁勋的回答当成问题；
- 左侧 **辩护律师顾问席**（3 张卡片，每轮刷新）；
- 底部 **申诉输入框**；
- 右侧 **文件架**；
- 前景 **记者摄像机**（AP / Reuters / C-SPAN / NBC / Getty / AFP），红点亮、闪光灯周期性闪。
- 右上 **卷宗 / 记录 / 日志 / 设置**。

没有证词网格、没有 24 张证物墙、没有多层 HUD。背景事实需要你主动打开文件。

### 2. 强制 Key 设置

页面加载后先弹 **DeepSeek Key** 弹窗，不点“开始游戏”不能进入。检测到本机 `DEEPSEEK_API_KEY` 或 DSH 凭据时可直接开始；也可以覆盖成自己的 Key。`测试连接` 会真实调一次 `/api/llm`。没有 Key 时开始按钮不可用。

### 3. 卷宗道具：背景只在文件里

初始只有 3 份设备相关文件；每推进一幕，解锁下一组：

- `S-01` 近 12 小时闭门记录摘录（138 / 122）
- `S-02` 众议院设备证词
- `S-03` Mast 主席传票威胁
- `S-04` 安全许可问卷
- `S-05` “I’m not sure, sir.”
- `F-01` 新加坡 22% 账本
- `F-02` Megaspeed 断供与黑名单
- `W-02` 董事会六天反转
- `W-03` Truth Social
- `W-04` H200 抽成时间线……共 16 份。

每份文件都可以 **引用到发言**，作为你下一轮行动的依据。AI 会看到你引用的具体文件，但不会在叙事里一次性倒出全部背景。

### 4. 辩护律师顾问席

5 位公开报道中黄仁勋的辩护律师，按各自真实履历写成 5 套顾问人格；每轮出现 3 位：

| 顾问 | 关键词 | 建议风格 |
| --- | --- | --- |
| Joshua A. Levy / 约书亚·A·莱维 | 程序、制度、窄问 | 要求原文入卷、只回答一个日期/动作、保护机构信誉 |
| Walter Brown / 沃尔特·布朗 | 庭审、危机、直接盘问 | 把指控拆成要件、要求对方先证明、在高压下只答被问的问题 |
| Lorin L. Reisner / 洛林·L·赖斯纳 | SEC、监管、交易结构 | 先承认小事实，用程序换取实体，把争点收束到可验证命题 |
| Melinda Haag / 梅琳达·哈格 | 国安、出口管制、权限 | 问法律授权、权限边界，区分政策目标与法律要件 |
| Harris Fischman / 哈里斯·菲什曼 | 金融犯罪、记录、时间线 | 锁定日期与文件，追问“哪一天、谁说的、记录在哪里” |

> 这五位是**真实存在的辩护律师**，但游戏中的建议、台词和立场是虚构角色扮演，不是他们本人的真实法律意见，也不代表他们为游戏背书。人物履历依据公开报道与他们所在律所的公开简介。

### 5. 记录重演 / 自由发挥

游戏现在有两条明确路径，像实况足球的“默认战术”与“手动操作”：

- **默认路径 = 固定脚本，不调用模型。** `public/js/canonical.js` 里的 12 幕默认问答按 12/3 公开听证与 12/4 闭门记录整理。点第一张 **“按记录 · 默认”** 卡，或点右上 **“自动播放”**，会按固定顺序推进；每次重开都一样，不会因为模型温度而改词。
- **自由路径 = 从你离开记录的那一句开始，AI 接管。** 点其他卡，或在输入框里自己写，HUD 会从“记录重演”变成“自由发挥 · 第 N 轮”，之后不再使用固定脚本，按人物设定与当前状态往下编。
- **想回去也可以：** 偏离后右上会出现 **“↩ 回到记录线”**。点它，确认后从当前进度对应的下一幕固定问句继续；之前造成的偏离会保留在日志里，历史线最高只回到 95%，不会当作没发生。你也可以不按，继续自由发挥到结局。
- **语义裁判，不是关键词：** 每轮自由行动先调用一个小型 DeepSeek 语义裁判。裁判会拿到当前议员的完整人设/立场、参议院名单、最近的完整对白、玩家此前行动、当前历史线/局势和本幕事实，然后判断这是程序请求、实质交锋、承认/让步、回避、跨轮矛盾、敌意、羞辱、性骚扰、威胁、蔑视，还是正常发言。它还会判断针对谁、是否该触发警告，以及被针对者应如何反应。
- **只有真的出格才警告：** 性羞辱/性骚扰、威胁、人身侮辱、蔑视才会进入红色“现场反应 · 议员名”条和 **⚠ 警告 N/5**；程序性建议、读原文、引用卷宗、承认小错不会因为“偏离默认记录”就变成愤怒/凝重。跨轮矛盾会让议员拿出此前原话追问，但不会被当成性羞辱或清场。 裁判也会从最近行动中统计此前已发生的出格次数，旧版本漏掉的性羞辱不会在继续同一局时被当成没发生。
- **五阶段警告：** 1/5 是议员个人反应 + 主席敲槌/警告；2/5 记录在案、要求道歉；3/5 安保靠近、考虑暂停资格；4/5 明确警告下一次将启动藐视程序；5/5 才触发 Senate Sergeant-at-Arms 带离会场 + 藐视国会程序。
- **出格后的顾问席必须止损：** 语义裁判一旦判定出格，服务端会**强制覆盖**三张顾问卡，全部改成撤回、道歉、请主席裁定、把原话记入记录或收窄到事实问题；不会再把下一议题的常规建议塞给你，也不会出现“按记录”卡。左侧顶部同时显示红色**顾问席反应**条，由 Brown/Levy/Haag 等按出格类型直接对你说“先止血”。
- **更长的一局：** 自由分支至少走到第 24 轮；到达最后一幕后不会立刻结束，而是进入“延长听证”，继续抛出新问题/文件/时间线，直到第 24 轮或第 5 次警告才收场。
- **固定记录也可以继续：** 12 幕记录重演的结局页会出现 **“继续听证 · 自由发挥”**；点击后从第 13 轮继续，主席会问“你还有话要说吗”，随后进入至少 24 轮的延长听证。只有第 24 轮或第 5 次警告才真正休会。
- **听证会目标：** 拖长听证、逼出更多记录，同时在警告耗尽前保住可信度。玩家越激烈但不出格，现场越兴奋：更多快门、旁听席骚动、议员抢话和新问题；只有真正辱骂/威胁/性羞辱/蔑视才累计警告。
- **人设化回应：** 反应会按被针对议员的 persona 写——Banks 的军人和国家安全腔、Warren 的法律与可信度框架、Kennedy 的慢刀子、Scott 的主席程序等；同一句脏话对不同人不会得到同一套反应。
- **静态表情状态：** 每个角色会按语气切换 `neutral / determined / angry / shocked / smug / concerned / tired`。冷静状态使用真人照片（裁切、色温、对比度和暗角）；`angry / shocked` 会切到角色专属的法庭速写，并且不是一个模板换色：**震惊有 5 种反应（O 型张嘴、倒吸一口气、单眼紧闭+泪、僵住、咬唇/宽下巴），愤怒有 4 种（压眉、咬牙、冷笑、冷脸）**，再叠加各人的脸型、发型、眼镜和服装。**“发言”按钮右侧**的 **“你 · 黄仁勋” 状态头像**已放大到约两倍按钮高度（桌面 112×112、移动 92×92），并且只裁脸部，不再显示整件皮夹克；它会随警告次数、fidelity 和 momentum 显示“镇定 / 紧绷 / 强撑 / 疲惫”，愤怒/疲惫时边框也会变色。
- **反应字幕字号：** 红色“现场反应”条已从 9.5px 提到 16px（移动端 14px），不再用旁白小字糊弄。
- **为什么现在不用关键词：** 关键词无法区分“程序性要求读原文”和“羞辱”，也无法发现跨轮反证。正常路径已经完全由语义裁判决定；旧的 `analyzeOutburst` 词表已移除，避免再次出现误报/漏报。
- **现场反应什么时候出现：** 只有语义裁判判定为真实出格时，红色“现场反应”条才出现；程序性建议不再误报。被针对的议员会被切到当前发言位，优先显示其警告/斥责台词；服务端响应同时带回 `outburstTarget`，不再出现“旁白写了反应、画面却切给下一个议员”的情况。
- **成本与延迟：** 手写自由发言每轮多一次小模型裁判调用（约 1 秒）；点击已写好的律师卡片会跳过裁判，直接叙事。叙事已压缩到 300–500 字，仍使用 `deepseek-chat` / `deepseek-flash` 这类快速模型，不使用 `deepseek-reasoner` 深度思考模型；固定记录重演仍然不调用任何模型。
- **自由发挥 ≠ 被冒犯：** 只有辱骂、威胁、蔑视或明确挑衅才触发红色“现场反应”条、警告和清场升级。按律师建议做程序性请求、读原文、引用卷宗、承认小错或让步时，议员会正常追问，但不会自动变成“凝重/震惊/暴怒”；历史线仍会因离开默认记录而下降，这是“偏离记录”的代价，不是道德警告。
- 默认路径的 12 幕结束后，会进入固定的休会/传唤 Lutnick 结局；自由路径则按 momentum、fidelity 和 AI 的推演生成结局。
- 12/4 这场“续会”本身是架空设定：真实 12/4 的主事件是闭门记录公开，游戏把它压缩成当天上午的听证会。英文引语尽量保留原句，中文为叙事转写。
- **右下角对话记录**：固定显示最近 40 条玩家/议员对白，**正文 12.5px**、姓名 8.5px、最多 4 行，可上下滚动、自动跟随最新一句；点“查看完整记录”打开全文。
- **听证会时钟**：HUD 从 10:00 AM 走到 4:30 PM，12:00–1:00 为午休；自由分支第 9–13 轮会弹出休庭提示，最后一轮显示 4:30 PM 休会。
- **音效**：法槌、反对、快门、倒吸气、旁听席骚动、翻卷宗、心跳、压力上升等由 WebAudio 实时合成；没有直接采样《逆转裁判》。来源与可替换的 CC0 方向见 [`AUDIO_CREDITS.md`](AUDIO_CREDITS.md)。
- **记者相机让位**：相机图形移到参议员照片下方，层级降到历史记录/字幕/文件架之下，不再盖住右下角对白。

> 也就是说：**想看“会议录像”，一路点默认卡；想玩个性，从任何一句开始自由输入。** AI Key 仍然是进入游戏的前提，但默认路径本身不消耗模型调用。

### 6. 历史线 / 自由发挥的旧规则

- 自由路径里，AI 仍会看到真实锚点、人物性格和当前文件；历史线会下降，但已发生的公开事实不会被改写。
- 结局根据历史线、局势、轮次生成；不是“有罪/无罪”的二元判决。

### 7. 日志：每一轮都可倒查

服务端在每次 AI 调用后写入：

```text
logs/sessions/<session-id>.jsonl   # 审计用：完整 messages、raw output、normalized、state
logs/sessions/<session-id>.md      # 可读版：叙事 + 建议 + 技术审计
```

游戏内 **日志** 弹窗提供当前会话的 Markdown / JSONL 下载链接。日志 **不包含 API Key**。

JSONL 每条包含：

- `ts` / `sessionId` / `turn` / `beat`
- `role` / `playerId`
- `action`（玩家实际输入或点击的建议全文）
- `justice` / `prop` / `requestedHistorical`
- `stateBefore` / `stateAfter`
- `messages`（system + user 完整提示词）
- `rawContent`（模型原始输出）
- `parsedContent` / `normalized`（解析后与引擎归一化结果）
- `model` / `usage` / `latency_ms` / `degraded` / `error`

日志说明见 [`docs/LOGS.md`](docs/LOGS.md)。

这样可以直接检查：

- AI 是否按当轮人物设定写；
- 玩家偏离后，AI 是否真的改了后果，而不是偷偷按历史写；
- 顾问建议是否与当前文件/时间线一致；
- 历史线、局势、结局的计算是否符合预期。

---

## 局域网访问口令

从非本机浏览器访问时，服务端用 `ACCESS_TOKEN` 保护 `/api/story/turn`、`/api/llm` 和 `/api/log/*`；页面静态文件可以加载，但没有 token 的 API 请求会 401。当前实例：

```bash
HOST=0.0.0.0 PUBLIC_HOST=<你的局域网 IP> ACCESS_TOKEN=<随机口令> PORT=4173 npm start
```

浏览器打开 `http://<你的局域网 IP>:4173/?token=<你的访问口令>`。token 会被存进 localStorage + SameSite cookie，并从地址栏移除。把 token 换成随机值时，旧的 URL 立即失效。

## DeepSeek 接入

### 默认：服务端自动使用本机 DSH 凭据

本机运行时会优先读取环境变量 `DEEPSEEK_API_KEY`；如果没有，则读取：

```text
$DSH_HOME/.credentials.yaml  →  refs.DEEPSEEK_API_KEY
```

这段逻辑在 `server.mjs` 的 `resolveServerKey()` 里。Key 只在服务端使用：

- 不发送到浏览器；
- 不写进日志；
- 不打印在控制台；
- 不由客户端 `localStorage` 自动读取。

当前健康检查：

```bash
curl http://127.0.0.1:4173/api/health
# {"server_key":true,"key_source":"dsh-credentials","story":true,...}
```

### 用你自己的 Key

```bash
cd turnaround-hearing
DEEPSEEK_API_KEY=sk-your-key PORT=4173 npm start
```

或在游戏内 **设置 → 本地 API Key** 填入。本地 Key 只通过本机代理转发。

如果不想让服务端读取 DSH 凭据：

```bash
DISABLE_DSH_CREDENTIALS=1 PORT=4173 npm start
```

此时没有 Key 的话，Key 门仍会拦住进入。记录重演的默认路径不调用模型；自由发挥/偏离后需要 DeepSeek。Key 门保留，是为了保证你随时可以切到自由分支。

### 模型

- 叙事默认 `deepseek-chat`；
- 实际上游当前返回 `deepseek-flash`（兼容 OpenAI Chat Completions）；
- 服务端带 `response_format: json_object`，客户端再做宽松解析；
- 超时 100 秒，失败会返回 `degraded` 并用人工历史线保底；日志会记录错误。

> 本次交付已用本机 DSH 凭据真实调用 DeepSeek 完成：
> 开场、5 轮历史线、结局、自由偏离测试；不是只有 mock。
> 示例日志：`logs/sessions/th-mxeut9sm-d0eb8117.jsonl`（5 轮历史线）。

---

## 历史底本与日期说明

真实的公开听证会发生在 **2026 年 12 月 3 日**；近 12 小时闭门记录于 **12 月 4 日** 公布。真实世界在 12 月 4 日没有黄仁勋的参议院续会；本作的 12 月 4 日续会、玩家行动与 AI 后果均为架空推演。

默认路径 12 幕（对应 6 个节拍，每个节拍 1–3 幕）；自由分支仍按 6 个节拍推进：

1. **记录之日** — 闭门记录公开，138 次“I do not recall”、122 次“I don’t know”；把第一选择留给玩家。
2. **设备** — 公开说法 vs 闭门记录：承认、坚持还是反击记录。
3. **安全许可** — 律师建议、外国联系人栏、“I’m not sure, sir.”
4. **新加坡账本** — 22% 收入、Megaspeed、“真实需求”。
5. **走私** — “Regretfully…”、断供、Banks 的“recklessness”。
6. **六天** — 11/17 → 11/22 → 11/23；否认交易，最后陈述；生成结局。

主要公开来源：

- [ABC News · 听证会要点](https://abcnews.com/Politics/key-takeaways-jensen-huangs-heated-congressional-hearing/story?id=138644278)
- [ABC News · 辞职与复职时间线](https://abcnews.com/Business/timeline-stunning-fall-powerful-nvidia-ceo-jensen-huang/story?id=138041659)
- [NPR · 黄仁勋说“I do not recall”138 次、122 次“I don’t know”](https://www.npr.org/2026/12/04/nx-s1-6066030/jensen-huang-nvidia-house-testimony)
- [NPR · 参议院听证会学到了什么](https://www.npr.org/nx-s1-6062183)
- [CGTN · 董事会 11/23 复职](https://news.cgtn.com/news/2026-11-23/news-1SjqPxGC9MI/p.html)
- [CNN · 总法律顾问证词与黄仁勋的差异（12/7 后续）](https://www.cnn.com/2026/12/07/politics/jensen-huang-testimony-nvidia-lawyer)
- [AP · 两党炮轰黄仁勋](https://apnews.com/live/jensen-huang-nvidia-congress-news-updates-12-3-2026)
- [NBC News · 黄仁勋书面开场陈述](https://www.nbcnews.com/business/corporations/jensen-huang-nvidia-senate-opening-statement-rcna612532)
- [CBC · Megaspeed 黑名单](https://www.cbc.ca/news/world/trump-megaspeed-blacklist-nvidia-9.7433587)
- [FT · NVIDIA 停止披露新加坡收入](https://www.ft.com/content/dbde7a30-548c-4f9d-a4be-7898a0c24dcf)

完整事实边界、来源、英文同步状态见 **[FACT_AUDIT.md](FACT_AUDIT.md)**。

完整人物分析、立场提示词、人格提示词见 **[PERSONAS.md](PERSONAS.md)**，游戏内 **人物档案** 也可查看。

---

## 项目结构

```text
.
├── server.mjs                  # 静态服务 + /api/story/turn + DeepSeek 代理 + 日志
├── lib/semantic-judge.mjs      # 每轮语义裁判（人设/对话/跨轮矛盾/出格判断）
├── lib/bili-danmaku.mjs        # B站公开弹幕 WebSocket / WBI / 重连
├── lib/counsel-response.mjs    # 出格后的顾问席止损卡与反应条
├── public/
│   ├── index.html              # 叙事模式（默认）
│   ├── classic.html            # 经典证词模式（旧版）
│   ├── css/
│   │   ├── base.css            # tokens、按钮、弹窗、FX
│   │   ├── screens.css         # 标题页视觉
│   │   └── story.css           # 叙事模式布局 + 移动端
│   ├── js/
│   │   ├── story-data.js       # 6 幕、16 份卷宗、5 位辩护律师、提示词/归一化
│   │   ├── canonical.js        # 12 幕记录重演脚本（默认路径，不调用模型）
│   │   ├── story-ai.js         # /api/story/turn 客户端
│   │   ├── story.js            # 叙事控制器、顾问席、卷宗、日志、结局
│   │   ├── demo-branches.js    # 无 Key 演示的预写律师/心里话分支
│   │   ├── record-ledger.js    # 29 条公开记录锚点、逐幕来源与完整记录链接
│   │   ├── live-commands.js    # 弹幕指令解析
│   │   └── live.js             # 直播侧栏 / SSE / 房间控制
│   │   ├── data.js             # 旧版人物/证物/证词数据
│   │   ├── portraits.js        # 照片 + SVG 回退立绘
│   │   ├── portraits-photos.js # 21 位角色照片映射 / 来源 / 授权
│   │   ├── audio.js            # WebAudio 合成音效
│   │   ├── ui.js               # 弹窗、toast、FX
│   │   └── store.js            # localStorage
│   ├── live.html               # B站弹幕直播场 OBS 布局
│   ├── version.json            # 静态演示版本号
│   ├── assets/hearing-room.svg
│   └── assets/portraits/      # 18 张议员/证人照片 + 5 位律师照片
├── logs/sessions/              # 每局 JSONL + 可下载 Markdown
├── tests/                      # node:test：旧版 + 叙事版 + 服务端
├── scripts/                    # 无头 Chrome 验收脚本
├── PERSONAS.md                 # 18 位听证人物 + 5 位真实辩护律师
├── docs/PUBLIC-RECORD.md        # 29 条公开记录 / 24 幕覆盖矩阵
├── docs/LIVE.md                 # B站弹幕直播 / OBS / 风控
├── PHOTO_CREDITS.md            # 人物照片来源与授权说明
└── README.md
```

---

## 测试与验收

```bash
npm test
```

当前 52 项测试全部通过：

- 旧版 6 幕证词、24 份证物、16 人物完整性；
- 叙事版 6 幕、卷宗分配、5 位辩护律师、提示词契约；
- **12/4 与 12/10 两套 12 幕脚本完整性 + 服务端固定回放不调用模型**；
- **回到记录线：从目标幕继续固定脚本，历史线封顶 95% 并保留偏离标记**；
- **21 位角色均有本地照片文件 + 来源/授权字段**；
- **强情绪表情变体：15 位议员 + Jensen 的 shocked/angry 速写不会共用同一张脸**（真实照片表情需要图像模型或授权表情照；当前强情绪仍用 SVG 速写，原因见「已知限制」）；
- **语义裁判：程序性/实质/矛盾/出格四类判断、性羞辱与威胁、跨轮矛盾、目标议员识别**；
- **出格顾问席回归：三张卡必须点名被冒犯者、全部为止损动作、不得标记按记录/历史；中英文模板均有测试**；
- **版本号一致性：package.json、README 版本行、CHANGELOG 最新条目、public/version.json 四者必须一致**；
- **事实边界：138/122 次数、近 12 小时闭门访谈、上海设备证词、架空 12/4 续会、真实律师姓名**；
- **严肃/搞怪双路径：程序性建议不误报；非辱骂玩笑会被现场接住并显示在主讲字幕**；
- **中英双语 canonical 12 幕结构、英文服务端回放**；
- **16 份卷宗正文/摘要与 18 位人物分析的英文覆盖，测试禁止英文界面回退中文**；
- 建议缺失/归一化/最终 ending 鲁棒性；
- 历史偏离一定降低历史线；开场不改变状态；
- 服务端静态、健康检查、无 Key 401、路径穿越拒绝；
- **B站弹幕直播：指令解析、WBI 签名、danmaku 包解析、节流/重开/直播布局（52 项）**。

浏览器 / 服务端验收（本机已跑）：

- 12/4 12 幕记录重演 → 固定结局，0 次模型调用，13 条日志全部 `model=canonical-script`；
- 12/10 闭门会 → 12 幕固定重构，1 张公开记录卡/幕，输入禁用，结局含“没有公开 transcript”标注；
- 自动播放：开局点一次，约 35 秒走完 12 幕；
- 自由偏离：点非默认卡或输入自由文本 → HUD 变“自由发挥 · 第 N 轮”，AI 接管；
- 出格顾问席回归：`node scripts/outburst-advice-test.mjs` → 警告出现后必须显示红色“顾问席反应”条，三张卡全部点名被冒犯者且为止损动作，不能出现“按记录”或下一议题卡；
- 静态试玩：`node scripts/static-demo-test.mjs` / `node scripts/static-pages-test.mjs` → 两场听证可进入、无 Key 横幅常驻、输入框禁用但“发言/下一幕”可点、带 Key 说明弹窗可开、12 幕能走到结局，Pages 根路径能重定向；
- 12 幕结局后点“继续听证” → 第 13 轮自由发挥，下一轮服务端返回 `extended`，到第 24 轮前不会生成 ending；
- 桌面 1440×900、手机 390×844 截图；
- 日志 JSONL/Markdown 下载，确认无 API Key 泄漏，并区分 `记录重演` / `自由发挥`。

### 浏览器测试卫生（2026-12-09 事故后）

旧版 `cdp-lib.mjs` 用 `detached: true` 启动 Chrome 但从不回收，多个测试脚本累计留下 194 个孤儿进程。现在 `launchChrome()` 的契约是：

- 登记每个 PID / PGID；`CDP.close()` 杀整个进程组；
- `process.on('exit')`、`SIGINT`、`SIGTERM` 同步 sweep；
- 15 分钟 watchdog；启动自愈 `PPID=1` + `/tmp/chrome-*` 孤儿；
- 启动超时 / `openPage()` 失败立即清理。

浏览器测试跑完必须验收：

```bash
npm run chrome:check      # 期望 clean: no test Chrome processes
npm run chrome:clean      # 清理历史孤儿（只按 profile + PPID 精确匹配）
npm run chrome:lifecycle  # 自证 launch→close / launch→exit 都不漏
```

详细规则见 [`scripts/README.md`](scripts/README.md)。

---

## 人物照片

角色肖像放在 `public/assets/portraits/`，共 18 张议员/证人照片 + 5 位律师照片：

- 15 位参议员：Congress.gov 官方议员肖像（公有领域）；Angela Alsobrooks 使用 VotersRight / unitedstates images 的官方肖像。
- 2 位众议员：Rick Crawford、Jim Himes，使用 U.S. Congress / unitedstates images 官方肖像（公有领域）。
- 5 位辩护律师：真实照片，来源见 PHOTO_CREDITS；游戏内为角色扮演。
- 黄仁勋：NVIDIA Newsroom 高管头像（© NVIDIA，用于同人/评论性展示；商业发行前请确认授权）。

照片加载失败或缺失时，会自动回退到原来的 SVG 风格肖像。完整来源、文件对应关系和授权说明见 [`PHOTO_CREDITS.md`](PHOTO_CREDITS.md)。

**强情绪会切到“法庭速写”：** 官方肖像几乎都是微笑的，直接标“震惊/冷怒”会变成“笑着震惊”。所以 `angry` / `shocked` 两个状态使用角色专属的 SVG 速写：不同脸型、发型、眼镜、服装，再按人物分配不同的震惊/愤怒反应（张嘴、倒吸气、单眼紧闭、僵住、咬唇；压眉、咬牙、冷笑、冷脸），不会十五个人共用同一个 O 型嘴。冷静状态继续用真人照片；Jensen 的“发言”按钮旁状态头像始终保留照片。

  - [`docs/screens/expression-variants.jpg`](docs/screens/expression-variants.jpg)：8 位角色的 shocked / angry 对照表。
  - [`docs/screens/outburst-variants.jpg`](docs/screens/outburst-variants.jpg)：实际自由发挥里辱骂 Banks 后的现场，Banks 冷怒、其他议员各自震惊。
  - [`docs/screens/avatar-face-desktop.jpg`](docs/screens/avatar-face-desktop.jpg) / [`docs/screens/avatar-face-mobile.jpg`](docs/screens/avatar-face-mobile.jpg)：放大后的黄仁勋“只裁脸”头像。
  - [`docs/screens/history-rail.jpg`](docs/screens/history-rail.jpg)：右下角可滚动的对话记录；点“查看完整记录”可打开全文。
  - [`docs/screens/warning-pips.jpg`](docs/screens/warning-pips.jpg)：五段警告 HUD（3/5 状态）。
  - [`docs/screens/english-file-body.jpg`](docs/screens/english-file-body.jpg)：英文卷宗正文，不再回退中文。
  - [`docs/screens/english-dossier.jpg`](docs/screens/english-dossier.jpg)：英文人物档案与人物分析。
  - [`docs/screens/canonical-ending-continue.jpg`](docs/screens/canonical-ending-continue.jpg)：12 幕结局页的“继续听证 · 自由发挥”入口。
  - [`docs/screens/continued-hearing.jpg`](docs/screens/continued-hearing.jpg)：继续后主席追问“你还有话要说吗”，听证进入延长阶段。
  - [`docs/screens/two-hearings-title.jpg`](docs/screens/two-hearings-title.jpg)：标题页选择 12/4 公开续会或 12/10 闭门听证。
  - [`docs/screens/closed-door-hearing.jpg`](docs/screens/closed-door-hearing.jpg)：SCIF 闭门会；无媒体、固定公开记录卡、输入禁用。
  - [`docs/screens/closed-door-ending.jpg`](docs/screens/closed-door-ending.jpg)：12/10 闭门重构结局，明确标注“没有公开 transcript”。
  - [`docs/screens/demo-mode-title.jpg`](docs/screens/demo-mode-title.jpg)：无 Key 演示从正式版标题页进入。
  - [`docs/screens/demo-mode-play.jpg`](docs/screens/demo-mode-play.jpg)：正式版布局 + 灰色输入框 + 可点的“发言”按钮 + 左侧 3 律师/3 心里话选项。
  - [`docs/screens/demo-mode-branch.jpg`](docs/screens/demo-mode-branch.jpg)：选择“心里话”后的预写分支、议员反应、现场警告和“带 Key 才可自己写”提示。
  - [`docs/screens/demo-mode-statement.jpg`](docs/screens/demo-mode-statement.jpg)：12/10 开场书面声明原话，带公开来源标注。
  - [`docs/screens/demo-mode-record.jpg`](docs/screens/demo-mode-record.jpg)：每一幕的“公开记录”台账，区分直接引语、公开事实与会后声明。
  - [`docs/screens/demo-mode-dossier.jpg`](docs/screens/demo-mode-dossier.jpg)：人物档案加入公开记录/公开人物资料锚点。
  - [`docs/screens/live-mode.jpg`](docs/screens/live-mode.jpg)：B站弹幕直播布局（已连接真实公开房间的本地测试画面）。
  - [`docs/screens/demo-mode-ending.jpg`](docs/screens/demo-mode-ending.jpg)：正式版结局页，带 Key CTA。

## License / 授权

这是一个**混合权利**仓库，代码、原创内容和第三方素材分开授权：

| 范围 | 协议 | 文件 |
|---|---|---|
| 原创代码：服务器、前端逻辑、CSS、脚本、测试 | **MIT**（允许商用、修改、分发，保留版权声明） | [`LICENSE`](LICENSE) |
| 原创剧情、对白、人物分析、提示词、双语文本、文档 | **CC BY-NC-SA 4.0**（署名 · 非商业 · 相同方式共享） | [`LICENSE-CONTENT`](LICENSE-CONTENT) |
| 第三方照片、引文、真实人物姓名/肖像/公开权 | **不纳入本仓库授权** | [`NOTICE`](NOTICE) · [`PHOTO_CREDITS.md`](PHOTO_CREDITS.md) |

要点：

- **MIT 只覆盖代码**；代码可以商用、可以闭源分发，但必须保留 MIT 版权声明。
- **原创剧情/提示词/文档是非商业授权**：可以分享、改编、署名，但不能直接拿来做商业产品；改编必须继续使用 CC BY-NC-SA 4.0。
- **照片和引文不在授权范围内**。参议员官方肖像多数是公有领域；律师照片、NVIDIA 头像、新闻引文有各自权利人。公开仓库里保留它们是为了评论/讽刺性展示，不代表授权你可以再次使用。
- **“Ace Attorney”/“逆转裁判”是 Capcom 商标**；本作是同人致敬，与 Capcom 无关联、未获背书。
- 真实人物的姓名、肖像、公开权不因本许可证而被授权；商业使用前请自行取得许可。
- 运行时 AI 生成的对白可能不受版权保护，且受 DeepSeek 条款约束；上述授权只覆盖人类原创部分。

完整边界见 [`NOTICE`](NOTICE)。如果你只想遵守一个协议，**不要把整个仓库当成 MIT**；MIT 只适用于代码部分。

---

## 已知限制

- **记录重演**的默认路径不调用 DeepSeek；一旦你点击非默认建议或自由输入，后续每轮先调用语义裁判，再调用叙事模型。网络/额度/限流只会影响自由分支，失败会显示“叙事暂停”，可重试。
- 12 月 4 日是叙事框架日；真实公开听证是 12 月 3 日，12 月 4 日的主事件是闭门记录公开。游戏把两者压缩成一场“12/4 续会”，属于架空设定；事实与引语以公开报道为准。
- 辩护律师顾问席是虚构角色，不是真实法律意见；不要把它当作法律建议。
- **真实议员照片表情：** 当前没有接入图像生成/编辑模型。官方照片几乎都是微笑；仅靠 CSS/PIL 做局部拉伸会产生明显恐怖谷效果。因此强情绪暂时保留角色速写；要改成真实照片表情，需要接入图像编辑 API、提供授权表情照片，或允许安装/下载 GANimation 等模型权重。
- 游戏使用真实姓名与政治讽刺；台词、心理描写、偏离后的后果均为虚构演绎，不构成犯罪指控。
- 服务端默认绑定 `127.0.0.1`，避免把本机 DSH Key 暴露给局域网。需要远程访问时自行加认证，不要直接 `HOST=0.0.0.0` 裸奔。
- 日志会包含 AI 生成的虚构内容；公开引用时请保留免责声明并复核事实。

---

**逆转裁判式的不是“找出一个正确答案”，而是让你在记录、人物和代价之间，选一个你愿意负责的版本。**
