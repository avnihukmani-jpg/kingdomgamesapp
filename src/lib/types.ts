export interface VideoTemplate {
  id: string;
  title: string;
  thumbnail: string;
  src: string;
  category: string;
  duration: number;
}

export interface SoundEffect {
  id: string;
  name: string;
  icon: string;
  type: "applause" | "whoosh" | "pop" | "cheer" | "drum";
}

export interface MixSettings {
  videoVolume: number;
  voiceVolume: number;
  effectsVolume: number;
}

export interface ActiveEffect {
  effectId: string;
  time: number;
}

export interface Creation {
  id: string;
  videoId: string;
  videoTitle: string;
  thumbnail: string;
  username: string;
  avatar: string;
  likes: number;
  createdAt: string;
}

export type CreateStep = "video" | "voice" | "mix" | "publish";
