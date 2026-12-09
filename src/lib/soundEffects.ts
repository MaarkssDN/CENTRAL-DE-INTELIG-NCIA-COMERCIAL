type SoundName = 'click' | 'success' | 'error' | 'notification' | 'navigate' | 'focus' | 'toggle' | 'hover' | 'confirm' | 'typing' | (string & {});

const SOUND_ENABLED_KEY = 'birthhub360_sound_enabled';

let soundEnabled = (() => {
  if (typeof window === 'undefined') return true;
  try {
    return window.localStorage.getItem(SOUND_ENABLED_KEY) !== 'false';
  } catch {
    return true;
  }
})();

function playTone(freq: number, duration = 0.08, type: OscillatorType = 'sine', volume = 0.05) {
  if (typeof window === 'undefined' || !soundEnabled) return;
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
  isEnabled: () => soundEnabled,
  setEnabled: (enabled: boolean) => {
    soundEnabled = enabled;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(SOUND_ENABLED_KEY, String(enabled));
      } catch {
        // Ignore storage errors
      }
    }
  },
  play: (name: SoundName) => {
    switch (name) {
      case 'success':
        SoundFX.playSuccess();
        break;
      case 'error':
        SoundFX.playError();
        break;
      case 'notification':
        SoundFX.playNotification();
        break;
      case 'navigate':
        playTone(620, 0.06, 'sine', 0.025);
        break;
      case 'focus':
      case 'hover':
        playTone(440, 0.035, 'sine', 0.015);
        break;
      case 'toggle':
      case 'click':
      default:
        SoundFX.playClick();
        break;
    }
  },
  playClick: () => playTone(520, 0.05, 'sine', 0.03),
  playSuccess: () => {
    playTone(587.33, 0.09, 'sine', 0.04);
    setTimeout(() => playTone(880, 0.14, 'sine', 0.04), 80);
  },
  playError: () => playTone(220, 0.14, 'triangle', 0.04),
  playNotification: () => playTone(660, 0.1, 'sine', 0.03),
};
