import {
  CASE, CHARACTERS, PLAYABLE_SENATORS, PASSIVES, MODES, DIFFICULTIES, SOURCES
} from './data.js';
import { renderPortrait } from './portraits.js';
import { audio } from './audio.js';
import * as ui from './ui.js';
import { game, bindGame } from './game.js';
import { openChat, initChat } from './chat.js';
import {
  checkHealth, getAIState, isAIReady, testConnection
} from './ai.js';
import { loadSettings, saveSettings, clearSettings } from './store.js';

const qs = ui.qs;
const qsa = ui.qsa;

const appState = {
  mode: null,
  senator: loadSettings().playerSenator || 'warren',
  difficulty: loadSettings().difficulty || 'rehearsal',
  chatTarget: 'jensen'
};

/* ───────────────────── boot visuals ───────────────────── */
function paintTitle() {
  const fig = qs('#title-figure');
  if (fig) fig.innerHTML = `<div class="portrait portrait--W">${renderPortrait(CHARACTERS.jensen, { expression: 'smug' })}</div>`;
  const mpS = qs('#mode-portrait-senator');
  if (mpS) mpS.innerHTML = `<div class="portrait portrait--D">${renderPortrait(CHARACTERS.warren, { expression: 'determined' })}</div>`;
  const mpJ = qs('#mode-portrait-jensen');
  if (mpJ) mpJ.innerHTML = `<div class="portrait portrait--W">${renderPortrait(CHARACTERS.jensen, { expression: 'neutral' })}</div>`;
  // duplicate ticker for seamless loop
  const ticker = qs('.ticker-content');
  if (ticker && !ticker.dataset.dup) {
    ticker.dataset.dup = '1';
    ticker.innerHTML += ticker.innerHTML;
  }
}

function liveClock() {
  const start = new Date();
  start.setHours(10, 0, 0, 0);
  let seconds = 0;
  setInterval(() => {
    seconds += 1;
    const d = new Date(start.getTime() + seconds * 1000);
    const t = qs('#live-clock');
    if (t) t.textContent = d.toLocaleTimeString('en-US', { hour12: false });
  }, 1000);
}

/* ───────────────────── AI badges ───────────────────── */
async function refreshAI(force = false) {
  await checkHealth(force);
  const st = getAIState();
  const label = st.configured
    ? `AI 导演 · ${st.model}`
    : st.enabled
      ? 'AI 导演 · 未连接 · 使用预写剧本'
      : 'AI 导演 · 已关闭 · 使用预写剧本';
  [qs('#ai-badge'), qs('#mode-ai-badge'), qs('#brief-ai-status')].forEach((node) => {
    if (!node) return;
    node.className = `ai-badge ${st.configured ? 'is-on' : 'is-off'}`;
    node.innerHTML = `<i></i>${ui.escapeHtml(label)}`;
  });
}

/* ───────────────────── senator grid ───────────────────── */
function renderPremier() {
  const grid = qs('#senator-grid');
  if (!grid) return;
  grid.innerHTML = PLAYABLE_SENATORS.map((id) => {
    const c = CHARACTERS[id];
    const passive = PASSIVES[id];
    return `<button class="senator-card ${id === appState.senator ? 'is-selected' : ''}" type="button" data-senator="${id}" style="--party:${ui.partyColor(c.party)};--party-glow:${ui.partyColor(c.party)}33">
      <div class="senator-card-portrait"><div class="portrait portrait--${c.party}">${renderPortrait(c, { expression: 'neutral' })}</div></div>
      <div class="senator-card-info">
        <div class="senator-card-party"><span class="party-dot"></span>${c.state} · ${ui.partyLabel(c.party)}</div>
        <b>${c.name}</b>
        <span class="en">${c.en}</span>
        <span class="senator-card-passive"><em>${passive.name}</em> · ${passive.desc}</span>
      </div>
    </button>`;
  }).join('');
  qsa('.senator-card', grid).forEach((card) => {
    card.addEventListener('click', () => {
      appState.senator = card.dataset.senator;
      saveSettings({ playerSenator: appState.senator });
      renderPremier();
      try { audio.sfx('select'); } catch {}
    });
  });
  renderPreview();
}

