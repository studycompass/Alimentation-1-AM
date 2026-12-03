let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(
  freq: number,
  duration: number,
  startOffset: number,
  type: OscillatorType = 'sine',
  volume = 0.12
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playPopSound(muted: boolean): void {
  if (muted) return;
  try {
    playTone(520, 0.08, 0, 'triangle', 0.1);
    playTone(680, 0.07, 0.04, 'sine', 0.08);
  } catch {
    // Ignore audio errors
  }
}

export function playSuccessChime(muted: boolean): void {
  if (muted) return;
  try {
    playTone(523.25, 0.14, 0, 'triangle', 0.13); // C5
    playTone(659.25, 0.16, 0.09, 'triangle', 0.13); // E5
    playTone(783.99, 0.24, 0.18, 'sine', 0.14); // G5
  } catch {
    // Ignore audio errors
  }
}

export function playTryAgainTone(muted: boolean): void {
  if (muted) return;
  try {
    playTone(280, 0.14, 0, 'sine', 0.1);
    playTone(220, 0.18, 0.11, 'sine', 0.09);
  } catch {
    // Ignore audio errors
  }
}

export function playCelebrationFanfare(muted: boolean): void {
  if (muted) return;
  try {
    playTone(523.25, 0.13, 0, 'triangle', 0.14); // C5
    playTone(659.25, 0.13, 0.1, 'triangle', 0.14); // E5
    playTone(783.99, 0.14, 0.2, 'triangle', 0.14); // G5
    playTone(1046.5, 0.34, 0.3, 'sine', 0.15); // C6
  } catch {
    // Ignore audio errors
  }
}
