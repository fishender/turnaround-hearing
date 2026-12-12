# 浏览器测试卫生 / CHROME LIFECYCLE

> 2026-12-09 事故复盘：旧 `cdp-lib.mjs` 用 `detached: true` + `unref()` 启动 Chrome，但从不回收；34 个脚本留下 194 个孤儿进程，13 个调试端口空转，把宿主机 load 拉到 25。已由小影清理。以下是防止复发的硬约定。

## 现在的契约

`scripts/cdp-lib.mjs` 负责所有测试用 Chrome 的生命周期：

- **登记**：每个 `launchChrome()` 的进程都进 `liveChrome`，端口进 `portToProc`。
- **进程组**：`detached: true` 让 Chrome 成为独立进程组组长；清理用 `process.kill(-pid, 'SIGKILL')`，同时带走 renderer / GPU / utility 子进程。
- **`CDP.close()`**：关闭 WebSocket 后，按端口杀掉对应 Chrome；只关 WebSocket 不算关。
- **退出钩子**：`process.on('exit')` 同步 sweep；`SIGINT` / `SIGTERM` / `SIGHUP` 也会 sweep 后退出。
- **watchdog**：启动 15 分钟后自动杀，防止测试挂死留下长期孤儿（可用 `autoKillMs` 调整）。
- **启动自愈**：模块加载时扫一遍 `PPID=1`、命令行匹配 `chrome-linux64/chrome` 且 `--user-data-dir=/tmp/chrome-*` 的孤儿并杀掉。设置 `CHROME_NO_SWEEP=1` 可关闭。
- **失败清理**：启动超时、`openPage()` 失败都会立即杀掉本次启动的 Chrome。

## 写测试脚本的规矩

1. 只用 `launchChrome()`，不要自己 `spawn(CHROME)`。
2. `cdp.close()` 放在 `finally` 里，不要只依赖退出钩子。
3. 不要用 `process.exit()` 绕过清理；如果必须提前退出，退出钩子会兜底，但仍建议先 `cdp.close()`。
4. 每个脚本用独立 profile / port，不要复用正在被别的浏览器占用的 profile。
5. 浏览器测试跑完必须验证：

```bash
npm run chrome:check
# [chrome-check] clean: no test Chrome processes
```

## 常用命令

```bash
# 清理历史孤儿（只清 PPID=1 + /tmp/chrome-* + chrome-linux64/chrome）
npm run chrome:clean

# 验收：有残留则 exit 1 并打印 PID
npm run chrome:check

# 生命周期自证：launch → close 无残留；launch → exit 无 close 也能被 exit 钩子清掉
npm run chrome:lifecycle
npm run chrome:check
```

## 不要做什么

- 不要为了“省事”把 `detached` 改回 `false` 却保留 `unref()` 后不管——那只是换一种漏法。
- 不要在清理时 `pkill -f chrome` 一把梭：这台机器上还有别的 Chrome / 浏览器任务。只按 profile 和 PPID 精确匹配。
- 不要把 `CDP.close()` 当成“只是关 WebSocket”。它现在负责杀浏览器。
- 不要在测试脚本里留下 `process.exit(0)` 之前没有 `await` 的异步清理；同步的 `cdp.close()` 是安全的，异步清理不保证执行。

## 验收记录（2026-12-09）

- 修前：194 个 Chrome / 13 个调试端口 / load 25（小影清理）。
- 生命周期自证：启动后 13 个相关进程（main/zygote/gpu/renderer/utility）→ `CDP.close()` 后 0；第二个浏览器不 close 直接 `process.exit` → exit 钩子清掉，`chrome:check` 0。
- 孤儿演练：人为留 1 个 PPID=1 的浏览器（10 个进程树）→ `npm run chrome:clean` 10 → 0；重新造孤儿后只 `import cdp-lib`，启动自愈 10 → 0。
- 普通 smoke 脚本跑完 `chrome:check` 0；93xx 无监听；实际 Chrome 计数 0。
- 机器 load 从事故时的 25 回落到约 2 左右（测试后短暂升高，随后下降）。
- 精确匹配说明：只匹配 `comm=chrome` 且可执行文件以 `/chrome-linux64/chrome` 结尾、profile 在 `/tmp/chrome-*` 的进程，不会误杀包着这些字符串的 bash 命令行。
