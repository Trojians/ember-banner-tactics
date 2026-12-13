// Synthesised WebAudio: every sound is made here, no files, no network.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicTimer = null;
    this.step = 0;
  }
  ensure() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.5;
    this.master.connect(this.ctx.destination);
    this.startMusic();
  }
  toggleMute() {
    this.muted = !this.muted;
    if (this.master) this.master.gain.value = this.muted ? 0 : 0.5;
    return this.muted;
  }
  tone(freq, dur, type = 'sine', vol = 0.16, slideTo = null, delay = 0) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain); gain.connect(this.master);
    osc.start(t0); osc.stop(t0 + dur + 0.02);
  }
  noise(dur, vol = 0.12, freq = 900, delay = 0) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + delay;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource(); src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = freq;
    const gain = this.ctx.createGain(); gain.gain.value = vol;
    src.connect(filter); filter.connect(gain); gain.connect(this.master);
    src.start(t0);
  }
  startMusic() {
    if (this.musicTimer) return;
    // A slow plucked minor arpeggio under the battle; very quiet.
    const notes = [220, 261.63, 329.63, 392, 329.63, 261.63, 196, 246.94];
    this.musicTimer = setInterval(() => {
      if (!this.ctx || this.muted) return;
      const n = notes[this.step % notes.length];
      this.tone(n, 0.9, 'triangle', 0.035);
      if (this.step % 4 === 0) this.tone(n / 2, 1.8, 'sine', 0.045);
      this.step += 1;
    }, 620);
  }
  click() { this.tone(660, 0.06, 'triangle', 0.08); }
  select() { this.tone(523, 0.09, 'triangle', 0.1); this.tone(784, 0.1, 'triangle', 0.08, null, 0.05); }
  move() { this.noise(0.12, 0.05, 500); this.tone(180, 0.1, 'sine', 0.05, 140); }
  sword() { this.noise(0.16, 0.16, 2400); this.tone(880, 0.14, 'sawtooth', 0.05, 220); }
  bow() { this.noise(0.1, 0.1, 1600); this.tone(1200, 0.12, 'sine', 0.06, 500); }
  magic() { this.tone(392, 0.35, 'sawtooth', 0.06, 1175); this.noise(0.3, 0.08, 900); }
  heal() { [523, 659, 784].forEach((f, i) => this.tone(f, 0.35, 'sine', 0.09, null, i * 0.09)); }
  hurt() { this.tone(160, 0.18, 'square', 0.09, 90); this.noise(0.12, 0.1, 700); }
  miss() { this.noise(0.14, 0.07, 3000); }
  death() { this.tone(330, 0.5, 'triangle', 0.12, 82); this.noise(0.35, 0.1, 400); }
  level() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.3, 'triangle', 0.11, null, i * 0.08)); }
  horn() { this.tone(196, 0.45, 'sawtooth', 0.07); this.tone(294, 0.5, 'sawtooth', 0.06, null, 0.12); }
  win() { [392, 523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.55, 'triangle', 0.12, null, i * 0.13)); }
  lose() { [392, 330, 262, 196].forEach((f, i) => this.tone(f, 0.6, 'triangle', 0.11, null, i * 0.18)); }
}
