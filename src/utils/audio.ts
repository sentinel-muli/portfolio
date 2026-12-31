// Simple Web Audio API Synthesizer for tactile cyberpunk interface sounds
let audioCtx: AudioContext | null = null;
let isAudioMuted = true; // Default to muted for polite browsing, can be unmuted by user

export function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function setAudioMuted(muted: boolean) {
  isAudioMuted = muted;
}

export function getAudioMuted(): boolean {
  return isAudioMuted;
}

export function playBeep(
  freq = 800,
  duration = 0.05,
  type: OscillatorType = 'sine',
  volume = 0.04
) {
  if (isAudioMuted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Audio contexts may be blocked by browser policy until gesture
  }
}

export function playKeyClick() {
  playBeep(1200 + Math.random() * 400, 0.02, 'triangle', 0.02);
}

export function playTerminalBeep() {
  playBeep(980, 0.08, 'sawtooth', 0.03);
}

export function playSuccessChord() {
  if (isAudioMuted) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    setTimeout(() => {
      playBeep(freq, 0.25, 'sine', 0.05);
    }, i * 70);
  });
}

export function playGlitchSound() {
  if (isAudioMuted) return;
  for (let i = 0; i < 3; i++) {
    setTimeout(() => {
      playBeep(200 + Math.random() * 800, 0.03, 'square', 0.03);
    }, i * 30);
  }
}
