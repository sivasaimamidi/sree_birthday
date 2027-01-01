// Web Audio API Sound Synthesizer for high-quality, zero-latency audio

class SoundController {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private bgMusicInterval: number | null = null;
  private isBgPlaying: boolean = false;

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted && this.isBgPlaying) {
      this.stopBackgroundMusic();
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  // Play a soft bubble pop sound
  public playPopSound(freq: number = 440) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);
    } catch (e) {
      console.warn('Audio play error:', e);
    }
  }

  // Play high pitched sparkle/chime sound
  public playSparkleSound() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const notes = [1046.5, 1318.5, 1567.98, 2093.0]; // C6, E6, G6, C7
      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.04);

        gain.gain.setValueAtTime(0, this.ctx.currentTime + idx * 0.04);
        gain.gain.linearRampToValueAtTime(0.15, this.ctx.currentTime + idx * 0.04 + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.04 + 0.3);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(this.ctx.currentTime + idx * 0.04);
        osc.stop(this.ctx.currentTime + idx * 0.04 + 0.35);
      });
    } catch (e) {
      console.warn('Sparkle audio error:', e);
    }
  }

  // Play firework explosion whistle and pop
  public playFireworkSound() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      // Whistle up
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.25);

      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.25);

      // Boom explosion sound
      setTimeout(() => {
        if (!this.ctx || this.isMuted) return;
        const boomNow = this.ctx.currentTime;
        const bufferSize = this.ctx.sampleRate * 0.4;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, boomNow);
        filter.frequency.exponentialRampToValueAtTime(40, boomNow + 0.4);

        const boomGain = this.ctx.createGain();
        boomGain.gain.setValueAtTime(0.4, boomNow);
        boomGain.gain.exponentialRampToValueAtTime(0.001, boomNow + 0.4);

        noise.connect(filter);
        filter.connect(boomGain);
        boomGain.connect(this.ctx.destination);

        noise.start(boomNow);
        noise.stop(boomNow + 0.4);

        this.playSparkleSound();
      }, 250);
    } catch (e) {
      console.warn('Firework audio error:', e);
    }
  }

  // Play grand celebration sound
  public playCelebrationSound() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      // Majestic chord sweep: F major -> G major -> C major (F4, A4, C5 -> G4, B4, D5 -> C5, E5, G5)
      const chordNotes = [349.23, 440.0, 523.25, 392.0, 493.88, 587.33, 523.25, 659.25, 783.99];

      chordNotes.forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const delay = Math.floor(i / 3) * 0.15;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + delay);

        gain.gain.setValueAtTime(0, now + delay);
        gain.gain.linearRampToValueAtTime(0.12, now + delay + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.8);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + delay);
        osc.stop(now + delay + 0.85);
      });

      this.playSparkleSound();
    } catch (e) {
      console.warn('Celebration audio error:', e);
    }
  }

  // Play gift open magical burst sound
  public playGiftOpenSound() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      // Fast ascending magical glissando
      const scale = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5, 1174.66, 1318.5, 1567.98, 1760.0, 2093.0];

      scale.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const t = now + idx * 0.03;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);

        gain.gain.setValueAtTime(0.1, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t);
        osc.stop(t + 0.25);
      });

      setTimeout(() => this.playFireworkSound(), 300);
    } catch (e) {
      console.warn('Gift open audio error:', e);
    }
  }

  // Synthesize soft ambient background music loop
  public startBackgroundMusic() {
    if (this.isBgPlaying) return;
    this.initCtx();
    if (!this.ctx) return;

    this.isBgPlaying = true;
    let step = 0;

    // Sweet pentatonic birthday melody sequence (C major scale notes in Hz)
    const melody = [
      523.25, 523.25, 587.33, 523.25, 698.46, 659.25, // Happy birthday to you
      523.25, 523.25, 587.33, 523.25, 783.99, 698.46, // Happy birthday to you
      523.25, 523.25, 1046.5, 880.0, 698.46, 659.25, 587.33, // Happy birthday dear Sree
      987.77, 987.77, 880.0, 698.46, 783.99, 698.46 // Happy birthday to you
    ];

    const playNextNote = () => {
      if (!this.isBgPlaying || this.isMuted || !this.ctx) return;

      const freq = melody[step % melody.length];
      const now = this.ctx.currentTime;

      // Soft synth bell sound
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.65);

      step++;
    };

    // Play a note every 400ms
    this.bgMusicInterval = window.setInterval(playNextNote, 420);
  }

  public stopBackgroundMusic() {
    this.isBgPlaying = false;
    if (this.bgMusicInterval !== null) {
      clearInterval(this.bgMusicInterval);
      this.bgMusicInterval = null;
    }
  }

  public toggleMusic(): boolean {
    if (this.isMuted) {
      this.setMuted(false);
      this.startBackgroundMusic();
      return true;
    } else {
      this.setMuted(true);
      return false;
    }
  }
}

export const sound = new SoundController();
