import type { AmbienceProfile, SfxName } from './types';

/**
 * Fully synthesised audio. A single AudioContext; one ambient "bed" at a time.
 * Every node and timer created for an ambience is tracked and torn down on change.
 */
class AudioEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private sfxBus!: GainNode;
  private ambBus!: GainNode;
  private noiseBuf: AudioBuffer | null = null;
  private ambNodes: AudioNode[] = [];
  private ambSources: (OscillatorNode | AudioBufferSourceNode)[] = [];
  private timers: number[] = [];
  private volume = 0.7;
  private muted = false;
  private tension = 0;
  private profile: AmbienceProfile | null = null;
  private lastSfx: Record<string, number> = {};

  /** Must be called from a user gesture. Safe to call repeatedly. */
  unlock() {
    if (!this.ctx) {
      const Ctor = window.AudioContext || (window as any).webkitAudioContext;
      if (!Ctor) return;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.connect(this.ctx.destination);
      this.sfxBus = this.ctx.createGain();
      this.sfxBus.connect(this.master);
      this.ambBus = this.ctx.createGain();
      this.ambBus.gain.value = 0.55;
      this.ambBus.connect(this.master);
      this.applyVolume();
      const len = this.ctx.sampleRate * 2;
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      if (this.profile) this.startAmbience(this.profile);
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
  }

  setVolume(v: number, muted: boolean) {
    this.volume = v;
    this.muted = muted;
    this.applyVolume();
  }

  private applyVolume() {
    if (!this.ctx) return;
    const target = this.muted ? 0 : this.volume;
    this.master.gain.setTargetAtTime(target, this.ctx.currentTime, 0.05);
  }

  setTension(t: number) {
    this.tension = Math.max(0, Math.min(1, t));
  }

  /** Change the ambient bed. Pass null for silence (menus fade to near-silence). */
  setAmbience(p: AmbienceProfile | null) {
    this.profile = p;
    if (!this.ctx) return;
    this.stopAmbience();
    if (p) this.startAmbience(p);
  }

  private track<T extends AudioNode>(n: T): T {
    this.ambNodes.push(n);
    return n;
  }

  private stopAmbience() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const oldSources = this.ambSources;
    const oldNodes = this.ambNodes;
    this.ambSources = [];
    this.ambNodes = [];
    this.timers.forEach((t) => window.clearTimeout(t));
    this.timers = [];
    // fade the bus copies out by stopping sources slightly later
    oldNodes.forEach((n) => {
      if (n instanceof GainNode) n.gain.setTargetAtTime(0, now, 0.3);
    });
    oldSources.forEach((s) => {
      try { s.stop(now + 1.2); } catch { /* already stopped */ }
    });
    window.setTimeout(() => oldNodes.forEach((n) => n.disconnect()), 1500);
  }

  private startAmbience(p: AmbienceProfile) {
    const ctx = this.ctx!;
    const now = ctx.currentTime;
    // Drone: two detuned sines through a low-pass
    const droneGain = this.track(ctx.createGain());
    droneGain.gain.setValueAtTime(0, now);
    droneGain.gain.linearRampToValueAtTime(0.12 + this.tension * 0.06, now + 3);
    const lp = this.track(ctx.createBiquadFilter());
    lp.type = 'lowpass';
    lp.frequency.value = 220 + this.tension * 200;
    lp.connect(droneGain).connect(this.ambBus);
    [p.base, p.base * 1.006 + this.tension * 1.5, p.base * 1.5].forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = i === 2 ? 'triangle' : 'sine';
      o.frequency.value = f;
      const g = this.track(ctx.createGain());
      g.gain.value = i === 2 ? 0.15 : 0.5;
      o.connect(g).connect(lp);
      o.start(now);
      this.ambSources.push(o);
    });
    // Slow breathing LFO on the drone
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = this.track(ctx.createGain());
    lfoGain.gain.value = 60;
    lfo.connect(lfoGain).connect(lp.frequency);
    lfo.start(now);
    this.ambSources.push(lfo);

    // Electrical hum
    if (p.hum > 0) {
      const hum = ctx.createOscillator();
      hum.type = 'sawtooth';
      hum.frequency.value = 100;
      const hf = this.track(ctx.createBiquadFilter());
      hf.type = 'lowpass';
      hf.frequency.value = 300;
      const hg = this.track(ctx.createGain());
      hg.gain.setValueAtTime(0, now);
      hg.gain.linearRampToValueAtTime(p.hum * 0.05, now + 2);
      hum.connect(hf).connect(hg).connect(this.ambBus);
      hum.start(now);
      this.ambSources.push(hum);
    }

    // Room tone (filtered noise)
    if (p.noise > 0 && this.noiseBuf) {
      const n = ctx.createBufferSource();
      n.buffer = this.noiseBuf;
      n.loop = true;
      const bp = this.track(ctx.createBiquadFilter());
      bp.type = 'bandpass';
      bp.frequency.value = 500;
      bp.Q.value = 0.6;
      const ng = this.track(ctx.createGain());
      ng.gain.setValueAtTime(0, now);
      ng.gain.linearRampToValueAtTime(p.noise * 0.035, now + 3);
      n.connect(bp).connect(ng).connect(this.ambBus);
      n.start(now);
      this.ambSources.push(n);
    }

    if (p.tick) this.scheduleTick();
    if (p.footsteps) this.scheduleFootsteps();
  }

  private later(ms: number, fn: () => void) {
    const id = window.setTimeout(() => {
      this.timers = this.timers.filter((t) => t !== id);
      fn();
    }, ms);
    this.timers.push(id);
  }

  private scheduleTick() {
    // Ticks slow down and become irregular as tension grows.
    const interval = 1000 + this.tension * 400 * Math.random();
    this.later(interval, () => {
      this.click(1800, 0.018, 0.04);
      this.scheduleTick();
    });
  }

  private scheduleFootsteps() {
    const wait = 14000 + Math.random() * 22000 - this.tension * 8000;
    this.later(Math.max(6000, wait), () => {
      const steps = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < steps; i++) {
        this.later(i * 620, () => this.thump(0.05 + this.tension * 0.05));
      }
      this.scheduleFootsteps();
    });
  }

  private click(freq: number, dur: number, gain: number, bus?: AudioNode) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'square';
    o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(bus ?? this.ambBus);
    o.start(t);
    o.stop(t + dur + 0.02);
    o.onended = () => g.disconnect();
  }

  private noiseBurst(opts: { dur: number; gain: number; freq: number; q?: number; sweepTo?: number; type?: BiquadFilterType }) {
    const ctx = this.ctx;
    if (!ctx || !this.noiseBuf) return;
    const t = ctx.currentTime;
    const s = ctx.createBufferSource();
    s.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = opts.type ?? 'bandpass';
    f.frequency.setValueAtTime(opts.freq, t);
    if (opts.sweepTo) f.frequency.exponentialRampToValueAtTime(opts.sweepTo, t + opts.dur);
    f.Q.value = opts.q ?? 1;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(opts.gain, t + Math.min(0.08, opts.dur / 3));
    g.gain.exponentialRampToValueAtTime(0.0001, t + opts.dur);
    s.connect(f).connect(g).connect(this.sfxBus);
    s.start(t, Math.random());
    s.stop(t + opts.dur + 0.05);
    s.onended = () => { f.disconnect(); g.disconnect(); };
  }

  private thump(gain: number) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(90, t);
    o.frequency.exponentialRampToValueAtTime(40, t + 0.15);
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    o.connect(g).connect(this.ambBus);
    o.start(t);
    o.stop(t + 0.3);
    o.onended = () => g.disconnect();
  }

  tone(freq: number, dur = 0.55, gain = 0.18) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.value = freq;
    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = freq * 2.002;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const g2 = ctx.createGain();
    g2.gain.value = 0.15;
    o.connect(g);
    o2.connect(g2).connect(g);
    g.connect(this.sfxBus);
    o.start(t); o2.start(t);
    o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
    o.onended = () => { g.disconnect(); g2.disconnect(); };
  }

  sfx(name: SfxName) {
    if (!this.ctx) return;
    // Throttle identical effects so they never pile up.
    const nowMs = performance.now();
    if (nowMs - (this.lastSfx[name] ?? 0) < 70) return;
    this.lastSfx[name] = nowMs;
    switch (name) {
      case 'click': this.click(2400, 0.03, 0.03, this.sfxBus); break;
      case 'pickup': this.tone(523.25, 0.25, 0.08); setTimeout(() => this.tone(783.99, 0.4, 0.06), 90); break;
      case 'page': this.noiseBurst({ dur: 0.35, gain: 0.08, freq: 3000, sweepTo: 1200, q: 0.5 }); break;
      case 'open': this.noiseBurst({ dur: 0.6, gain: 0.08, freq: 300, sweepTo: 900, q: 2 }); this.thump(0.08); break;
      case 'door': this.thump(0.16); this.noiseBurst({ dur: 1.2, gain: 0.05, freq: 180, sweepTo: 90, q: 3 }); break;
      case 'thud': this.thump(0.2); break;
      case 'fail': this.tone(110, 0.5, 0.1); this.tone(116.5, 0.5, 0.08); break;
      case 'buzz': {
        const ctx = this.ctx; const t = ctx.currentTime;
        const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 120;
        const g = ctx.createGain(); g.gain.setValueAtTime(0.04, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
        o.connect(g).connect(this.sfxBus); o.start(t); o.stop(t + 0.85); o.onended = () => g.disconnect();
        break;
      }
      case 'whisper':
        this.noiseBurst({ dur: 1.6, gain: 0.05, freq: 1800, sweepTo: 700, q: 4 });
        setTimeout(() => this.noiseBurst({ dur: 1.2, gain: 0.03, freq: 2600, sweepTo: 1100, q: 5 }), 400);
        break;
      case 'success': {
        // A minor, unresolved chord: relief, not triumph.
        [220, 261.63, 329.63].forEach((f, i) => setTimeout(() => this.tone(f, 1.6, 0.07), i * 120));
        break;
      }
    }
  }
}

export const audio = new AudioEngine();
