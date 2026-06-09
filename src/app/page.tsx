import Link from "next/link";
import { PlusCircle, Sparkles } from "lucide-react";
import { FeedCard } from "@/components/FeedCard";
import type { Creation } from "@/lib/types";

const SAMPLE_FEED: Creation[] = [
  {
    id: "1",
    videoId: "epic-battle",
    videoTitle: "Epic Battle Scene — My Commentary",
    thumbnail: "https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=800&h=450&fit=crop",
    username: "VoiceKing92",
    avatar: "🎤",
    likes: 234,
    createdAt: "2 hours ago",
  },
  {
    id: "2",
    videoId: "comedy-sketch",
    videoTitle: "Comedy Sketch — Hilarious Dub",
    thumbnail: "https://images.unsplash.com/photo-1527225537814-9b1e0e37871c?w=800&h=450&fit=crop",
    username: "LaughTrack",
    avatar: "😂",
    likes: 891,
    createdAt: "5 hours ago",
  },
  {
    id: "3",
    videoId: "nature-walk",
    videoTitle: "Nature Walk — Peaceful Narration",
    thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=450&fit=crop",
    username: "NatureVoice",
    avatar: "🌿",
    likes: 156,
    createdAt: "1 day ago",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/20 via-card to-accent/10 p-8">
        <div className="relative z-10 max-w-lg">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-accent">
            <Sparkles size={16} />
            Voice your world
          </div>
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
            Pick a video. Record your voice.{" "}
            <span className="text-primary">Rule the feed.</span>
          </h1>
          <p className="mt-3 text-muted">
            Choose a clip, dub it with your voice, fine-tune the mix, and share
            your creation with the Kingdom Games community.
          </p>
          <Link
            href="/create"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold transition-colors hover:bg-primary-hover"
          >
            <PlusCircle size={20} />
            Create Now
          </Link>
        </div>
        <div className="absolute -right-8 -top-8 text-[120px] opacity-10">👑</div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">Community Feed</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SAMPLE_FEED.map((creation) => (
            <FeedCard key={creation.id} creation={creation} />
          ))}
        </div>
      </section>
    </div>
  );
}
