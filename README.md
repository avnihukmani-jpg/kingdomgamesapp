# Kingdom Games App 👑

A social media app where users choose a video, record or upload their voice, mix it with the video audio, add sound effects, and share creations with the community.

## Features

- **Video Library** — Browse and select from curated video templates by category
- **Voice Capture** — Record with your microphone or upload an audio file
- **Mixing Deck** — Adjust video audio, voice, and effects volume levels
- **Sound Effects** — Drop applause, whoosh, pop, cheer, and drum hits at any timestamp
- **Social Feed** — Discover community creations (sample data included)
- **Profile** — Your personal hub for creations and stats

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (includes npm)
- For git: Xcode Command Line Tools (`xcode-select --install` on macOS)

### Install & Run

```bash
cd ~/Documents/github/kingdomgamesapp
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Note:** Microphone access requires HTTPS or localhost. Use Chrome or Safari for best Web Audio API support.

## Project Structure

```
src/
├── app/                  # Next.js pages (Feed, Create, Profile)
├── components/           # UI components
│   ├── VideoPicker.tsx   # Video template selection
│   ├── VoiceCapture.tsx  # Record / upload voice
│   ├── MixingDeck.tsx    # Audio mixing & effects
│   └── FeedCard.tsx      # Social feed card
├── lib/
│   ├── audioMixer.ts     # Web Audio API mixing engine
│   ├── videoLibrary.ts   # Video templates
│   └── soundEffects.ts   # Sound effect definitions
└── store/
    └── createStore.ts    # Creation flow state (Zustand)
```

## Create Flow

1. **Choose a Video** — Pick a template from the library
2. **Add Your Voice** — Record or upload audio
3. **Mixing Deck** — Balance levels and add sound effects
4. **Publish** — Share to the community feed

## Tech Stack

- **Next.js 15** — React framework with App Router
- **TypeScript** — Type safety
- **Tailwind CSS 4** — Styling
- **Zustand** — Lightweight state management
- **Web Audio API** — Real-time audio mixing and effects
- **MediaRecorder API** — Browser voice recording

## Next Steps

- User authentication (NextAuth / Clerk)
- Backend storage for uploads (Supabase / S3)
- Real social feed with database
- Video export with baked-in audio mix
- Mobile app (React Native / Expo)

## License

Private — Kingdom Games
