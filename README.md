# Nippon Nitya — Photography Portfolio

A cinematic photography portfolio built with React, TypeScript, and GSAP. Features smooth scroll-driven animations, a 3D perspective transition gallery, horizontal film-strip gallery, and full-screen photo viewer.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02)

## Live Demo

Deploy to GitHub Pages using the included workflow, then update the link here:

`https://YOUR_USERNAME.github.io/nippon-portfolio/`

## Features

- **Intro sequence** — cinematic opening animation
- **Hero** — camera-viewfinder aesthetic with parallax
- **3D transition gallery** — HeyGen-inspired perspective photo explosion on scroll
- **Horizontal gallery** — pinned scroll film-strip with custom cursor
- **Photo viewer** — full-screen lightbox with keyboard navigation
- **About & contact** — portrait section with social links

## Tech Stack

- React 19 + TypeScript
- Vite 8
- GSAP + ScrollTrigger
- Lenis smooth scroll

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── assets/          # Photography (Transition/, portraits, gallery)
├── components/      # UI sections (Hero, Transition, About, etc.)
├── data/
│   ├── photo.ts     # Gallery photo metadata
│   └── site.ts      # Name, social links, site config
└── App.tsx          # Main layout + Lenis/GSAP setup
```

## Customization

### Social links & contact

Edit `src/data/site.ts`:

```ts
export const site = {
  name: "Nippon Nitya",
  email: "hello@nipponnitya.com",
  socials: [
    { label: "GitHub", href: "https://github.com/your-username" },
    // ...
  ],
};
```

### Transition photos

Drop images into `src/assets/Transition/` — they are auto-imported and sorted by filename.

### Gallery photos

Update `src/data/photo.ts` with imports and metadata for the selected frames section.

## Deploy to GitHub Pages

1. Create a GitHub repo named `nippon-portfolio` (or update `base` in `vite.config.ts`).
2. Push this project to the repo.
3. Enable **GitHub Pages** → Source: **GitHub Actions**.
4. The included workflow builds and deploys on every push to `main`.

If your repo name differs, change the `base` path in `vite.config.ts`:

```ts
base: process.env.GITHUB_PAGES === "true" ? "/your-repo-name/" : "/",
```

## Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `npm run dev`  | Local development server |
| `npm run build`| Type-check + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run Oxlint               |

## License

MIT — see [LICENSE](LICENSE).
