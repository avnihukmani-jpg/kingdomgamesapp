"use client";

import { useState } from "react";
import { Play, Clock } from "lucide-react";
import { VIDEO_LIBRARY } from "@/lib/videoLibrary";
import type { VideoTemplate } from "@/lib/types";

interface VideoPickerProps {
  onSelect: (video: VideoTemplate) => void;
  selectedId?: string;
}

export function VideoPicker({ onSelect, selectedId }: VideoPickerProps) {
  const [category, setCategory] = useState<string>("All");
  const categories = ["All", ...new Set(VIDEO_LIBRARY.map((v) => v.category))];

  const filtered =
    category === "All"
      ? VIDEO_LIBRARY
      : VIDEO_LIBRARY.filter((v) => v.category === category);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Choose a Video</h2>
        <p className="mt-1 text-muted">
          Pick a template to add your voice and make it yours
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              category === cat
                ? "bg-primary text-white"
                : "bg-card text-muted hover:bg-card-hover hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {filtered.map((video) => {
          const selected = selectedId === video.id;
          return (
            <button
              key={video.id}
              onClick={() => onSelect(video)}
              className={`group relative overflow-hidden rounded-xl border-2 text-left transition-all ${
                selected
                  ? "border-primary ring-2 ring-primary/30"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-card">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="font-semibold leading-tight">{video.title}</p>
                  <div className="mt-1 flex items-center gap-2 text-xs text-zinc-400">
                    <Clock size={12} />
                    {video.duration}s
                    <span className="rounded bg-white/10 px-1.5 py-0.5">
                      {video.category}
                    </span>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="rounded-full bg-primary/90 p-3">
                    <Play size={24} fill="white" />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