function renderPreview() {
  const preview = qs('#senator-preview');
  if (!preview) return;
  const c = CHARACTERS[appState.senator];
  const passive = PASSIVES[appState.senator];
  preview.innerHTML = `
    <div class="preview-portrait"><div class="portrait portrait--${c.party}">${renderPortrait(c, { expression: 'determined' })}</div></div>
    <div class="preview-body">
      <div class="preview-name">${c.name}</div>
      <div class="preview-en">${c.en} · ${c.role}</div>
      <div class="preview-tags">${c.tags.map((t) => `<span class="tag">${ui.escapeHtml(t)}</span>`).join('')}</div>
      <div class="preview-quote">“${ui.escapeHtml(c.quote)}”</div>
      <div class="preview-section">
        <div class="preview-section-label">质询风格</div>
        <p>${ui.escapeHtml(c.analysis)}</p>
      </div>
      <div class="preview-section">
        <div class="preview-section-label">公开立场</div>
        <p>${ui.escapeHtml(c.stance)}</p>
      </div>
      <div class="preview-passive"><b>${passive.name}</b><span>${passive.desc}</span></div>
    </div>`;
}

/* ───────────────────── difficulty ───────────────────── */
function applyDifficulty(id, persist = true) {
  if (!DIFFICULTIES[id]) return;
  appState.difficulty = id;
  qsa('#difficulty-pills [data-difficulty]').forEach((b) => b.classList.toggle('is-active', b.dataset.difficulty === id));
  const desc = qs('#difficulty-desc');
  if (desc) desc.textContent = DIFFICULTIES[id].desc;
  const label = qs('#select-difficulty-label');
  if (label) label.textContent = `${DIFFICULTIES[id].label} · ${DIFFICULTIES[id].hp} 点信誉`;
  if (persist) saveSettings({ difficulty: id });
}

