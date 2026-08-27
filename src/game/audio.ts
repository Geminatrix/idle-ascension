import type { MusicTheme, Settings } from "./types";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let sfxGain: GainNode | null = null;
let musicGain: GainNode | null = null;
let analyser: AnalyserNode | null = null;
let unlocked = false;

type ThemeId = MusicTheme;
const THEMES: Record<
  ThemeId,
  { name: string; bpm: number; pad: number[]; bass: number[]; lead: number[] }
> = {
  title: {
    name: "Player Detected",
    bpm: 56,
    pad: [36, 43],
    bass: [36, 0, 0, 0, 36, 0, 34, 0, 36, 0, 0, 0, 31, 0, 34, 0],
    lead: [0, 0, 55, 0, 0, 58, 0, 0, 55, 0, 51, 0, 0, 58, 0, 0],
  },
  hub: {
    name: "Quiet Dominion",
    bpm: 64,
    pad: [38, 45],
    bass: [38, 0, 0, 45, 0, 0, 43, 0, 38, 0, 41, 0, 0, 45, 0, 0],
    lead: [62, 0, 0, 65, 0, 67, 0, 65, 62, 0, 58, 0, 0, 65, 0, 0],
  },
  combat: {
    name: "Gate Pulse",
    bpm: 100,
    pad: [31, 38],
    bass: [31, 0, 31, 31, 34, 0, 31, 0, 31, 31, 0, 38, 34, 0, 31, 0],
    lead: [55, 0, 58, 55, 0, 62, 58, 0, 55, 53, 0, 58, 0, 62, 0, 58],
  },
  shop: {
    name: "Stall Light",
    bpm: 72,
    pad: [41, 48],
    bass: [41, 0, 0, 48, 0, 0, 46, 0, 41, 0, 43, 0, 0, 48, 0, 0],
    lead: [65, 0, 68, 0, 0, 72, 0, 68, 65, 0, 60, 0, 0, 68, 0, 65],
  },
  abyss: {
    name: "The Wound",
    bpm: 76,
    pad: [29, 36],
    bass: [29, 0, 29, 0, 32, 0, 28, 0, 29, 29, 0, 24, 0, 32, 0, 0],
    lead: [0, 53, 0, 56, 0, 0, 51, 0, 53, 0, 48, 0, 0, 56, 0, 51],
  },
};

let theme: ThemeId = "title";
let wantMusic = true;
let step = 0;
let nextNote = 0;
let timer: number | null = null;
const pads: { osc: OscillatorNode; gain: GainNode }[] = [];

function ac(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!C) return null;
    ctx = new C({ latencyHint: "interactive" });
    master = ctx.createGain();
    sfxGain = ctx.createGain();
    musicGain = ctx.createGain();
    analyser = ctx.createAnalyser();
    analyser.fftSize = 64;
    analyser.smoothingTimeConstant = 0.8;
    master.gain.value = 0.7;
    sfxGain.gain.value = 0.8;
    musicGain.gain.value = 0.0001;
    sfxGain.connect(master);
    musicGain.connect(analyser);
    analyser.connect(master);
    master.connect(ctx.destination);
  }
  return ctx;
}

function midi(n: number): number {
  return 440 * Math.pow(2, (n - 69) / 12);
}

function curve(v: number): number {
  const x = Math.max(0, Math.min(1, v));
  return x * x;
}

export function unlockAudio(): void {
  const c = ac();
  if (!c) return;
  if (c.state === "suspended") void c.resume();
  unlocked = true;
}

export function setBuses(opts: {
  sfx: boolean;
  music: boolean;
  masterVol?: number;
  sfxVol?: number;
  musicVol?: number;
}): void {
  const c = ac();
  if (!c || !sfxGain || !musicGain || !master) return;
  const t = c.currentTime;
  master.gain.setTargetAtTime(curve(opts.masterVol ?? 0.85) * 0.9, t, 0.05);
  sfxGain.gain.setTargetAtTime(opts.sfx ? curve(opts.sfxVol ?? 0.85) * 0.9 : 0, t, 0.04);
  wantMusic = opts.music;
  const mv = opts.music ? curve(opts.musicVol ?? 0.78) * 0.48 : 0;
  musicGain.gain.setTargetAtTime(Math.max(0.0001, mv), t, 0.08);
  if (opts.music && unlocked) startSequencer();
  else stopSequencer();
}

export function applySettingsAudio(s: Settings): void {
  setBuses({
    sfx: s.sfx,
    music: s.music,
    masterVol: s.masterVol,
    sfxVol: s.sfxVol,
    musicVol: s.musicVol,
  });
}

function envGain(duration: number, peak: number, dest: AudioNode): GainNode | null {
  const c = ac();
  if (!c || !dest) return null;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, c.currentTime);
  g.gain.exponentialRampToValueAtTime(peak, c.currentTime + 0.018);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration);
  g.connect(dest);
  return g;
}

