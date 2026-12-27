// Gentle Web Audio API music-box lullaby fallback.
// Plays automatically when the user presses Play if public/music/song.mp3
// hasn't been added yet — so the music player always feels magical!

const NOTE_FREQS: Record<string, number> = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

// Soft, dreamy music-box "Happy Birthday" inspired waltz in F/C major
const MELODY: Array<{ note: string; beat: number; dur: number }> = [
  { note: 'C4', beat: 0, dur: 0.7 },
  { note: 'C4', beat: 0.75, dur: 0.25 },
  { note: 'D4', beat: 1, dur: 1 },
  { note: 'C4', beat: 2, dur: 1 },
  { note: 'F4', beat: 3, dur: 1 },
  { note: 'E4', beat: 4, dur: 2 },

  { note: 'C4', beat: 6.5, dur: 0.7 },
  { note: 'C4', beat: 7.25, dur: 0.25 },
  { note: 'D4', beat: 7.5, dur: 1 },
  { note: 'C4', beat: 8.5, dur: 1 },
  { note: 'G4', beat: 9.5, dur: 1 },
  { note: 'F4', beat: 10.5, dur: 2 },

  { note: 'C4', beat: 13, dur: 0.7 },
  { note: 'C4', beat: 13.75, dur: 0.25 },
  { note: 'C5', beat: 14, dur: 1 },
  { note: 'A4', beat: 15, dur: 1 },
  { note: 'F4', beat: 16, dur: 1 },
  { note: 'E4', beat: 17, dur: 1 },
  { note: 'D4', beat: 18, dur: 1.8 },

  { note: 'Bb4', beat: 20.5, dur: 0.7 },
  { note: 'Bb4', beat: 21.25, dur: 0.25 },
  { note: 'A4', beat: 21.5, dur: 1 },
  { note: 'F4', beat: 22.5, dur: 1 },
  { note: 'G4', beat: 23.5, dur: 1 },
  { note: 'F4', beat: 24.5, dur: 2.5 },
];

const LOOP_SECONDS = 17.5;
const SEC_PER_BEAT = 0.58;

export class MusicBoxPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timer: number | null = null;
  private playing = false;
  private muted = false;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.16;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  private schedulePhrase() {
    if (!this.ctx || !this.masterGain || !this.playing) return;
    const now = this.ctx.currentTime + 0.08;

    for (const item of MELODY) {
      const freq = NOTE_FREQS[item.note];
      if (!freq) continue;
      const start = now + item.beat * SEC_PER_BEAT;
      const duration = Math.max(0.5, item.dur * SEC_PER_BEAT * 1.45);

      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, start);

      const overtoneGain = this.ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.18, start);

      noteGain.gain.setValueAtTime(0.0001, start);
      noteGain.gain.linearRampToValueAtTime(0.65, start + 0.015);
      noteGain.gain.exponentialRampToValueAtTime(0.0008, start + duration);

      osc.connect(noteGain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(start);
      overtone.start(start);
      osc.stop(start + duration + 0.05);
      overtone.stop(start + duration + 0.05);
    }
  }

  start() {
    this.ensureContext();
    if (this.playing) return;
    this.playing = true;
    this.schedulePhrase();
    this.timer = window.setInterval(() => {
      if (this.playing) this.schedulePhrase();
    }, LOOP_SECONDS * 1000);
  }

  stop() {
    this.playing = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.16, this.ctx.currentTime, 0.06);
    }
  }

  dispose() {
    this.stop();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