/* ───────────────────── modals ───────────────────── */
function openProfiles(initialId = 'jensen') {
  let active = CHARACTERS[initialId] ? initialId : 'jensen';
  const list = Object.values(CHARACTERS).sort((a, b) => a.order - b.order);
  const wrap = document.createElement('div');
  wrap.className = 'dossier-layout';
  wrap.style.minHeight = '480px';
  const listEl = document.createElement('div');
  listEl.className = 'dossier-list';
  listEl.innerHTML = list.map((c) => `<button type="button" class="dossier-person ${c.id === active ? 'is-active' : ''}" data-dossier="${c.id}">
    <div class="portrait portrait--${c.party}">${renderPortrait(c, { expression: 'neutral' })}</div>
    <div><b>${c.name}</b><span>${c.party === 'W' ? '证人' : c.state}</span></div>
  </button>`).join('');
  const detail = document.createElement('div');
  detail.className = 'dossier-detail';
  wrap.append(listEl, detail);

  const renderDetail = () => {
    const c = CHARACTERS[active];
    const passive = PASSIVES[active];
    detail.innerHTML = `
      <div class="dossier-hero">
        <div class="dossier-portrait"><div class="portrait portrait--${c.party}">${renderPortrait(c, { expression: 'determined' })}</div></div>
        <div>
          <div class="dossier-name">${c.name}</div>
          <div class="dossier-en">${c.en} · ${c.role}</div>
          <div class="dossier-role">${ui.partyLabel(c.party)} · ${c.state} · ${c.committeeRole}</div>
          <div class="dossier-tags">${c.tags.map((t) => `<span class="tag tag--gold">${ui.escapeHtml(t)}</span>`).join('')}</div>
          <div class="dossier-quote">“${ui.escapeHtml(c.quote)}”</div>
        </div>
      </div>
      <div class="dossier-grid2">
        <div class="dossier-block"><h4>人物分析 / PERSONA</h4><p>${ui.escapeHtml(c.analysis)}</p></div>
        <div class="dossier-block"><h4>公开立场 / STANCE</h4><p>${ui.escapeHtml(c.stance)}</p></div>
        <div class="dossier-block"><h4>说话方式 / VOICE</h4><p>${ui.escapeHtml((c.persona.match(/【说话方式】([\s\S]*?)(?:\n【|$)/) || [])[1]?.trim() || c.quote)}</p></div>
        <div class="dossier-block"><h4>本场角色 / IN THIS HEARING</h4><p>${c.playable ? '可由玩家选择为质询议员。' : c.id === 'jensen' ? '证人席。玩家可选择扮演。' : c.id === 'scott' ? '主席。负责程序、时间与槌子。' : '本场列席；会在质询与自由对谈中出现。'}</p></div>
      </div>
      ${passive ? `<div class="dossier-passive"><b>被动技能 · ${passive.name}</b><span>${passive.desc}</span></div>` : ''}
      <details style="margin-top:16px;border-top:1px solid var(--line-soft);padding-top:10px">
        <summary style="cursor:pointer;font-family:var(--font-mono);font-size:9px;letter-spacing:.12em;color:var(--gold)">查看完整人格提示词 / 立场提示词</summary>
        <div class="dossier-block"><h4>PERSONA PROMPT</h4><p>${ui.escapeHtml(c.persona)}</p></div>
        <div class="dossier-block"><h4>STANCE PROMPT</h4><p>${ui.escapeHtml(c.stance)}</p></div>
      </details>
      <div class="dossier-warning">真实人物 · 游戏化演绎。人物分析基于公开形象、委员会角色与 2026 年 12 月 3 日听证会的公开报道；台词与夸张桥段为虚构，不代表本人真实立场。若用于公开发布，请保留本免责声明。</div>`;
  };
  renderDetail();

  ui.openModal({
    title: '人物档案',
    subtitle: 'CAST DOSSIER · 16 位真实人物 · 政治讽刺演绎',
    body: wrap,
    headRight: '<span class="tag tag--gold">REAL NAMES · SATIRE</span>',
    onMount(modal) {
      modal.style.width = 'min(1240px, 100%)';
      listEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-dossier]');
        if (!btn) return;
        active = btn.dataset.dossier;
        qsa('.dossier-person', listEl).forEach((b) => b.classList.toggle('is-active', b === btn));
        renderDetail();
        detail.scrollTop = 0;
        try { audio.sfx('click'); } catch {}
      });
    }
  });
}

function openSources() {
  const body = `
    <div class="settings-note" style="border-color:rgba(216,87,74,.35)">
      <b>免责声明</b><br />本作是政治讽刺同人游戏。剧情、台词、游戏机制与结局均为虚构演绎，基于 2026 年 12 月 3 日美国参议院银行委员会听证会及相关公开报道。它不代表任何真实人物的完整立场，也不构成对任何人的犯罪指控。涉及私生活的部分只讨论公共问责层面，不作露骨描写。
    </div>
    <div class="settings-col">
      <h3>公开报道 / SOURCES</h3>
      <div class="source-list">
        ${SOURCES.map((s) => `<div class="source-item"><a href="${s.url}" target="_blank" rel="noopener noreferrer">${ui.escapeHtml(s.label)}</a><p>${ui.escapeHtml(s.note)}</p></div>`).join('')}
      </div>
    </div>
    <div class="divider"></div>
    <div class="settings-grid">
      <div class="settings-col">
        <h3>真实性边界 / WHAT IS REAL</h3>
        <div class="settings-note">
          真实：议员姓名、党派、州、委员会角色；12/1 众议院闭门访谈、12/3 参议院公开听证、12/4 记录公开；138 次“I do not recall”、122 次“I don’t know”；上海房间设备证词；辞职/复职/特朗普发帖时间线；五位辩护律师姓名与履历；新加坡收入占比；H200 25% 抽成；Megaspeed 黑名单。<br /><br />
          虚构：12/4 的黄仁勋参议院“续会”本身、游戏中的对话措辞、追问内容、部分“书记员”旁白、结局与市场反应。真实世界没有 12/4 续会；AI 生成内容会被事实摘要约束，但仍可能出现戏剧化偏差。
        </div>
      </div>
      <div class="settings-col">
        <h3>技术 / UNDER THE HOOD</h3>
        <div class="settings-note">
          前端：原生 ES Modules + SVG 立绘 + WebAudio 合成音效，无外部图片/字体/音频依赖。<br />
          后端：零依赖 Node HTTP 服务，代理 DeepSeek Chat Completions。<br />
          证据：每幕证词由 DeepSeek 按角色提示词重写，但矛盾点、证物映射和胜负判定由本地引擎锁定，防止 AI 幻觉导致无解。<br />
          断线：任何 AI 失败都会自动回退到人工剧本，不阻塞通关。
        </div>
      </div>
    </div>`;
  ui.openModal({ title: '资料来源与免责声明', subtitle: 'THE RECORD · SOURCES & DISCLAIMER', body });
}

