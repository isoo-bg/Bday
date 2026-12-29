/* ==========================================================================
   Birthday.exe — Lightweight Web Audio Retro Sound Engine
   No external audio files needed — works 100% offline & on GitHub Pages.
   ========================================================================== */

class RetroAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.volume = 0.25;
    this.tarabTimer = null;
    this.tarabStep = 0;
  }

  ensureCtx() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  tone(freq, dur = 0.1, type = "square", gainScale = 1, when = 0) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, this.volume * gainScale), now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  click() {
    this.tone(720, 0.04, "square", 0.25);
  }

  error() {
    this.tone(240, 0.13, "sawtooth", 0.45, 0);
    this.tone(180, 0.22, "sawtooth", 0.45, 0.11);
  }

  dodge() {
    this.tone(540, 0.05, "triangle", 0.35, 0);
    this.tone(860, 0.06, "triangle", 0.3, 0.045);
  }

  startup() {
    const chord = [293.66, 369.99, 440, 587.33]; // Warm D major chime
    chord.forEach((f, i) => this.tone(f, 0.38, "triangle", 0.3, i * 0.09));
  }

  bsod() {
    this.tone(150, 0.35, "sawtooth", 0.5, 0);
    this.tone(110, 0.55, "sawtooth", 0.5, 0.22);
  }

  stamp() {
    this.tone(523.25, 0.08, "triangle", 0.45, 0);
    this.tone(659.25, 0.12, "triangle", 0.45, 0.07);
    this.tone(783.99, 0.18, "triangle", 0.45, 0.14);
  }

  celebration() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.11, 0.22, 0.33, 0.48, 0.6];
    notes.forEach((f, i) => this.tone(f, 0.28, "triangle", 0.42, times[i]));
  }

  // Gentle Hijaz-scale Tarab-inspired retro loop for Tarab_Player.exe
  startTarab(bpm = 112) {
    this.stopTarab();
    if (!this.enabled) return;
    // D Hijaz scale: D, Eb, F#, G, A, Bb, C, D
    const melody = [
      293.66, 311.13, 369.99, 392.0, 440.0, 392.0, 369.99, 311.13,
      293.66, 0,      369.99, 392.0, 440.0, 466.16, 440.0, 392.0
    ];
    const stepMs = Math.max(180, Math.round((60 / bpm) * 500));
    this.tarabStep = 0;

    const tick = () => {
      if (!this.enabled) {
        this.stopTarab();
        return;
      }
      const note = melody[this.tarabStep % melody.length];
      if (note > 0) {
        this.tone(note, stepMs / 1000 * 0.9, "triangle", 0.24);
        if (this.tarabStep % 4 === 0) {
          this.tone(146.83, stepMs / 1000 * 1.4, "sine", 0.22); // soft oud-like drone bass
        }
      }
      this.tarabStep += 1;
    };

    tick();
    this.tarabTimer = setInterval(tick, stepMs);
  }

  stopTarab() {
    if (this.tarabTimer) {
      clearInterval(this.tarabTimer);
      this.tarabTimer = null;
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) this.stopTarab();
    return this.enabled;
  }
}

window.retroAudio = new RetroAudio();
