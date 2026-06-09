import { create } from "zustand";
import type { ActiveEffect, CreateStep, MixSettings, VideoTemplate } from "@/lib/types";

interface CreateState {
  step: CreateStep;
  selectedVideo: VideoTemplate | null;
  voiceBlob: Blob | null;
  voiceFileName: string | null;
  mixSettings: MixSettings;
  activeEffects: ActiveEffect[];
  setStep: (step: CreateStep) => void;
  selectVideo: (video: VideoTemplate) => void;
  setVoice: (blob: Blob, fileName: string) => void;
  clearVoice: () => void;
  updateMixSettings: (settings: Partial<MixSettings>) => void;
  addEffect: (effectId: string, time: number) => void;
  removeEffect: (index: number) => void;
  reset: () => void;
}

const defaultMix: MixSettings = {
  videoVolume: 0.6,
  voiceVolume: 1.0,
  effectsVolume: 0.8,
};

export const useCreateStore = create<CreateState>((set) => ({
  step: "video",
  selectedVideo: null,
  voiceBlob: null,
  voiceFileName: null,
  mixSettings: { ...defaultMix },
  activeEffects: [],

  setStep: (step) => set({ step }),

  selectVideo: (video) =>
    set({ selectedVideo: video, step: "voice" }),

  setVoice: (blob, fileName) =>
    set({ voiceBlob: blob, voiceFileName: fileName, step: "mix" }),

  clearVoice: () =>
    set({ voiceBlob: null, voiceFileName: null }),

  updateMixSettings: (settings) =>
    set((state) => ({
      mixSettings: { ...state.mixSettings, ...settings },
    })),

  addEffect: (effectId, time) =>
    set((state) => ({
      activeEffects: [...state.activeEffects, { effectId, time }],
    })),

  removeEffect: (index) =>
    set((state) => ({
      activeEffects: state.activeEffects.filter((_, i) => i !== index),
    })),

  reset: () =>
    set({
      step: "video",
      selectedVideo: null,
      voiceBlob: null,
      voiceFileName: null,
      mixSettings: { ...defaultMix },
      activeEffects: [],
    }),
}));