function openHelp() {
  const body = `
    <div class="help-steps">
      <div class="help-step"><div class="help-num">1</div><div><b>读证词</b><p>每一幕有 4 条证词。点击证词，在下方字幕里阅读。真正的矛盾往往藏在一条听起来最自信的证词里。</p></div></div>
      <div class="help-step"><div class="help-num">2</div><div><b>追问</b><p>按 Q 或「追问」让证人解释。追问不扣信誉，还能获得线索。每幕的第一次追问会给出一个提示。</p></div></div>
      <div class="help-step"><div class="help-num">3</div><div><b>出示证物</b><p>按 E / R 打开法庭记录，选一份证物，再点「出示此证物」。只有与证词直接矛盾的证物才能击穿防线。</p></div></div>
      <div class="help-step"><div class="help-num">4</div><div><b>别乱指</b><p>出示错误证物会扣信誉。信誉归零，听证会失控。困难模式扣得更多。提示可以救急，但会扣分。</p></div></div>
      <div class="help-step"><div class="help-num">5</div><div><b>最后的一击</b><p>三幕后，你只有一次机会选择决定性证物。选对才能拿到 S 级结局。</p></div></div>
    </div>
    <div class="divider"></div>
    <div class="settings-note">
      <b>快捷键</b>：1–4 选证词 · Q 追问 · E 法庭记录/出示 · R 法庭记录 · H 提示 · Space/Enter 继续对话 · Esc 关闭。
    </div>`;
  ui.openModal({ title: '怎么玩', subtitle: 'HOW TO PLAY · 五分钟，一个证人', body, className: 'modal--narrow' });
}

