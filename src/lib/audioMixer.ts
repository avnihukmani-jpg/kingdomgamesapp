import type { MixSettings, SoundEffect } from "./types";

export class AudioMixer {
  private context: AudioContext | null = null;
  private videoSource: MediaElementAudioSourceNode | null = null;
  private voiceSource: AudioBufferSourceNode | null = null;
  private videoGain: GainNode | null = null;
  private voiceGain: GainNode | null = null;
  private masterGain: GainNode | null = null;
  private voiceBuffer: AudioBuffer | null = null;
  private connectedVideo: HTMLVideoElement | null = null;

  private getContext(): AudioContext {
    if (!this.context) {
      this.context = new AudioContext();
    }
    return this.context;
  }

  connectVideo(video: HTMLVideoElement): void {
    const ctx = this.getContext();

    if (this.connectedVideo !== video) {
      this.videoSource?.disconnect();
      this.videoSource = ctx.createMediaElementSource(video);
      this.connectedVideo = video;
    }

    if (!this.videoGain) {
      this.videoGain = ctx.createGain();
      this.masterGain = ctx.createGain();
      this.masterGain.connect(ctx.destination);
    }

    this.videoSource!.disconnect();
    this.videoSource!.connect(this.videoGain);
    this.videoGain.connect(this.masterGain!);
  }

  async loadVoice(audioBlob: Blob): Promise<void> {
    const ctx = this.getContext();
    const arrayBuffer = await audioBlob.arrayBuffer();
    this.voiceBuffer = await ctx.decodeAudioData(arrayBuffer);
  }

  applyMixSettings(settings: MixSettings): void {
    if (this.videoGain) {
      this.videoGain.gain.value = settings.videoVolume;
    }
    if (this.voiceGain) {
      this.voiceGain.gain.value = settings.voiceVolume;
    }
  }

  playVoice(offset = 0): void {
    if (!this.voiceBuffer) return;

    const ctx = this.getContext();
    this.voiceSource?.stop();
    this.voiceSource = ctx.createBufferSource();
    this.voiceSource.buffer = this.voiceBuffer;

    if (!this.voiceGain) {
      this.voiceGain = ctx.createGain();
      if (!this.masterGain) {
        this.masterGain = ctx.createGain();
        this.masterGain.connect(ctx.destination);
      }
      this.voiceGain.connect(this.masterGain);
    }

    this.voiceSource.connect(this.voiceGain);
    this.voiceSource.start(0, offset);
  }

  stopVoice(): void {
    try {
      this.voiceSource?.stop();
    } catch {
      // already stopped
    }
    this.voiceSource = null;
  }

  playEffect(effect: SoundEffect, volume: number): void {
    const ctx = this.getContext();
    const gain = ctx.createGain();
    gain.gain.value = volume;
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    switch (effect.type) {
      case "pop": {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.1);
        gain.gain.setValueAtTime(volume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gain);
        osc.start(now);
        osc.stop(now + 0.15);
        break;
      }
      case "whoosh": {
        const noise = ctx.createBufferSource();
        const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.4, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) {
          data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
        }
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(200, now);
        filter.frequency.exponentialRampToValueAtTime(2000, now + 0.3);
        gain.gain.setValueAtTime(volume * 0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        noise.connect(filter);
        filter.connect(gain);
        noise.start(now);
        break;
      }
      case "drum": {
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.2);
        gain.gain.setValueAtTime(volume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.connect(gain);
        osc.start(now);
        osc.stop(now + 0.3);
        break;
      }
      case "cheer":
      case "applause": {
        const count = effect.type === "cheer" ? 6 : 10;
        for (let i = 0; i < count; i++) {
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();
          osc.type = "square";
          const freq = 400 + Math.random() * 600;
          osc.frequency.value = freq;
          const start = now + i * 0.05 + Math.random() * 0.1;
          noteGain.gain.setValueAtTime(0, start);
          noteGain.gain.linearRampToValueAtTime(volume * 0.15, start + 0.02);
          noteGain.gain.exponentialRampToValueAtTime(0.001, start + 0.2);
          osc.connect(noteGain);
          noteGain.connect(gain);
          osc.start(start);
          osc.stop(start + 0.25);
        }
        break;
      }
    }
  }

  dispose(): void {
    this.stopVoice();
    this.context?.close();
    this.context = null;
    this.videoSource = null;
    this.connectedVideo = null;
    this.videoGain = null;
    this.voiceGain = null;
    this.masterGain = null;
    this.voiceBuffer = null;
  }
}
