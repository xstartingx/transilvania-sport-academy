# Transilvania Sport Academy — React/Vite Project

> **Design system:** read [design-system.md](design-system.md) before making any visual/typographic/motion change. It is the source of truth for colours, fonts, spacing, components, motion, and the section catalogue.

## Stack
- React + Vite (JSX/TSX mixed)
- Tailwind CSS v3 (mobile-first, `md:` = 768px+)
- `motion/react` (Framer Motion v12) — parallax in WhatIs.jsx
- No Next.js — plain Vite SPA

## Project structure
```
src/
  App.jsx                        — root, section order
  index.css                      — global styles, CSS vars, mobile overrides
  assets.js                      — named asset imports (bannerRed, arrow, etc.)
  components/
    Navbar.jsx
    Hero.jsx                     — video background hero
    WhatIs.jsx                   — blue parallax section
    Equipment.jsx                — Meet The Coaches + CardStack
    Camps.jsx                    — red section, camp photos
    Travel.jsx                   — testimonials, blue section
    Tournaments.jsx              — lightblue section
    Footer.jsx
    ui/
      scroll-cards.tsx           — CardsParallax "Our Teams" sticky cards
      card-stack.tsx             — CardStack component
      demo.tsx                   — ParallaxHero (currently NOT rendered)
public/
  hero-bg.mp4                    — re-encoded from 192 MB → 4.9 MB (ffmpeg -crf 28 -preset slow -an -movflags +faststart)
  parallax-bg.png
  logo.png
  camp1.png / camp2.png / camp3.png
  player.png                     — NOT used (removed from Hero)
  tsa-bg.png
  tournament-cups.png
```

## Section order (App.jsx)
1. Navbar
2. Hero
3. WhatIs
4. CardsParallax (Our Teams sticky cards)
5. Equipment (Meet The Coaches + CardStack)
6. Camps
7. Travel (Testimonials)
8. Tournaments
9. Footer

> ParallaxHero (`demo.tsx`) was removed from the render tree — do NOT re-add unless user asks.

## CSS variables (index.css)
```css
--dark-blue: #002B7F
--red:       #CE1126
--light-blue:#003DA5
--yellow:    #FCD116
```

## Key design patterns
- **SVG wave transitions** — `position: absolute`, `scaleY(-1)` flip, `zIndex: 11`
  - Hero bottom wave: `bottom: 20`
  - WhatIs top wave: `top: -20`
  - CardsParallax top wave: `top: clamp(-50px, -5vw, -20px)`
- **Section backgrounds**: `.banner-section { background: #060606 }` (was blue gradient — changed so video shows cleanly)
- **Video hero**: `autoPlay muted loop playsInline preload="auto"`, `objectFit: cover, objectPosition: center center`
- **Mobile overrides** live at bottom of `index.css` inside `@media (max-width: 767px)`

## Mobile-specific CSS classes (index.css)
- `.btn-regular` — smaller padding/font
- `.container` — padding 0 16px
- `.card-bg-img` — `object-fit: contain !important`
- `.our-teams-header` — `position: relative; z-index: 15` (keeps Our Teams cards above wave)

## Known TS warning (harmless)
`scroll-cards.tsx` line 2: "Could not find declaration file for '../../assets'" — assets.js has no .d.ts, runtime is fine.

## Dev server
```bash
cd "c:/Users/Paul/Desktop/test transilvania/nfl-flag-react"
npm run dev -- --host
```
Runs on http://localhost:5173 (or next available port). `--host` exposes on LAN (192.168.x.x) for mobile testing.
