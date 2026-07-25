# Happy Birthday — A Cinematic Experience

A two-page, animation-driven birthday website built with Next.js 15 (App Router), TypeScript,
Tailwind CSS, Framer Motion, and Lucide icons. No backend, no database, no UI libraries.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Flow

1. **Loading screen** — a gift assembles itself out of particles while "Preparing your surprise…" fades in.
2. **Page 1 — The Mystery** — a glowing gift box floats in a starry, firefly-lit night. Clicking it
   triggers a cinematic reveal: light explosion, sparkle burst, confetti, then a fade into Page 2.
3. **Page 2 — The Birthday Experience** — hero, scattered polaroid photo gallery, memory timeline,
   heartfelt message card, and a final "One Last Surprise" button that opens a modal with a candle-
   blowing cake, fireworks, and a closing message.

## Add your own photos

Drop image files (`.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.avif`) into:

```
public/photos/
```

They're read from disk on every request (`lib/getPhotos.ts`) and appear automatically in the
scattered gallery — no code changes needed.

## Add birthday music (optional)

Drop an `.mp3` into `public/music/` named `birthday-theme.mp3` (or update the `src` in
`components/MusicPlayer.tsx`) to enable the play/pause control in the top-right corner.

## Project structure

```
app/                  Next.js App Router (layout, page, global styles)
components/           All UI + animation components
lib/getPhotos.ts      Server-side helper that lists /public/photos
public/photos/        Drop your photos here
public/music/         Drop your birthday-theme.mp3 here
```

## Customizing the words

Open `components/Hero.tsx`, `components/MemoryTimeline.tsx`, and `components/BirthdayMessage.tsx`
to personalize the headline, timeline captions, and the heartfelt message — they're plain strings,
easy to edit.
