let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone(freq: number, durationSec: number, delaySec = 0, type: OscillatorType = 'sine', volume = 0.16) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}

export function playCountdownTick(enabled: boolean) {
  if (!enabled) return;
  playTone(660, 0.09, 0, 'triangle', 0.14);
}

export function playSwapWhistle(enabled: boolean) {
  if (!enabled) return;
  playTone(880, 0.12, 0, 'sine', 0.2);
  playTone(1175, 0.22, 0.13, 'sine', 0.22);
}

export function playFinishChime(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.14, 0, 'sine', 0.18);
  playTone(659.25, 0.14, 0.13, 'sine', 0.18);
  playTone(783.99, 0.18, 0.26, 'sine', 0.2);
  playTone(1046.5, 0.35, 0.42, 'sine', 0.22);
}