/* ───────────────────── settings ───────────────────── */
function openSettings() {
  const s = loadSettings();
  const st = getAIState();
  const body = `
    <div class="settings-grid">
      <div class="settings-col">
        <h3>DeepSeek 连接 / AI DIRECTOR</h3>
        <div class="settings-note">
          ${st.serverKey ? '服务端已配置 DeepSeek Key，你可以直接使用。' : '服务端未配置 Key。在下方填入你的 DeepSeek API Key，仅保存在本浏览器，并通过本游戏的本地代理转发。'}
          <br />Key 不会写入服务器日志，也不会发送给第三方。
        </div>
        <div class="field">
          <label>API Key <small>DEEPSEEK_API_KEY</small></label>
          <div class="key-row">
            <input id="set-key" type="password" autocomplete="off" spellcheck="false" placeholder="${st.serverKey ? '服务端已配置（可留空）' : s.apiKey ? '已保存（留空保持不变）' : 'sk-...'}" />
            <button class="btn" type="button" id="toggle-key">显示</button>
          </div>
          <div class="hint">仅用于本机代理请求；关闭页面后仍保存在 localStorage。公共电脑请用后清除。</div>
        </div>
        <div class="field">
          <label>模型 <small>MODEL</small></label>
          <select id="set-model">
            <option value="deepseek-chat" ${s.model === 'deepseek-chat' ? 'selected' : ''}>deepseek-chat · 快，适合实时证词</option>
            <option value="deepseek-reasoner" ${s.model === 'deepseek-reasoner' ? 'selected' : ''}>deepseek-reasoner · 慢，适合自由对谈</option>
          </select>
        </div>
        <div class="switch-row">
          <div class="switch-text"><b>AI 导演</b><span>开启后，每幕证词、追问反应与结局头条会实时生成；关闭则使用预写剧本。</span></div>
          <label class="switch"><input id="set-ai" type="checkbox" ${s.aiEnabled ? 'checked' : ''} /><i></i></label>
        </div>
        <div class="settings-actions">
          <button class="btn" type="button" id="test-ai"><span>测试连接</span></button>
          <button class="btn btn-primary" type="button" id="save-ai"><span>保存设置</span></button>
        </div>
        <div class="test-result" id="test-result"></div>
      </div>
      <div class="settings-col">
        <h3>游戏 / GAME</h3>
        <div class="settings-note">
          当前服务：<b>${st.serverKey ? '服务端 Key ✓' : '未配置服务端 Key'}</b><br />
          当前状态：<b>${st.configured ? 'AI 导演已连接' : '预写剧本模式'}</b><br />
          模型：<b>${ui.escapeHtml(st.model)}</b>
        </div>
        <div class="settings-actions">
          <button class="btn btn-ghost" type="button" id="clear-key">清除本地 API Key</button>
          <button class="btn btn-ghost" type="button" id="open-help">玩法说明</button>
          <button class="btn btn-ghost" type="button" id="open-sources">资料来源</button>
        </div>
        <div class="divider"></div>
        <h3>音效 / AUDIO</h3>
        <div class="switch-row">
          <div class="switch-text"><b>静音</b><span>关闭合成 BGM 与音效。</span></div>
          <label class="switch"><input id="set-muted" type="checkbox" ${s.muted ? 'checked' : ''} /><i></i></label>
        </div>
        <div class="settings-foot">
          提示：DeepSeek 调用需要网络。若出现 401/402/429，游戏会自动回退到预写剧本，不会卡关。<br /><br />
          本作与 NVIDIA、DeepSeek、美国参议院均无关联。政治讽刺，请勿当作新闻。
        </div>
      </div>
    </div>`;
  ui.openModal({
    title: '设置',
    subtitle: 'CONFIG · 本地优先，断线可玩',
    body,
    onMount(modal, close) {
      const keyInput = modal.querySelector('#set-key');
      const modelInput = modal.querySelector('#set-model');
      const aiInput = modal.querySelector('#set-ai');
      const mutedInput = modal.querySelector('#set-muted');
      const result = modal.querySelector('#test-result');
      modal.querySelector('#toggle-key').addEventListener('click', () => {
        const isPwd = keyInput.type === 'password';
        keyInput.type = isPwd ? 'text' : 'password';
        modal.querySelector('#toggle-key').textContent = isPwd ? '隐藏' : '显示';
      });
      modal.querySelector('#test-ai').addEventListener('click', async () => {
        result.className = 'test-result';
        result.textContent = '正在连接 DeepSeek…';
        const incoming = keyInput.value.trim();
        if (incoming) saveSettings({ apiKey: incoming });
        try {
          const r = await testConnection();
          result.className = 'test-result ok';
          result.textContent = `连接成功 · ${r.ms}ms · ${r.model || ''} · ${r.text.slice(0, 40)}`;
          await refreshAI(true);
        } catch (err) {
          result.className = 'test-result bad';
          result.textContent = `连接失败：${err.message}`;
        }
      });
      modal.querySelector('#save-ai').addEventListener('click', async () => {
        const incoming = keyInput.value.trim();
        const patch = { model: modelInput.value, aiEnabled: aiInput.checked, muted: mutedInput.checked };
        if (incoming) patch.apiKey = incoming;
        saveSettings(patch);
        audio.setMuted(mutedInput.checked);
        await refreshAI(true);
        ui.toast('设置已保存。', 'good', 1800);
        close();
      });
      modal.querySelector('#clear-key').addEventListener('click', async () => {
        const cur = loadSettings();
        clearSettings();
        saveSettings({ ...cur, apiKey: '' });
        keyInput.value = '';
        result.className = 'test-result';
        result.textContent = '本地 API Key 已清除。服务端 Key（如果配置）仍然可用。';
        await refreshAI(true);
      });
      modal.querySelector('#open-help').addEventListener('click', () => { close(); openHelp(); });
      modal.querySelector('#open-sources').addEventListener('click', () => { close(); openSources(); });
    }
  });
}