function tone(freq: number, duration: number, type: OscillatorType, peak = 0.12, detune = 0): void {
  const c = ac();
  if (!c || !sfxGain || !unlocked) return;
  const o = c.createOscillator();
  o.type = type;
  o.frequency.value = freq;
  o.detune.value = detune;
  const g = envGain(duration, peak, sfxGain);
  if (!g) return;
  o.connect(g);
  o.start();
  o.stop(c.currentTime + duration + 0.02);
}

function noise(duration: number, peak = 0.08): void {
  const c = ac();
  if (!c || !sfxGain || !unlocked) return;
  const n = Math.floor(c.sampleRate * duration);
  const buf = c.createBuffer(1, n, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < n; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const filter = c.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 900 + Math.random() * 700;
  const g = envGain(duration, peak, sfxGain);
  if (!g) return;
  src.connect(filter);
  filter.connect(g);
  src.start();
}

function schedTone(
  dest: AudioNode,
  when: number,
  freq: number,
  dur: number,
  type: OscillatorType,
  peak: number,
): void {
  const c = ac();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(peak, when + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  o.connect(g);
  g.connect(dest);
  o.start(when);
  o.stop(when + dur + 0.02);
}

function startPads(): void {
  const c = ac();
  if (!c || !musicGain) return;
  stopPads();
  const spec = THEMES[theme];
  for (const n of spec.pad) {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = "sine";
    o.frequency.value = midi(n);
    o.detune.value = (Math.random() - 0.5) * 8;
    g.gain.value = 0.0001;
    o.connect(g);
    g.connect(musicGain);
    o.start();
    g.gain.setTargetAtTime(0.16, c.currentTime, 0.8);
    pads.push({ osc: o, gain: g });
  }
}

function stopPads(): void {
  const c = ac();
  for (const p of pads) {
    try {
      if (c) p.gain.gain.setTargetAtTime(0.0001, c.currentTime, 0.12);
      p.osc.stop((c?.currentTime ?? 0) + 0.4);
    } catch {
      /* already stopped */
    }
  }
  pads.length = 0;
}

function schedNoise(dest: AudioNode, when: number, dur: number, peak: number, freq = 4200): void {
  const c = ac();
  if (!c) return;
  const n = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, Math.max(1, n), c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const filter = c.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = freq;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(peak, when + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  src.connect(filter);
  filter.connect(g);
  g.connect(dest);
  src.start(when);
  src.stop(when + dur + 0.02);
}

function playStep(when: number, i: number): void {
  const c = ac();
  if (!c || !musicGain) return;
  const spec = THEMES[theme];
  const bass = spec.bass[i % spec.bass.length];
  const lead = spec.lead[i % spec.lead.length];
  if (bass) {
    schedTone(musicGain, when, midi(bass), 0.32, "sine", 0.2);
    schedTone(musicGain, when, midi(bass) * 2, 0.14, "triangle", 0.05);
  }
  if (lead) {
    schedTone(musicGain, when, midi(lead), 0.28, "triangle", 0.1);
    schedTone(musicGain, when, midi(lead) * 2, 0.16, "sine", 0.03);
  }
  if (theme === "combat" || theme === "abyss") {
    if (i % 4 === 0) schedTone(musicGain, when, midi(spec.bass[0] || 31), 0.08, "sine", 0.12);
    if (i % 2 === 0) schedNoise(musicGain, when, 0.04, 0.035, 5000);
  }
  if (theme === "shop" && i % 4 === 0) {
    schedTone(musicGain, when, midi(72), 0.18, "sine", 0.06);
  }
  if (theme === "title" && i === 0) {
    schedTone(musicGain, when, midi(43), 0.6, "sine", 0.08);
  }
}

function tickScheduler(): void {
  const c = ac();
  if (!c || !wantMusic || !unlocked) return;
  const spec = THEMES[theme];
  const stepDur = 60 / (spec.bpm * 2);
  if (nextNote < c.currentTime) nextNote = c.currentTime;
  while (nextNote < c.currentTime + 0.18) {
    playStep(nextNote, step);
    nextNote += stepDur;
    step = (step + 1) % 16;
  }
}

function startSequencer(): void {
  if (timer != null) return;
  const c = ac();
  if (!c || !unlocked || !wantMusic) return;
  nextNote = c.currentTime + 0.05;
  step = 0;
  startPads();
  timer = window.setInterval(tickScheduler, 25);
}

function stopSequencer(): void {
  if (timer != null) {
    window.clearInterval(timer);
    timer = null;
  }
  stopPads();
}

export function setMusicTheme(next: ThemeId): void {
  if (theme === next) {
    if (wantMusic && unlocked && timer == null) startSequencer();
    return;
  }
  theme = next;
  if (!wantMusic || !unlocked) return;
  stopSequencer();
  startSequencer();
}

export function musicInfo(): { theme: ThemeId; name: string } {
  return { theme, name: THEMES[theme].name };
}

export function musicLevels(out: Uint8Array): Uint8Array {
  if (!analyser) {
    out.fill(0);
    return out;
  }
  analyser.getByteFrequencyData(out as unknown as Uint8Array<ArrayBuffer>);
  return out;
}

export function duckMusic(amount = 0.45, ms = 180): void {
  const c = ac();
  if (!c || !musicGain || !wantMusic) return;
  const now = c.currentTime;
  const cur = musicGain.gain.value;
  musicGain.gain.cancelScheduledValues(now);
  musicGain.gain.setValueAtTime(cur, now);
  musicGain.gain.linearRampToValueAtTime(Math.max(0.0001, cur * amount), now + 0.03);
  musicGain.gain.linearRampToValueAtTime(cur, now + ms / 1000);
}

export function sfxUi(): void {
  tone(620 + Math.random() * 40, 0.05, "square", 0.04);
}

export function sfxTab(): void {
  tone(480 + Math.random() * 30, 0.06, "triangle", 0.045);
}

export function sfxHit(crit = false): void {
  noise(0.08, crit ? 0.14 : 0.07);
  tone(crit ? 220 : 140, 0.09, "sawtooth", crit ? 0.1 : 0.06, (Math.random() - 0.5) * 40);
  if (crit) duckMusic(0.5, 140);
}

export function sfxSkill(kind: string): void {
  if (kind === "slash") {
    noise(0.12, 0.1);
    tone(180, 0.16, "sawtooth", 0.09);
  } else if (kind === "bind") {
    tone(90, 0.28, "sine", 0.1);
    tone(240, 0.2, "triangle", 0.06);
  } else if (kind === "pulse") {
    tone(70, 0.35, "sine", 0.12);
    noise(0.2, 0.1);
    duckMusic(0.4, 220);
  } else if (kind === "step") {
    tone(520, 0.1, "sine", 0.07);
    tone(780, 0.12, "triangle", 0.04);
  } else if (kind === "potion") {
    tone(392, 0.12, "sine", 0.07);
    tone(523, 0.16, "triangle", 0.05);
  } else {
    tone(300, 0.08, "square", 0.05);
  }
}

export function sfxLevel(): void {
  [523, 659, 784, 1046].forEach((f, i) => {
    window.setTimeout(() => tone(f, 0.18, "triangle", 0.08), i * 90);
  });
}

export function sfxRank(): void {
  [261, 329, 392, 523, 659, 784].forEach((f, i) => {
    window.setTimeout(() => tone(f, 0.28, "sine", 0.1), i * 110);
  });
}

export function sfxExtract(): void {
  tone(55, 0.6, "sine", 0.14);
  window.setTimeout(() => tone(110, 0.5, "triangle", 0.08), 120);
  window.setTimeout(() => {
    tone(440, 0.3, "sine", 0.07);
    tone(880, 0.4, "triangle", 0.05);
  }, 400);
}

export function sfxWin(soft = false): void {
  if (soft) {
    tone(523, 0.14, "triangle", 0.032);
    window.setTimeout(() => tone(659, 0.16, "sine", 0.024), 90);
    return;
  }
  [392, 523, 659].forEach((f, i) => {
    window.setTimeout(() => tone(f, 0.22, "triangle", 0.08), i * 100);
  });
}

export function sfxLose(): void {
  tone(180, 0.3, "sine", 0.08);
  window.setTimeout(() => tone(110, 0.4, "triangle", 0.07), 160);
}

export function sfxUnlock(): void {
  [392, 494, 587, 784].forEach((f, i) => {
    window.setTimeout(() => tone(f, 0.2, "triangle", 0.07), i * 80);
  });
}

export function sfxSynergy(): void {
  tone(110, 0.4, "sine", 0.1);
  window.setTimeout(() => tone(165, 0.35, "triangle", 0.07), 90);
  window.setTimeout(() => tone(330, 0.3, "sine", 0.05), 180);
}

export function sfxWave(): void {
  tone(98, 0.22, "sine", 0.055);
  noise(0.1, 0.035);
}

export function sfxWaveSoft(): void {
  tone(110, 0.14, "sine", 0.03);
}

export function sfxEvent(): void {
  tone(880, 0.08, "square", 0.035);
  window.setTimeout(() => tone(1175, 0.12, "triangle", 0.04), 60);
}

export function sfxShop(): void {
  tone(784, 0.1, "sine", 0.05);
  window.setTimeout(() => tone(988, 0.16, "triangle", 0.04), 80);
}

export function resumeIfNeeded(): void {
  const c = ac();
  if (c && c.state === "suspended") void c.resume();
}
