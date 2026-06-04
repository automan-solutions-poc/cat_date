/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Safe Web Audio API synthesizer for adorable cat meows and purrs!
let audioCtx: AudioContext | null = null;

export function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  // Resume context if suspended (browser security blocks audio until user interaction)
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playMeow(type: 'happy' | 'cute' | 'excited' | 'short' | 'double' = 'happy', muted = false) {
  if (muted) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    if (type === 'short' || type === 'cute') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      // Cat vocal profile is high nasal bandpass
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 800;
      filter.Q.value = 1.0;

      osc.type = 'triangle';
      
      // High pitch sweet bend
      osc.frequency.setValueAtTime(550, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.25);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.26);
    } else if (type === 'excited') {
      // Double chirp chirp!
      [0, 0.12].forEach((delay) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';

        osc.frequency.setValueAtTime(650, now + delay);
        osc.frequency.exponentialRampToValueAtTime(950, now + delay + 0.04);
        osc.frequency.exponentialRampToValueAtTime(800, now + delay + 0.1);

        gain.gain.setValueAtTime(0.001, now + delay);
        gain.gain.linearRampToValueAtTime(0.12, now + delay + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.1);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + delay);
        osc.stop(now + delay + 0.11);
      });
    } else if (type === 'double') {
      // Classic multi-tone vocal meow
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'triangle';
      osc2.type = 'sine';

      // Warm pitch bend
      osc1.frequency.setValueAtTime(450, now);
      osc1.frequency.exponentialRampToValueAtTime(750, now + 0.12);
      osc1.frequency.exponentialRampToValueAtTime(600, now + 0.35);

      osc2.frequency.setValueAtTime(900, now);
      osc2.frequency.exponentialRampToValueAtTime(1500, now + 0.12);
      osc2.frequency.exponentialRampToValueAtTime(1200, now + 0.35);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.36);
      osc2.stop(now + 0.36);
    } else {
      // "happy" meow - smooth curve
      const osc = ctx.createOscillator();
      const oscSub = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'triangle';
      oscSub.type = 'sine';

      filter.type = 'peaking';
      filter.frequency.value = 1000;
      filter.Q.value = 1.5;
      filter.gain.value = 5;

      // Classic meow frequency glide (me...ow)
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(820, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(580, now + 0.4);

      oscSub.frequency.setValueAtTime(408, now);
      oscSub.frequency.exponentialRampToValueAtTime(828, now + 0.12);
      oscSub.frequency.exponentialRampToValueAtTime(588, now + 0.4);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

      osc.connect(filter);
      oscSub.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      oscSub.start(now);
      osc.stop(now + 0.41);
      oscSub.stop(now + 0.41);
    }
  } catch (error) {
    console.warn('Audio meow playback failed:', error);
  }
}

export function playPurr(muted = false) {
  if (muted) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    // Purr is extremely low and vibrato rumbles
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(55, now);
    
    // Low pass filter to make it fuzzy and warm
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 120;

    // Vibrato/tremolo for rhythmic purring
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 12; // 12Hz rumble
    lfoGain.gain.value = 25; // pitch modulation speed

    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    // Fade in and out
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    lfo.start(now);
    osc.start(now);
    
    lfo.stop(now + 0.6);
    osc.stop(now + 0.6);
  } catch (error) {
    console.warn('Audio purr playback failed:', error);
  }
}

export function playClick(muted = false) {
  if (muted) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1000, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.06);
  } catch (err) {}
}
