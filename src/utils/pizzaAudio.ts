let audioCtx: AudioContext | null = null;
let introAudio: HTMLAudioElement | null = null;
let popAudio: HTMLAudioElement | null = null;
let introPlayed = false;
let introAttempting = false;
let gestureCleanup: (() => void) | null = null;

function getIntroAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') {
    return null;
  }
  if (!introAudio) {
    introAudio = new Audio('/assets/pizza-intro.wav');
    introAudio.preload = 'auto';
    introAudio.volume = 1.0;
    introAudio.setAttribute('playsinline', '');
  }
  return introAudio;
}

function getPopAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') {
    return null;
  }
  if (!popAudio) {
    popAudio = new Audio('/assets/cart-pop.wav');
    popAudio.preload = 'auto';
    popAudio.volume = 0.9;
    popAudio.setAttribute('playsinline', '');
  }
  return popAudio;
}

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
 * Synchronously resumes Web Audio & primes HTMLAudio assets inside a trusted gesture.
 */
export function unlockAudioSync(): AudioContext | null {
  const pop = getPopAudio();
  if (pop && pop.readyState === 0) {
    try {
      pop.load();
    } catch {
      // Ignore preload errors
    }
  }

  const ctx = getAudioContext();
  if (!ctx) return null;

  if (ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }

  try {
    const buffer = ctx.createBuffer(1, 1, 22050);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(0);
  } catch {
    // Ignore if buffer playback fails before unlock
  }

  return ctx;
}

/**
 * Plays the warm acoustic guitar/ukulele welcome strum (/assets/pizza-intro.wav).
 * Uses HTMLAudioElement (Media channel) so it plays reliably even with iOS silent switch on.
 */
export async function playSplashEntranceSound(
  fromGesture = false,
): Promise<boolean> {
  if (introPlayed) return true;
  if (introAttempting) return false;

  if (fromGesture) {
    unlockAudioSync();
  }

  const audio = getIntroAudio();
  if (!audio) return false;

  introAttempting = true;
  try {
    if (audio.currentTime > 0 && audio.paused) {
      audio.currentTime = 0;
    }
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      await playPromise;
    }
    introPlayed = true;
    gestureCleanup?.();
    gestureCleanup = null;
    return true;
  } catch {
    return false;
  } finally {
    introAttempting = false;
  }
}

/**
 * Keeps trusted gesture listeners active until the welcome audio actually plays.
 * Ensures QR visitors always hear the intro on their first tap anywhere, even after splash closes.
 */
export function registerFirstGestureAudioUnlock(): () => void {
  if (typeof window === 'undefined') return () => {};

  // Warm up audio files immediately on load
  getIntroAudio();
  getPopAudio();

  const events = ['touchend', 'click', 'keydown'] as const;

  const cleanup = () => {
    events.forEach((evt) =>
      window.removeEventListener(evt, handleGesture, true),
    );
    if (gestureCleanup === cleanup) {
      gestureCleanup = null;
    }
  };

  gestureCleanup = cleanup;

  function handleGesture() {
    unlockAudioSync();
    if (introPlayed) {
      cleanup();
      return;
    }
    void playSplashEntranceSound(true);
  }

  events.forEach((evt) =>
    window.addEventListener(evt, handleGesture, {capture: true, passive: true}),
  );

  return cleanup;
}

export function playAddToCartSound(): void {
  unlockAudioSync();

  const pop = getPopAudio();
  if (!pop) return;

  try {
    pop.currentTime = 0;
    const playPromise = pop.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      void playPromise.catch(() => {});
    }
  } catch {
    // Ignore blocked playback
  }
}

export async function playSoftTapSound(): Promise<void> {
  const ctx = unlockAudioSync();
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
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.exponentialRampToValueAtTime(190, now + 0.03);

  gain.gain.setValueAtTime(0.03, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.04);
}
