"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, Music, Trash2 } from "lucide-react";
import { AudioMixer } from "@/lib/audioMixer";
import { SOUND_EFFECTS } from "@/lib/soundEffects";
import type { MixSettings, VideoTemplate } from "@/lib/types";

interface MixingDeckProps {
  video: VideoTemplate;
  voiceBlob: Blob;
  mixSettings: MixSettings;
  activeEffects: { effectId: string; time: number }[];
  onMixChange: (settings: Partial<MixSettings>) => void;
  onAddEffect: (effectId: string, time: number) => void;
  onRemoveEffect: (index: number) => void;
  onBack: () => void;
  onPublish: () => void;
}

function VolumeSlider({
  label,
  value,
  onChange,
  icon: Icon,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Icon size={16} className="text-primary" />
          {label}
        </div>
        <span className="text-sm text-muted">{Math.round(value * 100)}%</span>
      </div>
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="slider-thumb h-2 w-full cursor-pointer appearance-none rounded-full bg-border"
      />
    </div>
  );
}

export function MixingDeck({
  video,
  voiceBlob,
  mixSettings,
  activeEffects,
  onMixChange,
  onAddEffect,
  onRemoveEffect,
  onBack,
  onPublish,
}: MixingDeckProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mixerRef = useRef<AudioMixer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    mixerRef.current = new AudioMixer();
    mixerRef.current.loadVoice(voiceBlob);

    return () => {
      mixerRef.current?.dispose();
    };
  }, [voiceBlob]);

  useEffect(() => {
    mixerRef.current?.applyMixSettings(mixSettings);
  }, [mixSettings]);

  const togglePlay = useCallback(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !mixerRef.current) return;

    if (isPlaying) {
      videoEl.pause();
      mixerRef.current.stopVoice();
      setIsPlaying(false);
    } else {
      mixerRef.current.connectVideo(videoEl);
      mixerRef.current.applyMixSettings(mixSettings);
      videoEl.currentTime = 0;
      videoEl.play();
      mixerRef.current.playVoice(0);
      setIsPlaying(true);
    }
  }, [isPlaying, mixSettings]);

  const handleTimeUpdate = () => {
    const t = videoRef.current?.currentTime ?? 0;
    setCurrentTime(t);
  };

  const addEffectAtCurrentTime = (effectId: string) => {
    onAddEffect(effectId, currentTime);
    const effect = SOUND_EFFECTS.find((e) => e.id === effectId);
    if (effect) {
      mixerRef.current?.playEffect(effect, mixSettings.effectsVolume);
    }
  };

  const formatTime = (s: number) =>
    `${Math.floor(s / 60)}:${(Math.floor(s) % 60).toString().padStart(2, "0")}`;

  return (
    <div className="space-y-6">
      <div>
        <button onClick={onBack} className="mb-4 text-sm text-muted hover:text-foreground">
          ← Back to voice recording
        </button>
        <h2 className="text-2xl font-bold">Mixing Deck</h2>
        <p className="mt-1 text-muted">
          Balance your voice with the video and layer in sound effects
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-xl border border-border bg-black">
            <video
              ref={videoRef}
              src={video.src}
              className="aspect-video w-full"
              onTimeUpdate={handleTimeUpdate}
              onEnded={() => setIsPlaying(false)}
              playsInline
            />
            <button
              onClick={togglePlay}
              className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-black/70 px-4 py-2 text-sm font-medium backdrop-blur-sm"
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} fill="white" />}
              {isPlaying ? "Pause" : "Preview Mix"}
            </button>
            <span className="absolute bottom-4 right-4 rounded bg-black/70 px-2 py-1 text-xs backdrop-blur-sm">
              {formatTime(currentTime)}
            </span>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-5 space-y-5">
            <h3 className="flex items-center gap-2 font-semibold">
              <Volume2 size={18} className="text-primary" />
              Volume Mix
            </h3>
            <VolumeSlider
              label="Video Audio"
              value={mixSettings.videoVolume}
              onChange={(v) => onMixChange({ videoVolume: v })}
              icon={Volume2}
            />
            <VolumeSlider
              label="Your Voice"
              value={mixSettings.voiceVolume}
              onChange={(v) => onMixChange({ voiceVolume: v })}
              icon={MicIcon}
            />
            <VolumeSlider
              label="Sound Effects"
              value={mixSettings.effectsVolume}
              onChange={(v) => onMixChange({ effectsVolume: v })}
              icon={Music}
            />
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="mb-4 flex items-center gap-2 font-semibold">
              <Music size={18} className="text-accent" />
              Sound Effects
            </h3>
            <p className="mb-3 text-xs text-muted">
              Tap an effect to drop it at {formatTime(currentTime)}
            </p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {SOUND_EFFECTS.map((effect) => (
                <button
                  key={effect.id}
                  onClick={() => addEffectAtCurrentTime(effect.id)}
                  className="flex flex-col items-center gap-1 rounded-lg border border-border bg-card-hover p-3 transition-colors hover:border-accent/50 hover:bg-accent/10"
                >
                  <span className="text-2xl">{effect.icon}</span>
                  <span className="text-xs font-medium">{effect.name}</span>
                </button>
              ))}
            </div>

            {activeEffects.length > 0 && (
              <div className="mt-4 space-y-2">
                <p className="text-xs font-medium text-muted">Placed effects</p>
                {activeEffects.map((ae, i) => {
                  const effect = SOUND_EFFECTS.find((e) => e.id === ae.effectId);
                  return (
                    <div
                      key={`${ae.effectId}-${ae.time}-${i}`}
                      className="flex items-center justify-between rounded-lg bg-background px-3 py-2 text-sm"
                    >
                      <span>
                        {effect?.icon} {effect?.name} @ {formatTime(ae.time)}
                      </span>
                      <button
                        onClick={() => onRemoveEffect(i)}
                        className="text-muted hover:text-danger"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={onPublish}
        className="w-full rounded-xl bg-gradient-to-r from-primary to-accent py-4 text-center font-semibold text-white transition-opacity hover:opacity-90"
      >
        Publish to Feed 🚀
      </button>
    </div>
  );
}

function MicIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" x2="12" y1="19" y2="22" />
    </svg>
  );
}
