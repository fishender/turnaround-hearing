# 听证日志 / HEARING LOGS

每次叙事模式运行都会在本地生成一个 JSONL 审计日志：

- `logs/sessions/<session-id>.jsonl` — 机器可读审计
- `GET /api/log/<session-id>.md` — 可读版（运行时生成，不落盘）

日志包含：

- 每一轮的玩家行动、点击的顾问建议、引用的卷宗；
- 完整 system / user 提示词；
- DeepSeek 原始输出；
- 引擎归一化结果、历史线/局势变化、延迟与错误。

日志 **不包含** DeepSeek API Key，也不应提交到 Git。`logs/` 已在 `.gitignore` 中排除。

下载：

```bash
curl -O 'http://127.0.0.1:4173/api/log/<session-id>.md'
curl -O 'http://127.0.0.1:4173/api/log/<session-id>.jsonl'
```

> 如果要从浏览器下载，需要与服务端启动时相同的访问口令。
