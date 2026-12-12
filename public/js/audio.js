/**
 * Tiny WebAudio synth: gavel, objection sting, tension loop.
 * No external audio files, no autoplay before a user gesture.
 */
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.scene = null;
    this.timer = null;
    this.step = 0;
    this.noiseBuf = null;
  }

  init() {
    if (this.ctx) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    this.ctx = new Ctx();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.55;
    this.master.connect(this.ctx.destination);
    this.noiseBuf = this.makeNoise();
  }

  ensure() {
    this.init();
    if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  makeNoise() {
    const len = this.ctx.sampleRate * 1.2;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : 0.55, this.ctx.currentTime, 0.02);
  }

  tone({ freq = 220, dur = 0.2, type = 'sine', gain = 0.06, slide = null, delay = 0, attack = 0.006, release = 0.08 }) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slide), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + release);
    osc.connect(g).connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + release + 0.02);
  }

  noise({ dur = 0.2, gain = 0.1, filter = 1200, type = 'lowpass', delay = 0, sweep = null, q = 1 }) {
    if (!this.ctx || this.muted || !this.noiseBuf) return;
    const t0 = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(filter, t0);
    if (sweep) f.frequency.exponentialRampToValueAtTime(Math.max(60, sweep), t0 + dur);
    f.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(this.master);
    src.start(t0);
    src.stop(t0 + dur + 0.03);
  }

  sfx(name) {
    this.ensure();
    if (!this.ctx || this.muted) return;
    switch (name) {
      case 'click':
        this.tone({ freq: 720, dur: 0.035, type: 'triangle', gain: 0.035 });
        break;
      case 'select':
        this.tone({ freq: 540, dur: 0.06, type: 'triangle', gain: 0.05 });
        this.tone({ freq: 810, dur: 0.06, type: 'triangle', gain: 0.035, delay: 0.05 });
        break;
      case 'type':
        this.tone({ freq: 1400 + Math.random() * 500, dur: 0.012, type: 'square', gain: 0.008 });
        break;
      case 'gavel':
        this.noise({ dur: 0.16, gain: 0.22, filter: 900, sweep: 120, type: 'lowpass' });
        this.tone({ freq: 120, dur: 0.13, type: 'sine', gain: 0.2, slide: 45 });
        this.noise({ dur: 0.05, gain: 0.12, filter: 2600, type: 'highpass', delay: 0.01 });
        break;
      case 'objection':
        this.tone({ freq: 98, dur: 0.55, type: 'sawtooth', gain: 0.12, slide: 58 });
        this.tone({ freq: 147, dur: 0.5, type: 'sawtooth', gain: 0.09, slide: 73 });
        this.tone({ freq: 196, dur: 0.45, type: 'square', gain: 0.055, slide: 98 });
        this.noise({ dur: 0.35, gain: 0.2, filter: 2200, sweep: 400 });
        this.tone({ freq: 60, dur: 0.5, type: 'sine', gain: 0.2, slide: 30, delay: 0.02 });
        break;
      case 'damage':
        this.tone({ freq: 70, dur: 0.35, type: 'sine', gain: 0.22, slide: 28 });
        this.noise({ dur: 0.3, gain: 0.16, filter: 500, sweep: 100 });
        break;
      case 'success':
        [523, 659, 784, 1046].forEach((f, i) => this.tone({ freq: f, dur: 0.22, type: 'triangle', gain: 0.06, delay: i * 0.075 }));
        break;
      case 'stamp':
        this.tone({ freq: 150, dur: 0.12, type: 'sine', gain: 0.16, slide: 60 });
        this.noise({ dur: 0.08, gain: 0.12, filter: 1800, type: 'bandpass' });
        break;
      case 'ding':
        this.tone({ freq: 880, dur: 0.5, type: 'sine', gain: 0.07 });
        this.tone({ freq: 1320, dur: 0.4, type: 'sine', gain: 0.035, delay: 0.02 });
        break;
      case 'whoosh':
        this.noise({ dur: 0.45, gain: 0.14, filter: 300, sweep: 3200, type: 'bandpass', q: 0.8 });
        break;
      case 'paper':
        // page turn: dry paper crackle, no copyrighted sample
        this.noise({ dur: 0.16, gain: 0.07, filter: 1800, sweep: 5000, type: 'highpass', q: 0.7 });
        this.noise({ dur: 0.05, gain: 0.04, filter: 4200, type: 'bandpass', delay: 0.08 });
        this.tone({ freq: 2400, dur: 0.03, type: 'triangle', gain: 0.012 });
        break;
      case 'camera':
        this.noise({ dur: 0.03, gain: 0.12, filter: 5000, type: 'highpass' });
        this.tone({ freq: 1800, dur: 0.025, type: 'square', gain: 0.02 });
        this.noise({ dur: 0.12, gain: 0.05, filter: 700, type: 'bandpass', delay: 0.025, q: 2 });
        break;
      case 'gasp':
        this.noise({ dur: 0.55, gain: 0.13, filter: 350, sweep: 1600, type: 'bandpass', q: 0.9 });
        this.tone({ freq: 110, dur: 0.45, type: 'sine', gain: 0.045, slide: 70 });
        break;
      case 'murmur':
        this.noise({ dur: 0.7, gain: 0.075, filter: 220, sweep: 520, type: 'bandpass', q: 1.6 });
        this.noise({ dur: 0.45, gain: 0.04, filter: 900, type: 'lowpass', delay: 0.12 });
        break;
      case 'impact':
        this.tone({ freq: 62, dur: 0.38, type: 'sine', gain: 0.2, slide: 28 });
        this.noise({ dur: 0.28, gain: 0.12, filter: 380, sweep: 90, type: 'lowpass' });
        this.tone({ freq: 240, dur: 0.22, type: 'triangle', gain: 0.04, slide: 80, delay: 0.02 });
        break;
      case 'riser':
        this.tone({ freq: 90, dur: 0.9, type: 'sawtooth', gain: 0.035, slide: 260 });
        this.noise({ dur: 0.8, gain: 0.055, filter: 300, sweep: 2600, type: 'bandpass', q: 0.7 });
        break;
      case 'heartbeat':
        this.tone({ freq: 58, dur: 0.14, type: 'sine', gain: 0.13, slide: 38 });
        this.tone({ freq: 54, dur: 0.12, type: 'sine', gain: 0.09, slide: 36, delay: 0.22 });
        break;
      case 'verdict':
        [196, 246.9, 293.7, 392].forEach((f, i) => this.tone({ freq: f, dur: 1.4, type: 'sine', gain: 0.05, delay: i * 0.12 }));
        break;
      default:
        break;
    }
  }

  setScene(scene) {
    this.init();
    if (!this.ctx) return;
    if (this.scene === scene) return;
    this.scene = scene;
    this.stopLoop();
    if (scene === 'off' || this.muted) return;
    this.step = 0;
    const tick = () => {
      if (!this.ctx || this.muted || this.scene === 'off') return;
      const s = this.step++;
      if (scene === 'title') {
        const notes = [110, 130.81, 164.81, 196, 164.81, 130.81];
        const f = notes[s % notes.length];
        if (s % 4 === 0) {
          this.tone({ freq: f / 2, dur: 2.2, type: 'sine', gain: 0.035, attack: 0.4, release: 0.8 });
          this.tone({ freq: f, dur: 1.8, type: 'triangle', gain: 0.022, attack: 0.3 });
        }
        if (s % 2 === 1) this.tone({ freq: f * 2, dur: 0.9, type: 'sine', gain: 0.016, attack: 0.05 });
        if (s % 8 === 6) this.tone({ freq: 1046.5, dur: 1.6, type: 'sine', gain: 0.012, attack: 0.01 });
      } else if (scene === 'hearing') {
        const bass = [73.42, 73.42, 82.41, 65.41];
        const b = bass[s % 4];
        if (s % 2 === 0) {
          this.tone({ freq: b, dur: 0.7, type: 'triangle', gain: 0.04, attack: 0.01 });
          this.tone({ freq: b * 2, dur: 0.35, type: 'sine', gain: 0.018 });
        }
        if (s % 4 === 3) this.noise({ dur: 0.06, gain: 0.02, filter: 6000, type: 'highpass' });
        if (s % 8 === 1) this.tone({ freq: b * 4, dur: 1.4, type: 'sine', gain: 0.01, attack: 0.2 });
      } else if (scene === 'verdict') {
        if (s % 8 === 0) {
          [146.83, 174.61, 220, 293.66].forEach((f) => this.tone({ freq: f, dur: 3.5, type: 'sine', gain: 0.018, attack: 0.6, release: 1.2 }));
        }
      } else if (scene === 'chat') {
        if (s % 6 === 0) this.tone({ freq: [130.81, 155.56, 196][s % 3], dur: 2.4, type: 'sine', gain: 0.02, attack: 0.5 });
      }
    };
    tick();
    this.timer = setInterval(tick, scene === 'hearing' ? 620 : 900);
  }

  stopLoop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }
}

export const audio = new AudioEngine();
