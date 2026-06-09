import Link from "next/link";
import { Settings, Video } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-lg space-y-8">
      <div className="flex flex-col items-center text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/20 text-5xl">
          👑
        </div>
        <h1 className="mt-4 text-2xl font-bold">Your Kingdom</h1>
        <p className="text-muted">@kingdomplayer</p>
        <div className="mt-4 flex gap-8 text-center">
          <div>
            <p className="text-xl font-bold">0</p>
            <p className="text-sm text-muted">Creations</p>
          </div>
          <div>
            <p className="text-xl font-bold">0</p>
            <p className="text-sm text-muted">Followers</p>
          </div>
          <div>
            <p className="text-xl font-bold">0</p>
            <p className="text-sm text-muted">Following</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 text-center">
        <Video size={40} className="mx-auto text-muted" />
        <p className="mt-3 font-medium">No creations yet</p>
        <p className="mt-1 text-sm text-muted">
          Your voice-dubbed videos will appear here
        </p>
        <Link
          href="/create"
          className="mt-4 inline-block rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold transition-colors hover:bg-primary-hover"
        >
          Create your first video
        </Link>
      </div>

      <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-border py-3 text-sm text-muted transition-colors hover:bg-card hover:text-foreground">
        <Settings size={18} />
        Settings
      </button>
    </div>
  );
}
