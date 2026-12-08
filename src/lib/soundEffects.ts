function playTone(freq: number, duration = 0.08, type: OscillatorType = 'sine', volume = 0.05) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore audio context autoplay restrictions
  }
}

export const SoundFX = {
  playClick: () => playTone(520, 0.05, 'sine', 0.03),
  playSuccess: () => {
    playTone(587.33, 0.09, 'sine', 0.04);
    setTimeout(() => playTone(880, 0.14, 'sine', 0.04), 80);
  },
  playError: () => playTone(220, 0.14, 'triangle', 0.04),
  playNotification: () => playTone(660, 0.1, 'sine', 0.03),
};
