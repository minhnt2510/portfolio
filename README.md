# Nguyen Tan Minh — 3D Portfolio

Live: https://tanminh.pages.dev

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 — add `?skip` to the URL to skip the intro while developing.

## What's inside

| Piece | Libraries |
| --- | --- |
| Cinematic intro (film-leader countdown → 3D film reel → 3D "WELCOME") | three, @react-three/fiber, drei (Text3D, Stars, Sparkles), @react-three/postprocessing |
| Hanging ID card you can grab & throw, padlock to lock it, hover-scan → hero form | @react-three/rapier (rope physics), meshline, custom GLSL shader |
| Nebula background reacting to scroll + music | custom fragment shader |
| 3D tech sphere | drei Text / Billboard / MeshDistortMaterial |
| Smooth scroll + scroll-driven scenes | lenis, gsap + ScrollTrigger |
| Custom glowing cursor, magnetic buttons, 3D tilt cards | canvas 2D + gsap |

## Editing content

Everything you'd want to change is in `src/data/`:

- `profile.ts` – name, links, origin story, stats, superpowers, education
- `projects.ts` – missions (projects)
- `journey.ts` – timeline episodes
- `skills.ts` – skills + words in the 3D sphere
- `media.ts` – intro/hero videos (Mixkit, streamed) and the music track

Card images: `public/images/avatar-card.jpg` (normal) and `public/images/avatar-hero.jpg` (hero form revealed by the scan).

## Music ("Timeless")

Drop your own copy as `public/music/timeless.mp3` → it plays locally and the visuals react to the beat.
Without that file, the music dock falls back to the official YouTube video (shown as a small player in the dock).

## Build / deploy

`npm run build` exports a static site to `out/` (Cloudflare Pages ready).
