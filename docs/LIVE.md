# B站弹幕直播 / Bilibili danmaku live mode

![B站弹幕直播布局](screens/live-mode.jpg)

## 先说结论

技术链路已经打通：

**B站公开弹幕 WebSocket → Node 弹幕桥 → SSE → `live.html` 直播布局 → 游戏 demo 分支**

> 这套直播 bridge 依赖本机 Node 服务；GitHub Pages 只有静态页，不能读取 B站弹幕。

观众在 B 站直播间发 `1`、`5`、`N` 之类弹幕，游戏里就会选律师建议、选心里话、进入下一幕。

但**我无法代替你创建 B 站直播间、完成实名认证、拿推流码或替你点开播**。这些需要：

1. 你的 B 站账号登录；
2. B 站直播要求的主播实名认证 / 直播认证（部分分区或功能还会要人脸核验）；
3. 在 B 站直播中心创建直播间，拿到**房间号**和**推流地址 / 推流码**；
4. 你在本机 OBS 填推流码并点“开始直播”。

推流码等同直播钥匙：**不要发到聊天里，也不要提交到仓库**。本项目的弹幕桥只需要**房间号**，不需要推流码。

## 已实现

- `lib/bili-danmaku.mjs`
  - 解析短房间号 → 真实 room id
  - WBI 签名匿名读取 `getDanmuInfo`
  - 连接 B 站公开弹幕 WebSocket，处理 auth / 心跳 / brotli / 断线重连
  - 只解析 `DANMU_MSG`
- `server.mjs`
  - `/api/live/events` SSE：把弹幕和连接状态推给浏览器
  - `/api/live/start`：按房间号启动弹幕桥
  - `/api/live/stop`、`/api/live/status`
  - `/api/live/simulate`：仅 `LIVE_ALLOW_SIMULATE=1` 时开放，用于本地测试
- `public/live.html` + `css/live.css` + `js/live.js`
  - 1920×1080 OBS 布局：左边 1600×900 游戏 iframe，右边 320px 指令/最近弹幕栏，底部 180px 指令 ticker
  - iframe 自动进入 `?demo=1&live=1&hearing=1210&autostart=1`
  - 显示连接状态、房间号、最近指令、当前执行
- `public/js/live-commands.js`
  - 严格指令解析；非指令弹幕不触发游戏
  - 800ms 全局节流、2.5s 同用户节流
- `public/js/story.js`
  - `?live=1` 时连接 SSE，收到弹幕后调用 demo 分支
  - 12/10 结束后 15 秒自动重开（`loop=0` 可关闭）
  - `R / 重开` 可手动重开本场

## 观众指令

| 弹幕 | 动作 |
|---|---|
| `1` / `2` / `3` | 律师建议 1–3 |
| `4` / `5` / `6` | 心里话 1–3（粗口 / 嘲弄 / 挑衅） |
| `律师1` / `律师2` / `律师3` | 同上，明确写法 |
| `心里话1` / `心里话2` / `心里话3` | 同上，明确写法 |
| `发言` / `默认` / `0` | 第一张“默认 · 按记录 / 按公开记录”律师卡 |
| `N` / `下` / `下一幕` | 分支出现后进入下一幕 |
| `R` / `重开` / `再来` | 重开本场听证 |
| `?` / `帮助` | 在游戏内弹提示；侧栏只显示指令 |

规则：

- 只有**当前帧**能接的指令才会执行：有 6 张选项时接受 1–6 / 发言；分支出现后只接受 `N` 或 `R`。
- 800ms 内只接受一条；同一 uid 2.5 秒内只接受一条。
- 非指令弹幕不会进入游戏；但会出现在 B 站自己的直播间弹幕里。
- 这是**无 Key 演示分支**，不会把任意弹幕发给 DeepSeek，也不会消耗 API Key。
- 12/10 的闭门问答仍是公开记录重构；游戏内和 `live.html` 页脚都有标注。

## B站开播步骤

### 1. 创建直播间

