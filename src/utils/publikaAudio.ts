import { PUBLIKA_CONFIG } from '../config/appConfig';

type AudioEngineMode = 'none' | 'mp3' | 'synth';

interface PublikaWindow extends Window {
  webkitAudioContext?: typeof AudioContext;
}

const CUSTOM_TRACK_URL = PUBLIKA_CONFIG.assets.backgroundMusic;
const MP3_COMFORT_VOLUME = 0.32;
const SYNTH_MASTER_VOLUME = 0.24;

// Singleton module-level state so audio is initialized & started only once
let hasStarted = false;
let activeMode: AudioEngineMode = 'none';
let customAudioElement: HTMLAudioElement | null = null;
let customAudioAvailable = false;
let probePromise: Promise<void> | null = null;

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
let schedulerId: number | null = null;
let nextNoteTime = 0;
let currentStep = 0;

// 132 BPM -> eighth note duration ~0.22727s (energetic, cheerful, girly pop feel)
const EIGHTH_NOTE_SEC = 60 / 132 / 2;
const TOTAL_STEPS = 64; // 8 bars of 8 eighth-notes

// Original G-Major pop chord progression (8 bars)
const CHORD_BARS: Array<{ bass: number; triad: number[] }> = [
  { bass: 98.0, triad: [196.0, 246.94, 293.66] }, // G
  { bass: 92.5, triad: [185.0, 220.0, 293.66] }, // D/F#
  { bass: 82.41, triad: [164.81, 196.0, 246.94, 293.66] }, // Em7
  { bass: 130.81, triad: [261.63, 329.63, 392.0, 587.33] }, // Cadd9
  { bass: 98.0, triad: [196.0, 246.94, 293.66] }, // G
  { bass: 123.47, triad: [246.94, 293.66, 369.99] }, // Bm7
  { bass: 130.81, triad: [261.63, 329.63, 392.0] }, // C
  { bass: 146.83, triad: [293.66, 369.99, 440.0] }, // D
];

// Original playful, romantic bell/glockenspiel melody (64 eighth-note steps, null = rest)
const MELODY_STEPS: Array<number | null> = [
  // Bar 1 (G)
  783.99, null, 659.25, 587.33, null, 493.88, 587.33, null,
  // Bar 2 (D/F#)
  739.99, null, 587.33, 440.0, null, 587.33, 659.25, null,
  // Bar 3 (Em7)
  659.25, null, 587.33, 493.88, null, 587.33, 659.25, 783.99,
  // Bar 4 (Cadd9)
  587.33, null, 523.25, 493.88, 523.25, null, 587.33, null,
  // Bar 5 (G)
  783.99, null, 987.77, 783.99, null, 659.25, 587.33, null,
  // Bar 6 (Bm7)
  739.99, null, 587.33, 493.88, null, 587.33, 739.99, null,
  // Bar 7 (C)
  659.25, null, 523.25, 659.25, 783.99, null, 659.25, null,
  // Bar 8 (D)
  587.33, 659.25, 739.99, null, 880.0, null, 739.99, null,
];

function getAudioContextClass(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const win = window as PublikaWindow;
  return window.AudioContext || win.webkitAudioContext || null;
}

function createNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const bufferSize = Math.floor(ctx.sampleRate * 0.08);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function playBassNote(ctx: AudioContext, dest: AudioNode, freq: number, time: number, dur: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, time);

  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(0.24, time + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + dur + 0.02);
}

function playChordPluck(ctx: AudioContext, dest: AudioNode, notes: number[], time: number, dur: number) {
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1950, time);

  const groupGain = ctx.createGain();
  groupGain.gain.setValueAtTime(0.0001, time);
  groupGain.gain.linearRampToValueAtTime(0.11, time + 0.02);
  groupGain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

  filter.connect(groupGain);
  groupGain.connect(dest);

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, time);
    osc.connect(filter);
    osc.start(time + idx * 0.012);
    osc.stop(time + dur + 0.03);
  });
}

function playBellNote(ctx: AudioContext, dest: AudioNode, freq: number, time: number) {
  const fundamental = ctx.createOscillator();
  const shimmer = ctx.createOscillator();
  const gain = ctx.createGain();
  const shimmerGain = ctx.createGain();

  fundamental.type = 'sine';
  fundamental.frequency.setValueAtTime(freq, time);

  shimmer.type = 'sine';
  shimmer.frequency.setValueAtTime(freq * 2, time);
  shimmerGain.gain.setValueAtTime(0.14, time);

  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(0.18, time + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.36);

  fundamental.connect(gain);
  shimmer.connect(shimmerGain);
  shimmerGain.connect(gain);
  gain.connect(dest);

  fundamental.start(time);
  shimmer.start(time);
  fundamental.stop(time + 0.38);
  shimmer.stop(time + 0.38);
}

function playSoftKick(ctx: AudioContext, dest: AudioNode, time: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(118, time);
  osc.frequency.exponentialRampToValueAtTime(46, time + 0.09);

  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(0.22, time + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.13);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + 0.15);
}

