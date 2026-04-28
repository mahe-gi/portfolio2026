# portfolio2026

A cinematic, story-driven personal portfolio built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Framer Motion, GSAP + ScrollTrigger, and Lenis.

## Stack

- **Next.js 16** — App Router, Turbopack
- **TypeScript** — strict mode
- **Tailwind CSS v4** — `@theme` design tokens
- **Framer Motion** — UI animations, hover interactions
- **GSAP + ScrollTrigger** — scroll storytelling, section transitions
- **Lenis** — smooth scrolling (connected to GSAP ticker)
- **next-themes** — dark/light mode with localStorage persistence

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Structure

```
/app              — layout, page, globals.css, providers
/components
  /layout         — Navbar, Footer
  /sections       — Hero, About, Journey, Projects, Skills, CTA
  /ui             — Button, Tag, DrawLine, CustomCursor, GrainOverlay
/providers        — ThemeProvider, LenisProvider
/lib              — animations.ts, utils.ts
/data             — projects.ts, experience.ts, skills.ts
/hooks            — useScroll, useMouseParallax, useLenis
```