在 B 站完成直播所需认证，进入直播中心创建直播间，记下：

- 房间号（例如 `123456`）
- 推流地址 / 推流码（只在 OBS 用，不要写进仓库）

### 2. 启动本地游戏服务

```bash
cd /root/game_lab_202612072009
BILI_ROOM_ID=123456 \
HOST=0.0.0.0 \
PUBLIC_HOST=你的局域网IP \
ACCESS_TOKEN=你的访问口令 \
PORT=4173 \
node server.mjs
```

如果不想用环境变量启动弹幕，也可以打开：

```text
http://127.0.0.1:4173/live.html?room=123456&token=你的访问口令
```

页面会调用 `/api/live/start`。`BILI_ROOM_ID` 适合 OBS 无人值守启动。默认自动进入 12/10；要玩 12/4，加 `hearing=1204`，例如 `/live.html?room=123456&hearing=1204`。

可选环境变量：

- `BILI_COOKIE`：如果 B 站公开读取开始要求登录 cookie，可填浏览器里的 B 站 cookie；不需要密码。**不要把 cookie 写进仓库。**
- `LIVE_ALLOW_SIMULATE=1`：只用于测试，开放 `/api/live/simulate`。

### 3. OBS

1. 新建“显示器采集”或“浏览器源”；推荐**浏览器源**：
   - URL：`http://127.0.0.1:4173/live.html?room=123456&token=你的访问口令`
   - 宽 1920、高 1080
   - 勾选“控制音频通过 OBS”（需要游戏音效时）
2. OBS → 设置 → 直播：
   - 服务：自定义
   - 服务器/推流地址：B 站直播中心显示的推流地址
   - 推流码：B 站直播中心显示的推流码
3. 建议输出 1920×1080、30fps、4000–6000 Kbps。
4. 先开 OBS 推流，再在 B 站直播中心确认开播；`live.html` 会自动进入 12/10 第一幕。

> B 站推流地址/推流码以你在直播中心看到的为准；不同账号/分区可能不同。本项目不保存它们。

## 本地测试（不需要 B 站账号）

```bash
PORT=4180 LIVE_ALLOW_SIMULATE=1 node server.mjs
# 另一个终端：
curl -X POST http://127.0.0.1:4180/api/live/simulate \
  -H 'content-type: application/json' \
  -d '{"text":"4","user":"viewerA","uid":1001}'
# 4 = 心里话 1；再发 N 进入下一幕
```

打开 `http://127.0.0.1:4180/live.html` 看效果。`4` 会触发心里话粗口支线；`5/6` 是嘲弄/挑衅。

## 风控与内容

- B 站弹幕接口不是稳定官方 API，可能变更、限流或要求登录 cookie。当前匿名 WBI 读取在公开直播间实测可用；若返回错误，先试公开房间，再考虑 `BILI_COOKIE`。
- “心里话”包含粗口。B 站可能按平台规则处理直播内容。建议：
  - 直播间启用慢速模式、关键词屏蔽、房管；
  - 或只引导观众发 `1–3` 律师、`5–6` 玩笑/挑衅；
  - 若要更稳，后续可以加一个“安全模式”，去掉粗口卡；当前版本未默认隐藏。
- 12/10 是 closed hearing，没有公开 transcript；本直播 mode 只用公开书面声明、官方通知和会后发言的公开记录重构。不要把它宣传成“泄露的闭门记录”。
- 这是政治讽刺/同人游戏；直播标题和简介里保留事实边界说明。

## 技术结构

```text
Bilibili 直播公开弹幕
        │  WebSocket (wss://.../sub)
        ▼
lib/bili-danmaku.mjs
        │  danmaku / status
        ▼
server.mjs  /api/live/events (SSE)
        │
        ├─ live.html 侧栏 + ticker（观众指令 / 连接状态）
        │
        └─ iframe index.html?demo=1&live=1
                 │
                 └─ parseLiveCommand → demoChoose / demoNext
```
