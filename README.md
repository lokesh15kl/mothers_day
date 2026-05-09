# Mother's Day Cinematic Tribute

A premium, emotional Mother&apos;s Day multi-page tribute built with React, Vite, Tailwind CSS, Framer Motion, and GSAP.

## Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- GSAP + ScrollTrigger
- React Icons
- React Router

## Install

```bash
npm install
```

## Run locally

```bash
npm run dev
```

## Build for production

```bash
npm run build
```

## Preview the production build

```bash
npm run preview
```

## Notes

- Remote images and videos use royalty-free sources with built-in fallback handling.
- The media URLs are centralized in [src/assets/content.js](src/assets/content.js) so you can swap in your own approved mother-child assets quickly.
- The experience is split across routes for Home, Love, Memories, Tribute, and Thank You.
- The app stays responsive across mobile, tablet, and desktop.

## Swapping In Your Own Media

- Replace the values in [src/assets/content.js](src/assets/content.js) with your own approved image and video URLs.
- If you want the hero, tribute, and ending sections to use local files, place them in `public/` and update the same manifest.
- Keep the posters for each video entry so the page still feels polished when a browser blocks autoplay or a video is slow to load.
