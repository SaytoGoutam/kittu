// Real Web Audio romantic piano & music-box synthesizer + Apple Music official preview loader.
// Never autoplays without explicit user gesture; drives genuine live frequency visualizer data.

export type AudioSourceKind = 'piano' | 'preview' | 'local';

export class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;

  private isPlaying = false;
  private sourceKind: AudioSourceKind = 'piano';
  private stepTimer: number | null = null;
  private progressTimer: number | null = null;

  private currentNoteIndex = 0;
  private currentTempo = 66;
  private currentScale: number[] = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
  private elapsedSeconds = 0;
  private readonly synthDurationSeconds = 96;

  private previewAudio: HTMLAudioElement | null = null;
  private previewSourceNode: MediaElementAudioSourceNode | null = null;

  private onProgressCb?: (elapsed: number, duration: number) => void;
  private onEndedCb?: () => void;

  public setCallbacks(
    onProgress: (elapsed: number, duration: number) => void,
    onEnded: () => void
  ) {
    this.onProgressCb = onProgress;
    this.onEndedCb = onEnded;
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.28;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.82;

      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.34;
      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.value = 0.28;

      this.delayNode.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);
      this.delayNode.connect(this.masterGain);

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  public getFrequencyBars(barCount = 24): number[] {
    if (!this.analyser || !this.isPlaying) {
      return Array.from({ length: barCount }, () => 0.08);
    }

    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);

    const bars: number[] = [];
    for (let i = 0; i < barCount; i++) {
      const binIndex = Math.min(data.length - 1, Math.floor((i / barCount) * data.length));
      const normalized = Math.max(0.1, data[binIndex] / 255);
      bars.push(normalized);
    }
    return bars;
  }

  public configureTrack(scaleNotes: number[], tempoBpm: number) {
    this.currentScale = scaleNotes;
    this.currentTempo = tempoBpm;
    this.currentNoteIndex = 0;
  }

  public startPianoSynth(resetTime = false) {
    this.stopPreviewAudio();
    this.sourceKind = 'piano';
    const ctx = this.ensureContext();
    if (resetTime) {
      this.elapsedSeconds = 0;
    }

    this.clearTimers();
    this.isPlaying = true;

    const beatMs = Math.max(380, Math.round((60 / this.currentTempo) * 1000 * 0.75));
    // Romantic arpeggio progression pattern
    const pattern = [0, 2, 3, 5, 4, 2, 1, 3];

    const triggerNext = () => {
      if (!this.isPlaying || this.sourceKind !== 'piano') return;
      const idx = pattern[this.currentNoteIndex % pattern.length];
      const freq = this.currentScale[idx % this.currentScale.length];
      const isDownbeat = this.currentNoteIndex % 4 === 0;

      this.playWarmPianoNote(ctx, freq, isDownbeat ? 2.4 : 1.7, isDownbeat ? 0.34 : 0.22);
      if (isDownbeat) {
        // Gentle octave bass pad
        this.playWarmPianoNote(ctx, freq * 0.5, 3.0, 0.18);
      }
      this.currentNoteIndex += 1;
    };

    triggerNext();
    this.stepTimer = window.setInterval(triggerNext, beatMs);

    this.progressTimer = window.setInterval(() => {
      if (!this.isPlaying || this.sourceKind !== 'piano') return;
      this.elapsedSeconds += 0.25;
      if (this.elapsedSeconds >= this.synthDurationSeconds) {
        this.elapsedSeconds = 0;
        this.onEndedCb?.();
      }
      this.onProgressCb?.(this.elapsedSeconds, this.synthDurationSeconds);
    }, 250);
  }

  public async playAudioUrl(
    audioUrl: string,
    kind: 'local' | 'preview' = 'local'
  ): Promise<boolean> {
    this.clearTimers();
    this.stopPreviewAudio();

    const ctx = this.ensureContext();

    try {
      const audio = new Audio();
      if (kind === 'preview') {
        audio.crossOrigin = 'anonymous';
      }
      audio.src = audioUrl;
      audio.preload = 'metadata';

      this.previewAudio = audio;
      this.sourceKind = kind;

      try {
        this.previewSourceNode = ctx.createMediaElementSource(audio);
        if (this.masterGain) {
          this.previewSourceNode.connect(this.masterGain);
        }
      } catch {
        // Fallback if browser blocks MediaElementSource reuse
      }

      audio.onloadedmetadata = () => {
        const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 30;
        this.onProgressCb?.(audio.currentTime, dur);
      };

      audio.ontimeupdate = () => {
        const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 30;
        this.onProgressCb?.(audio.currentTime, dur);
      };

      audio.onended = () => {
        this.isPlaying = false;
        this.onEndedCb?.();
      };

      await audio.play();
      this.isPlaying = true;
      return true;
    } catch {
      this.stopPreviewAudio();
      return false;
    }
  }

  public async playOfficialPreview(previewUrl: string): Promise<boolean> {
    return this.playAudioUrl(previewUrl, 'preview');
  }

  public seek(seconds: number) {
    if ((this.sourceKind === 'preview' || this.sourceKind === 'local') && this.previewAudio) {
      this.previewAudio.currentTime = Math.max(0, Math.min(seconds, this.previewAudio.duration || 30));
      this.onProgressCb?.(this.previewAudio.currentTime, this.previewAudio.duration || 30);
    } else {
      this.elapsedSeconds = Math.max(0, Math.min(seconds, this.synthDurationSeconds));
      this.onProgressCb?.(this.elapsedSeconds, this.synthDurationSeconds);
    }
  }

  public pause() {
    this.isPlaying = false;
    this.clearTimers();
    if (this.previewAudio) {
      this.previewAudio.pause();
    }
  }

  public async resumeMediaIfPaused(): Promise<boolean> {
    if ((this.sourceKind === 'preview' || this.sourceKind === 'local') && this.previewAudio) {
      try {
        this.ensureContext();
        await this.previewAudio.play();
        this.isPlaying = true;
        return true;
      } catch {
        return false;
      }
    }
    return false;
  }

  public playCelebrationChime() {
    // Only fires when caller confirms user has interacted/enabled audio
    const ctx = this.ensureContext();
    const chimeNotes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    chimeNotes.forEach((freq, i) => {
      window.setTimeout(() => {
        this.playWarmPianoNote(ctx, freq, 2.2, 0.25);
      }, i * 110);
    });
  }

  public getIsPlaying() {
    return this.isPlaying;
  }

  public getSourceKind(): AudioSourceKind {
    return this.sourceKind;
  }

  private playWarmPianoNote(ctx: AudioContext, freq: number, duration: number, peakGain: number) {
    if (!this.masterGain || !this.delayNode) return;
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1650, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + duration);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.035);
    env.gain.exponentialRampToValueAtTime(peakGain * 0.35, now + 0.32);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.value = 0.16;

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.delayNode);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  private stopPreviewAudio() {
    if (this.previewAudio) {
      this.previewAudio.pause();
      this.previewAudio.src = '';
      this.previewAudio = null;
    }
    if (this.previewSourceNode) {
      try {
        this.previewSourceNode.disconnect();
      } catch {
        // ignore
      }
      this.previewSourceNode = null;
    }
  }

  private clearTimers() {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.progressTimer !== null) {
      window.clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
  }

  public destroy() {
    this.pause();
    this.stopPreviewAudio();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const sharedAudioEngine = new RomanticAudioEngine();
