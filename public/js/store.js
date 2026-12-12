const SETTINGS_KEY = 'turnaround.settings.v1';

const DEFAULTS = {
  apiKey: '',
  model: 'deepseek-chat',
  aiEnabled: true,
  muted: false,
  difficulty: 'rehearsal',
  lang: 'zh',
  playerSenator: 'warren',
  best: {}
};

export function loadSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    return { ...DEFAULTS, ...raw, best: { ...DEFAULTS.best, ...(raw.best || {}) } };
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveSettings(patch) {
  const next = { ...loadSettings(), ...patch };
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

export function clearSettings() {
  try { localStorage.removeItem(SETTINGS_KEY); } catch {}
}

export function recordBest(mode, rank, score) {
  const settings = loadSettings();
  const order = { S: 5, A: 4, B: 3, C: 2 };
  const previous = settings.best[mode];
  if (!previous || order[rank] > order[previous.rank] || (order[rank] === order[previous.rank] && score > previous.score)) {
    settings.best[mode] = { rank, score, at: Date.now() };
    saveSettings({ best: settings.best });
  }
}
