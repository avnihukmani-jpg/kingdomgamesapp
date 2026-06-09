import { Heart, MessageCircle, Share2 } from "lucide-react";
import type { Creation } from "@/lib/types";

interface FeedCardProps {
  creation: Creation;
}

export function FeedCard({ creation }: FeedCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/30">
      <div className="flex items-center gap-3 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-lg">
          {creation.avatar}
        </div>
        <div>
          <p className="font-semibold">{creation.username}</p>
          <p className="text-xs text-muted">{creation.createdAt}</p>
        </div>
      </div>

      <div className="relative aspect-video bg-black">
        <img
          src={creation.thumbnail}
          alt={creation.videoTitle}
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="rounded-full bg-white/20 p-4 backdrop-blur-sm">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3 left-3 rounded bg-black/60 px-2 py-1 text-xs backdrop-blur-sm">
          🎙️ Voice dubbed
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold">{creation.videoTitle}</h3>
        <div className="mt-3 flex items-center gap-6 text-muted">
          <button className="flex items-center gap-1.5 text-sm transition-colors hover:text-danger">
            <Heart size={18} />
            {creation.likes}
          </button>
          <button className="flex items-center gap-1.5 text-sm transition-colors hover:text-foreground">
            <MessageCircle size={18} />
            Comment
          </button>
          <button className="flex items-center gap-1.5 text-sm transition-colors hover:text-foreground">
            <Share2 size={18} />
            Share
          </button>
        </div>
      </div>
    </article>
  );
}
