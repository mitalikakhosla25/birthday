// Lush, sweet Web Audio API cottagecore music-box & soft celesta lullaby.
// Stops INSTANTLY on pause by tracking & cancelling every active oscillator node!

const NOTE_FREQS: Record<string, number> = {
  C3: 130.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

interface NoteEvent {
  note: string;
  beat: number;
  dur: number;
  vel?: number;
}

const MELODY: NoteEvent[] = [
  { note: 'C5', beat: 0.0, dur: 0.72, vel: 0.72 },
  { note: 'C5', beat: 0.75, dur: 0.25, vel: 0.62 },
  { note: 'D5', beat: 1.0, dur: 1.0, vel: 0.85 },
  { note: 'C5', beat: 2.0, dur: 1.0, vel: 0.78 },
  { note: 'F5', beat: 3.0, dur: 1.0, vel: 0.9 },
  { note: 'E5', beat: 4.0, dur: 2.0, vel: 0.82 },

  { note: 'C5', beat: 6.5, dur: 0.72, vel: 0.72 },
  { note: 'C5', beat: 7.25, dur: 0.25, vel: 0.62 },
  { note: 'D5', beat: 7.5, dur: 1.0, vel: 0.85 },
  { note: 'C5', beat: 8.5, dur: 1.0, vel: 0.78 },
  { note: 'G5', beat: 9.5, dur: 1.0, vel: 0.92 },
  { note: 'F5', beat: 10.5, dur: 2.0, vel: 0.85 },

  { note: 'C5', beat: 13.0, dur: 0.72, vel: 0.72 },
  { note: 'C5', beat: 13.75, dur: 0.25, vel: 0.65 },
  { note: 'A5', beat: 14.0, dur: 1.0, vel: 0.95 },
  { note: 'F5', beat: 15.0, dur: 1.0, vel: 0.84 },
  { note: 'F5', beat: 16.0, dur: 0.9, vel: 0.72 },
  { note: 'E5', beat: 17.0, dur: 1.0, vel: 0.78 },
  { note: 'D5', beat: 18.0, dur: 1.9, vel: 0.82 },

  { note: 'Bb4', beat: 20.5, dur: 0.72, vel: 0.75 },
  { note: 'Bb4', beat: 21.25, dur: 0.25, vel: 0.68 },
  { note: 'A5', beat: 21.5, dur: 1.0, vel: 0.9 },
  { note: 'F5', beat: 22.5, dur: 1.0, vel: 0.82 },
  { note: 'G5', beat: 23.5, dur: 1.0, vel: 0.88 },
  { note: 'F5', beat: 24.5, dur: 2.8, vel: 0.85 },
];

const CHORDS: NoteEvent[] = [
  { note: 'F3', beat: 1.0, dur: 2.8, vel: 0.26 },
  { note: 'A3', beat: 1.5, dur: 2.2, vel: 0.2 },
  { note: 'C4', beat: 2.0, dur: 1.8, vel: 0.22 },
  { note: 'C3', beat: 4.0, dur: 2.5, vel: 0.24 },
  { note: 'G3', beat: 4.5, dur: 2.0, vel: 0.19 },
  { note: 'Bb3', beat: 5.0, dur: 1.6, vel: 0.16 },
  { note: 'C3', beat: 7.5, dur: 2.4, vel: 0.24 },
  { note: 'G3', beat: 8.0, dur: 2.0, vel: 0.19 },
  { note: 'E4', beat: 8.5, dur: 1.6, vel: 0.16 },
  { note: 'F3', beat: 10.5, dur: 2.5, vel: 0.26 },
  { note: 'A3', beat: 11.0, dur: 2.0, vel: 0.2 },
  { note: 'C4', beat: 11.5, dur: 1.6, vel: 0.22 },
  { note: 'F3', beat: 14.0, dur: 2.6, vel: 0.25 },
  { note: 'C4', beat: 14.5, dur: 2.0, vel: 0.2 },
  { note: 'A4', beat: 15.0, dur: 1.6, vel: 0.18 },
  { note: 'Bb3', beat: 17.0, dur: 2.8, vel: 0.24 },
  { note: 'D4', beat: 17.5, dur: 2.2, vel: 0.19 },
  { note: 'F4', beat: 18.0, dur: 1.8, vel: 0.18 },
  { note: 'F3', beat: 21.5, dur: 2.0, vel: 0.24 },
  { note: 'A3', beat: 22.0, dur: 1.6, vel: 0.2 },
  { note: 'C3', beat: 23.5, dur: 1.4, vel: 0.22 },
  { note: 'G3', beat: 24.0, dur: 1.2, vel: 0.18 },
  { note: 'F3', beat: 24.5, dur: 3.6, vel: 0.28 },
  { note: 'A3', beat: 24.9, dur: 3.2, vel: 0.22 },
  { note: 'C4', beat: 25.3, dur: 2.8, vel: 0.22 },
  { note: 'F4', beat: 25.7, dur: 2.5, vel: 0.2 },
];

const SEC_PER_BEAT = 0.6;
const LOOP_SECONDS = 29 * SEC_PER_BEAT;
const BASE_VOLUME = 0.22;

export class MusicBoxPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timer: number | null = null;
  private activeNodes: Set<AudioNode> = new Set();
  private playing = false;
  private muted = false;

  private ensureContext(): AudioContext | null {
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        this.ctx = new AudioCtx();
      }
      if (!this.masterGain) {
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : BASE_VOLUME;
        this.masterGain.connect(this.ctx.destination);
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playBellNote(
    freq: number,
    start: number,
    duration: number,
    velocity: number,
    isMelody: boolean
  ) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const sparkle = this.ctx.createOscillator();
    const sparkleGain = this.ctx.createGain();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    sparkle.type = 'triangle';
    sparkle.frequency.setValueAtTime(freq * 2, start);
    sparkleGain.gain.setValueAtTime(isMelody ? 0.16 : 0.05, start);

    env.gain.setValueAtTime(0.0001, start);
    env.gain.linearRampToValueAtTime(velocity, start + 0.016);
    env.gain.exponentialRampToValueAtTime(velocity * 0.35, start + duration * 0.42);
    env.gain.exponentialRampToValueAtTime(0.0006, start + duration);

    osc.connect(env);
    sparkle.connect(sparkleGain);
    sparkleGain.connect(env);
    env.connect(this.masterGain);

    this.activeNodes.add(osc);
    this.activeNodes.add(sparkle);
    this.activeNodes.add(env);

    osc.onended = () => {
      this.activeNodes.delete(osc);
      this.activeNodes.delete(sparkle);
      this.activeNodes.delete(env);
      try {
        osc.disconnect();
        sparkle.disconnect();
        sparkleGain.disconnect();
        env.disconnect();
      } catch {
        // Ignore already disconnected nodes
      }
    };

    osc.start(start);
    sparkle.start(start);
    osc.stop(start + duration + 0.05);
    sparkle.stop(start + duration + 0.05);
  }

  private schedulePhrase() {
    if (!this.ctx || !this.masterGain || !this.playing) return;
    const now = this.ctx.currentTime + 0.05;

    for (const item of CHORDS) {
      const freq = NOTE_FREQS[item.note];
      if (!freq) continue;
      this.playBellNote(
        freq,
        now + item.beat * SEC_PER_BEAT,
        Math.max(0.7, item.dur * SEC_PER_BEAT * 1.4),
        item.vel ?? 0.22,
        false
      );
    }

    for (const item of MELODY) {
      const freq = NOTE_FREQS[item.note];
      if (!freq) continue;
      this.playBellNote(
        freq,
        now + item.beat * SEC_PER_BEAT,
        Math.max(0.65, item.dur * SEC_PER_BEAT * 1.55),
        item.vel ?? 0.78,
        true
      );
    }
  }

  async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }
    if (ctx.state !== 'running') return false;
    if (this.playing) return true;

    // Ensure master gain is cleanly restored if previously silenced
    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : BASE_VOLUME, ctx.currentTime);
    }

    this.playing = true;
    this.schedulePhrase();
    this.timer = window.setInterval(() => {
      if (this.playing) this.schedulePhrase();
    }, LOOP_SECONDS * 1000);
    return true;
  }

  /** Stops ALL sound & scheduled future notes IMMEDIATELY (zero lingering!) */
  stop() {
    this.playing = false;

    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }

    // 1. Cut master volume to 0 right this instant
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(0, now);
    }

    // 2. Immediately stop and disconnect every scheduled/playing oscillator
    this.activeNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore nodes that haven't started or already ended
      }
    });
    this.activeNodes.clear();

    // 3. Suspend AudioContext right away for guaranteed instant silence on mobile too
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(muted ? 0 : BASE_VOLUME, now);
    }
  }

  dispose() {
    this.stop();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
