let audioCtx: AudioContext | null = null;
let splashPlayed = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as {webkitAudioContext?: typeof AudioContext})
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  return audioCtx;
}

/**
 * Physical-modeling Karplus-Strong plucked acoustic string (sounds like a real nylon guitar / ukulele, not a synth beep).
 */
function createPluckedStringBuffer(
  ctx: AudioContext,
  freq: number,
  durationSeconds: number,
  brightness = 0.48,
): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const totalSamples = Math.floor(sampleRate * durationSeconds);
  const period = Math.max(2, Math.round(sampleRate / freq));
  const buffer = ctx.createBuffer(1, totalSamples, sampleRate);
  const data = buffer.getChannelData(0);

  // Initial warm pluck excitation (smoothed noise for nylon warmth)
  let prevNoise = 0;
  for (let i = 0; i < period; i++) {
    const raw = Math.random() * 2 - 1;
    prevNoise = prevNoise * 0.55 + raw * 0.45;
    data[i] = prevNoise;
  }

  // String damping loop
  const decay = 0.9965;
  for (let i = period; i < totalSamples; i++) {
    const current = data[i - period];
    const previous = data[i - period + 1] ?? current;
    data[i] = decay * (brightness * current + (1 - brightness) * previous);
  }

  // Smooth tail fade out
  const fadeSamples = Math.min(2000, Math.floor(totalSamples * 0.2));
  for (let i = 0; i < fadeSamples; i++) {
    const idx = totalSamples - 1 - i;
    data[idx] *= i / fadeSamples;
  }

  return buffer;
}

function playGuitarStrum(
  ctx: AudioContext,
  notes: number[],
  startTime: number,
  duration: number,
  volume: number,
) {
  notes.forEach((freq, idx) => {
    const src = ctx.createBufferSource();
    src.buffer = createPluckedStringBuffer(ctx, freq, duration, 0.46);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2800;

    const gain = ctx.createGain();
    gain.gain.value = volume;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    // Natural staggered human guitar strum (22ms per string)
    src.start(startTime + idx * 0.022);
  });
}

function playSoftWelcomeBell(
  ctx: AudioContext,
  startTime: number,
  freq: number,
  gainLevel: number,
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(gainLevel, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.15);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + 1.2);
}

/**
 * Plays a short, cheerful, natural acoustic guitar/ukulele welcome strum + crisp bell chime.
 */
export async function playSplashEntranceSound(): Promise<boolean> {
  if (splashPlayed) return true;

  const ctx = getAudioContext();
  if (!ctx) return false;

  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      return false;
    }
  }

  if (ctx.state !== 'running') {
    return false;
  }

  splashPlayed = true;
  const now = ctx.currentTime + 0.05;

  // Cheerful upbeat acoustic strum progression: G -> C -> D -> G
  playGuitarStrum(ctx, [196.0, 246.94, 293.66, 392.0, 493.88], now, 1.1, 0.14);
  playGuitarStrum(ctx, [261.63, 329.63, 392.0, 523.25], now + 0.55, 1.0, 0.13);
  playGuitarStrum(ctx, [293.66, 369.99, 440.0, 587.33], now + 1.05, 1.0, 0.13);
  playGuitarStrum(ctx, [196.0, 246.94, 293.66, 392.0, 783.99], now + 1.55, 1.9, 0.15);

  // Subtle inviting counter bell ding at the end
  playSoftWelcomeBell(ctx, now + 1.95, 1567.98, 0.045);

  return true;
}

/**
 * Silently unlocks Web Audio on the very first user interaction if browser autoplay blocked initial playback.
 */
export function registerFirstGestureAudioUnlock(): () => void {
  const unlock = () => {
    void playSplashEntranceSound();
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('touchstart', unlock);
    window.removeEventListener('keydown', unlock);
  };

  window.addEventListener('pointerdown', unlock, {passive: true});
  window.addEventListener('touchstart', unlock, {passive: true});
  window.addEventListener('keydown', unlock, {passive: true});

  return () => {
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('touchstart', unlock);
    window.removeEventListener('keydown', unlock);
  };
}

/**
 * Clean, modern native-app bubble pop when adding a pizza to the cart.
 */
export async function playAddToCartSound(): Promise<void> {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      return;
    }
  }
  if (ctx.state !== 'running') return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(860, now + 0.065);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.09, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

/**
 * Ultra-subtle soft tactile tick for tab switches.
 */
export async function playSoftTapSound(): Promise<void> {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      return;
    }
  }
  if (ctx.state !== 'running') return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(280, now);
  osc.frequency.exponentialRampToValueAtTime(180, now + 0.03);

  gain.gain.setValueAtTime(0.02, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.04);
}