function playShaker(ctx: AudioContext, dest: AudioNode, buffer: AudioBuffer, time: number, accent: boolean) {
  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.setValueAtTime(5200, time);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(accent ? 0.055 : 0.028, time + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  source.start(time);
  source.stop(time + 0.055);
}

function scheduleStep(step: number, time: number) {
  if (!audioCtx || !masterGain || !noiseBuffer) return;

  const barIndex = Math.floor(step / 8);
  const stepInBar = step % 8;
  const chord = CHORD_BARS[barIndex];

  // Driving, cheerful pop bass on every eighth note (root + subtle octave bounce)
  const bassFreq = stepInBar % 2 === 1 ? chord.bass * 2 : chord.bass;
  playBassNote(audioCtx, masterGain, bassFreq, time, stepInBar % 2 === 0 ? 0.19 : 0.14);

  // Syncopated upbeat pop chord strums (beats 1, 2&, 4)
  if (stepInBar === 0 || stepInBar === 3 || stepInBar === 6) {
    playChordPluck(audioCtx, masterGain, chord.triad, time, 0.34);
  }

  // Cheerful light kick on beats 1 and 3
  if (stepInBar === 0 || stepInBar === 4) {
    playSoftKick(audioCtx, masterGain, time);
  }

  // Crisp light shaker pulse on off-beats & backbeat
  if (stepInBar % 2 === 1 || stepInBar === 2 || stepInBar === 6) {
    playShaker(audioCtx, masterGain, noiseBuffer, time, stepInBar === 2 || stepInBar === 6);
  }

  // Romantic, sparkling bell melody
  const melodyFreq = MELODY_STEPS[step];
  if (melodyFreq) {
    playBellNote(audioCtx, masterGain, melodyFreq, time);
  }
}

function startSynthEngine() {
  if (activeMode !== 'none') return;
  const AudioContextCtor = getAudioContextClass();
  if (!AudioContextCtor) return;

  audioCtx = new AudioContextCtor();
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }

  masterGain = audioCtx.createGain();
  masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
  masterGain.gain.linearRampToValueAtTime(SYNTH_MASTER_VOLUME, audioCtx.currentTime + 0.85);
  masterGain.connect(audioCtx.destination);

  noiseBuffer = createNoiseBuffer(audioCtx);
  activeMode = 'synth';
  currentStep = 0;
  nextNoteTime = audioCtx.currentTime + 0.05;

  const scheduler = () => {
    if (!audioCtx || activeMode !== 'synth') return;
    while (nextNoteTime < audioCtx.currentTime + 0.14) {
      scheduleStep(currentStep, nextNoteTime);
      nextNoteTime += EIGHTH_NOTE_SEC;
      currentStep = (currentStep + 1) % TOTAL_STEPS;
    }
  };

  scheduler();
  schedulerId = window.setInterval(scheduler, 25);
}

/**
 * Memeriksa apakah file MP3 custom tersedia di /assets/audio/publika-theme.mp3
 * tanpa memicu error atau URL fiktif. Jika tersedia, elemen audio di-preload sekali.
 */
export function preloadPublikaBackgroundTrack(): Promise<void> {
  if (probePromise) return probePromise;

  probePromise = (async () => {
    if (typeof window === 'undefined' || !CUSTOM_TRACK_URL) return;

    try {
      const response = await fetch(CUSTOM_TRACK_URL, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      // Vite SPA fallback mengembalikan text/html saat file statis belum ada
      if (response.ok && !contentType.includes('text/html')) {
        const audio = new Audio(CUSTOM_TRACK_URL);
        audio.loop = true;
        audio.preload = 'auto';
        audio.volume = MP3_COMFORT_VOLUME;
        customAudioElement = audio;
        customAudioAvailable = true;
      }
    } catch {
      customAudioAvailable = false;
    }
  })();

  return probePromise;
}

/**
 * Memulai backsound PUBLIKA tepat satu kali saat pengunjung menekan tombol "Enter Publika".
 * Menggunakan file MP3 lokal jika sudah ditambahkan, atau instrumental pop ceria original bawaan.
 */
export function startPublikaBackgroundMusic(): void {
  if (hasStarted) return;
  hasStarted = true;

  if (customAudioAvailable && customAudioElement) {
    activeMode = 'mp3';
    customAudioElement.loop = true;
    customAudioElement.volume = MP3_COMFORT_VOLUME;

    const playPromise = customAudioElement.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        activeMode = 'none';
        startSynthEngine();
      });
    }
    return;
  }

  startSynthEngine();
}

export function stopPublikaBackgroundMusic(): void {
  if (schedulerId !== null) {
    window.clearInterval(schedulerId);
    schedulerId = null;
  }
  if (customAudioElement) {
    customAudioElement.pause();
    customAudioElement.currentTime = 0;
  }
  if (audioCtx) {
    void audioCtx.close();
    audioCtx = null;
  }
  activeMode = 'none';
  hasStarted = false;
}