/* ───────────────────── navigation / events ───────────────────── */
function bind() {
  bindGame();
  initChat();

  qs('#btn-start')?.addEventListener('click', () => {
    audio.init();
    audio.setScene('title');
    appState.mode = null;
    ui.setScreen('mode');
  });

  qsa('[data-mode]').forEach((card) => {
    card.addEventListener('click', () => {
      audio.init();
      try { audio.sfx('gavel'); } catch {}
      appState.mode = card.dataset.mode;
      if (appState.mode === 'senator') {
        renderPremier();
        ui.setScreen('senator');
      } else {
        game.start({ mode: 'jensen', difficulty: appState.difficulty });
      }
    });
  });

  qsa('#difficulty-pills [data-difficulty]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyDifficulty(btn.dataset.difficulty);
      try { audio.sfx('select'); } catch {}
    });
  });

  qs('#btn-start-senator')?.addEventListener('click', () => {
    audio.init();
    saveSettings({ playerSenator: appState.senator, difficulty: appState.difficulty });
    game.start({ mode: 'senator', playerId: appState.senator, difficulty: appState.difficulty });
  });

  qs('#brief-back')?.addEventListener('click', () => {
    if (game.state.mode === 'senator') ui.setScreen('senator');
    else ui.setScreen('mode');
  });

  document.addEventListener('click', (e) => {
    const open = e.target.closest('[data-open]');
    if (open) {
      const kind = open.dataset.open;
      try { audio.sfx('click'); } catch {}
      if (kind === 'profiles') openProfiles();
      else if (kind === 'settings') openSettings();
      else if (kind === 'sources') openSources();
      else if (kind === 'chat') openChat();
      else if (kind === 'record') game.openRecord();
      else if (kind === 'help') openHelp();
      return;
    }
    const back = e.target.closest('[data-back]');
    if (back) {
      const target = back.dataset.back;
      audio.setScene(target === 'title' ? 'title' : 'hearing');
      if (target === 'title') game.state.active = false;
      ui.setScreen(target);
      return;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '?' && !e.target.closest('input, textarea, select')) {
      if (!qs('#modal-root')?.children.length) openHelp();
    }
  });

  const ticker = qs('.ticker-content');
  if (ticker) ticker.addEventListener('animationiteration', () => {});

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) audio.setScene('off');
    else if (qs('#screen-title')?.classList.contains('is-active')) audio.setScene('title');
  });
}

/* ───────────────────── start ───────────────────── */
paintTitle();
applyDifficulty(appState.difficulty, false);
audio.setMuted(Boolean(loadSettings().muted));
renderPremier();
bind();
liveClock();
refreshAI(true);

window.addEventListener('unhandledrejection', (e) => {
  if (e.reason?.message && /AI|DeepSeek|fetch/i.test(e.reason.message)) {
    ui.toast(`AI 请求失败，已使用预写内容：${e.reason.message}`, 'bad', 4000);
  }
});
