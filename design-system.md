# Transilvania Sport Academy — Design System

Reference document for every visual, typographic, motion, and structural decision used in this site. Future edits should respect these tokens unless explicitly changing the system.

> **Tone of the brand:** Romanian football academy. Athletic, disciplined, family-oriented. Romanian flag palette (blue / yellow / red) sets the colour vocabulary. Headlines shout (Anton), body whispers (Lora). Movement is purposeful, never decorative.

---

## 1. Color tokens

### Brand (Romanian flag inspired) — defined in [src/index.css:7-14](src/index.css#L7-L14)
| Token | Hex | Use |
|---|---|---|
| `--dark-blue` | `#002B7F` | Primary section bg (WhatIs, Travel, Footer) |
| `--light-blue` | `#003DA5` | Brighter blue accent / Navbar fallback |
| `--red` | `#CE1126` | Red sections (Equipment / VisitCta), stat numbers, accent |
| `--yellow` | `#FCD116` | Yellow accent only — "In just 2 years…" text, contact icons in VisitCta, scoreboard divider stripe |
| `--white` | `#fff` | Default text on dark backgrounds |
| `--black` | `#000` | Reserved — only on dark non-section overlays |

### CTA & glow palette ([src/index.css:171-177](src/index.css#L171-L177))
| Token | Hex | Use |
|---|---|---|
| `--red` (cta-warm) | `#e63946` | Warm CTA glow base |
| `--red-soft` | `#ff6b74` | Soft red border peak in breathing animation |

### Section-specific bgs
| Section | Bg | Notes |
|---|---|---|
| Hero | `#001a4d` (raw video bg `#060606`) | Dark navy under video overlay `rgba(0,20,80,0.45)` |
| WhatIs | `#002B7F` | Parallax overlay `rgba(0,20,80,0.45)` |
| CardsParallax (Our Teams) | `#0d1117` | Near-black to make team photos pop |
| Equipment (ANTRENORI) | `#CE1126` | Solid red |
| VisitCta | `#CE1126` | Continues red — visually a single block with Equipment |
| Travel (Testimonials) | `#002B7F` (via `.blue-section`) | `travelBg` image overlay at 20% opacity |
| Footer | `#002B7F` | Same dark blue |

### Surface tokens (translucent layers on dark)
- Card on red: `rgba(255,255,255,0.05)` border `rgba(255,255,255,0.15)`
- Card on blue (testimonials): `rgba(0,20,80,0.45)` border `rgba(255,255,255,0.15)`
- Scoreboard panel: `linear-gradient(180deg, rgba(0,43,127,0.8), rgba(0,26,77,0.8))` with subtle white inset border + dark drop shadow

---

## 2. Typography

### Fonts (loaded via Google Fonts in [index.html](index.html))
| Family | Weights | Role | Fallback |
|---|---|---|---|
| **Anton** | 400 (only weight shipped) | All display headings, button text, scoreboard labels | `Impact, sans-serif` |
| **Lora** | 400, 500, 600 + italic | Body copy (default `<body>` font) | `Georgia, serif` |
| **Inter** | (not loaded — uses system fallback) | Italic body text in Equipment bio + Visit contacts | `system-ui, -apple-system, sans-serif` |
| **Space Mono** | 400, 700 + italic | Numbers, scoreboard, micro-labels | `monospace` |
| **Space Grotesk** | 400, 700 | "On the scoreboard." sub-heading only | `system-ui, sans-serif` |
| **Caveat** | 600 | Loaded but currently unused (was earlier "In just 2 years…" font) | `cursive` |

**Tailwind aliases ([tailwind.config.js](tailwind.config.js))**: `font-ntf` → Anton, `font-rubik` → Lora.

### Type scale (responsive via `clamp()`)
| Tier | Size | Where |
|---|---|---|
| Display XL | `clamp(3.5rem, 12vw, 8rem)` | Hero "READY SET GO!" |
| Display | `clamp(3rem, 12vw, 8rem)` | Section H2 ("Testimonials", lowercase) |
| Section title | `clamp(40px, 12vw, 64px)` | "ANTRENORI" / Visit headline |
| Big | `clamp(34px, 9vw, 42px)` | Coach name |
| Med-big | `clamp(2rem, 8vw, 3.2rem)` | "Transilvania Sport Academy" subhead |
| Med | `clamp(20px, 5.5vw, 22.4px)` | "Train, Rise, Win" |
| Body | `15px` line-height `1.47` | All paragraph copy |
| Stat number | `clamp(42px, 10vw, 56px)` Space Mono | Scoreboard |
| Button | `13px` Anton, letter-spacing `0.75px` | `.cta-warm` button |
| Micro label | `8–11px` Space Mono, letter-spacing `1.28–1.44px` | Footer-of-section labels |

### Weight rules
- **Anton heads:** stay at native `400`. If a heavier look is needed, use `500` (browser-synthesized bold — used in Navbar wordmark). Avoid `700+` (synthesized too heavy / blurry).
- **Body Lora:** `400` for paragraphs, `500` for slightly emphasized blocks.
- **Inter italic body:** `500` weight (Equipment lead) or `400`.

### Color rules on type
- Headings on dark sections → `#fff`
- Sub-text/muted heads on dark → `rgba(255,255,255,0.45-0.85)`
- "Welcome to" / "where we" greenish muted text uses `rgba(153-166, 174-185, 153-166, 0.9-0.98)` — a desaturated olive that reads as washed against the parallax field bg

---

## 3. Spacing & layout

### Container ([src/index.css:163-168](src/index.css#L163-L168))
```css
.container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
@media (max-width: 767px) { padding: 0 16px; }
```

### Section padding
- Standard: `padding: 56px 0 72px` (Equipment / VisitCta)
- WhatIs: `padding: 37px 0 48px` (now `56px 0 72px` after spacing pass)
- Hero: full `100svh`
- Sections never use horizontal padding — that's the container's job

### Vertical rhythm
- Section→section: handled by section padding (no margin collapse)
- Block→block inside a section: flex column with `gap: 43px` or `72px`
- Heading→body (intra-block): `12-20px`
- "where we" → "Train, Rise, Win": `-10 to -16px` negative margin (intentional tight grouping)

### Breakpoints (Tailwind defaults, mobile-first)
| Token | Width |
|---|---|
| (base) | 0+ |
| `sm:` | 640px+ |
| `md:` | 768px+ ← **primary desktop breakpoint** |
| `lg:` | 1024px+ ← 3rd testimonial column appears |
| `xl:` | 1280px+ |

### Grid
- 1-column mobile → 2-column desktop, switched at `md:`
- VisitCta uses `grid-cols-1 md:grid-cols-2 gap-10 md:gap-16`
- Testimonials: 1/2/3 columns at base/md/lg

---

## 4. Section transitions

| From → To | Mechanism | Element |
|---|---|---|
| Hero → WhatIs | Inline SVG paint-brush wave (two paths, dark blue + half-opacity overlay) | Each section renders its own copy, positioned `position: absolute` with `transform: scaleY(-1)` on the upper one |
| WhatIs → CardsParallax | Implicit (continuous dark color) | None — color flows naturally |
| CardsParallax → Equipment | Implicit | None |
| Equipment → VisitCta | None — same red bg | Visually a single block |
| VisitCta → Travel | `assets.sectionRedBottom` PNG (red-to-blue curve) | `<img>` flush top of Travel |
| Travel → Footer | Implicit (continuous blue) | None |

The wave SVG path is reused; do **not** redraw it — it's the brand's visual signature.

---

## 5. Component patterns

### Buttons

#### `.btn-regular` ([src/index.css:134-160](src/index.css#L134-L160))
- White outlined pill, transparent bg, Anton uppercase 18px
- Padding `24px 42px`, radius `100px`, `2px` white border
- Hover: `bg rgba(255,255,255,0.12)` + `translateY(-2px)`
- Mobile: smaller padding `16px 28px`, font `15px`

#### `.cta-warm` (the breathing CTA in WhatIs)
- White outlined pill, Anton 13px, `padding: 14px 28.6px`, radius `999`
- Animation: `warm-breathe 4.5s ease-in-out infinite` — box-shadow + border-color cycle
- **IO-gated**: gets `cta-warm--paused` class via `useInView` when off-screen
- Reduced-motion: static red border + small red shadow
- Use sparingly — one breathing button per page max

#### Solid-white pill (VisitCta button) — inline only
- `bg: #fff`, `color: #CE1126`, Inter 600 17px
- Padding `17px 30px`, radius `999`
- Shadow `0 14px 26px -10px rgba(0,0,0,0.45)`
- Right-aligned arrow icon (`24px viewBox`, `2.4` stroke)

### Cards

#### Coach photo card (CardStack — Equipment)
- Portrait: `420×560` desktop, scales down via rAF-throttled resize handler
- Aspect target ratio `3:4`
- `rounded-2xl overflow-hidden` with `border-4 border-black/10` and dark `shadow-xl`
- Fan layout: 5 cards, spreadDeg `36°`, overlap `0.42`, depthPx `100`, spring `stiffness 280 / damping 28`
- Active card: `scale 1.04`, `rotateX: 0`; others `scale 0.92`, `rotateX: 12°`

#### Team photo card (CardsParallax — Our Teams)
- Landscape `aspect-ratio: 3 / 2`, `maxHeight: calc(100svh - 98px)` (leaves 88px below 72px navbar)
- `rounded-[12px] overflow-hidden`
- Sticky stacking pattern: each card pinned `top: 0` in its `100svh` wrapper, padding `88px 10px 10px` so the card sits below the navbar
- Scale animation: 1 → 0.85 across its scroll segment, **last card static at 1**
- Single shared `useScroll` listener on parent — never per card

#### Testimonial card
- Max width `xs` (20rem / ~320px), `rounded-3xl`, `p-8`
- `bg: rgba(0,20,80,0.45)`, `border border-white/15`, `shadow-lg shadow-black/30`
- Body: Lora 14px white/90, photo `40×40 rounded-full`
- Name: Anton uppercase 14px
- Role: 12px white/60
- **No `backdrop-blur`** — it's a perf killer on the animating columns

#### Stat row (scoreboard)
- `display: flex`, `justify-content: space-between`, padding `20px 8px`
- Number: Space Mono 700 `clamp(42px, 10vw, 56px)`, color `#CE1126`, tabular-nums
- Label: Space Mono 400 `10px`, white/85, uppercase, letter-spacing `0.14em`
- Divider: `1px dashed rgba(255,255,255,0.18)` (not on last row)

#### Glass panel (scoreboard frame)
- `linear-gradient(180deg, rgba(0,43,127,0.8), rgba(0,26,77,0.8))`
- `border-radius: 21px`
- `box-shadow: 0 20px 60px rgba(0,0,0,0.6), 0 4px 20px rgba(0,0,0,0.4), inset 0 0 0 1px rgba(255,255,255,0.06)`
- 4px vertical stripe on left edge: `linear-gradient(180deg, #002B7F 0% 33.3%, #FCD116 33.3% 66.6%, #CE1126 66.6% 100%)`

### Headings

#### Two-tone section heading (VisitCta pattern)
- Anton uppercase, two `<span>` blocks
- Muted line (`rgba(255,255,255,0.45)`) above
- Solid white line below
- Font-size `clamp(38-46px, 11vw, 62px)`, letter-spacing `-1px`, line-height `0.96`

#### Tagline pattern
- "where we" / "Welcome to" — Anton small 12-25px, color `rgba(166,185,166,0.9)` (washed olive)
- Pulls toward its h3 below with `-10 to -16px` negative bottom margin

---

## 6. Motion

### Principles
- **Compositor-only animations** (transform, opacity). No animated width/height/box-shadow except `.cta-warm` (IO-gated).
- **Single listener** per scrolling parent — `useScroll` lives on the container, motion values pass down as props.
- **IO-gate infinite animations** — pause when off-screen.
- **Respect `prefers-reduced-motion`** everywhere — `useReducedMotion` from `motion/react`.

### Catalogue
| Element | Type | Detail |
|---|---|---|
| Hero video | autoplay | `preload="metadata"`, no `willChange` (was removed for layer reasons) |
| Hero auto-scroll on video end | one-shot | `window.scrollTo({top: innerHeight, behavior: 'smooth'})` |
| WhatIs parallax bg | scroll-driven | `useTransform(scrollYProgress, [0,1], ['-8%', '8%'])` |
| Scoreboard count-up | rAF | 1.8s `easeOutCubic`, 180ms stagger, triggered by IntersectionObserver |
| CTA breathing | CSS keyframe | 4.5s box-shadow + border-color, IO-gated |
| CardStack fan | spring | stiffness 280, damping 28, autoAdvance 4s, IO-gated |
| CardsParallax scale | scroll-driven | per-card, single shared listener |
| Testimonials columns | linear translateY | 3 columns at 18s / 22s / 20s, infinite, no IO gate (single transform per col is cheap) |
| Navbar mobile menu | translateY + opacity | `transform: translateY(-110% → 0)`, `cubic-bezier(0.16,1,0.3,1)` |

### Easing palette
- `cubic-bezier(0.16, 1, 0.3, 1)` — main "soft enter"
- `cubic-bezier(0.34, 1.56, 0.64, 1)` — button micro-bounce
- `cubic-bezier(0.22, 1, 0.36, 1)` — sweeps (removed but kept noted)
- Linear — only for infinite scroll/marquee loops

---

## 7. Iconography

- **Inline SVGs** for: contact icons (phone/mail/pin), wave transitions, arrows
- Stroke icons: `stroke-width: 2.2`, `stroke-linecap: round`, `stroke-linejoin: round`
- Contact icon color: `#FCD116` (yellow) on red sections
- Arrow icon ([assets.arrow](src/assets.js)) — small SVG from Webflow CDN, `width=13 height=13`
- **lucide-react** is installed but barely used (only `SquareArrowOutUpRight` in CardStack dots, which is currently hidden via `showDots={false}`)

---

## 8. Assets

### Images
- All photos are **WebP**, ~80-220 KB each, `q=80 max-width 1400`
- Public-folder hosted, referenced as `/foo.webp`
- Every `<img>` must have intrinsic `width` and `height` attrs (no layout shift)
- Below-the-fold: `loading="lazy" decoding="async"`
- Above-the-fold (Hero, WhatIs logo): no `loading` attribute (default eager)

### Image inventory ([public/](public/))
| File | Dims | Use |
|---|---|---|
| `logo.webp` | 512×512 | Navbar, WhatIs, Footer (rendered 48-200px) |
| `parallax-bg.webp` | 1800×1200 | WhatIs section background |
| `TSA-04xx-06xx.webp` | 1400×2100 | Coach photos (CardStack) |
| `u9 / u15 / u19 / senior.webp` | 1400×~1000 | Team photos (Our Teams) — currently u9, u15, u19, senior with U14/U16 sharing u15 and U17 sharing u19 |
| `hero-bg.mp4` | 5.1 MB | Hero background video (re-encoded from 192 MB) |

### Webflow CDN assets ([src/assets.js](src/assets.js))
| Key | Use |
|---|---|
| `arrow` | Small arrow SVG used in buttons |
| `sectionRedBottom` | Red→blue transition curve at top of Travel |
| `travelBg` | Background overlay in Travel at 20% opacity |

---

## 9. Section order ([App.jsx](src/App.jsx))

1. **Navbar** — fixed, 72px, transparent over Hero
2. **Hero** — video bg, "READY SET GO!", auto-scrolls on video end
3. **WhatIs** — dark blue, parallax bg, scoreboard, "Discover our morals" CTA  *(eagerly loaded)*
4. **CardsParallax** — Our Teams scroll-stack (6 cards)  *(lazy)*
5. **Equipment** — "ANTRENORI" title, CardStack of 5 coach photos, Zeno bio  *(lazy)*
6. **VisitCta** — red contact + "Book Free Trial" CTA  *(lazy)*
7. **Travel** — "Testimonials" + 3 animated columns  *(lazy)*
8. **Footer** — dark blue, nav links, copyright  *(lazy)*

WhatIs is intentionally **not** lazy-loaded so its top paint-brush wave appears with first paint.

---

## 10. Accessibility

- `prefers-reduced-motion: reduce` respected globally (CSS) and per-component (`useReducedMotion`)
- All decorative images / SVGs have `aria-hidden="true"`
- Content images have descriptive `alt`
- Buttons have `aria-label` where text isn't sufficient (Navbar hamburger: `aria-label="Toggle menu"`)
- Mobile menu uses `aria-hidden={!menuOpen}` when closed
- Focus-visible outline on `.cta-warm` (`3px solid var(--red-soft)`)
- Color contrast: white text on `#002B7F` and `#CE1126` both pass WCAG AA

---

## 11. Dev guidelines

### DO
- Reuse `.btn-regular` and `.cta-warm` instead of inventing new button styles
- Use Tailwind utilities for layout, inline `style` for one-off values from Figma export
- Use `motion/react` (not `framer-motion`) — single dep
- Add intrinsic `width`/`height` to every new `<img>`
- Re-encode source JPGs through ffmpeg (autorotate-aware) before adding to `public/`
- Lazy-load below-the-fold sections; eager-load only Hero + WhatIs (for the wave)

### DON'T
- Don't re-add `framer-motion` to `package.json` — it's deduped
- Don't add `backdrop-filter` / `backdrop-blur` on animated cards (kills phone GPUs)
- Don't animate `box-shadow`, `width`, `height`, `top`, `left`, `margin`, `padding` on anything that runs continuously
- Don't add `willChange` unless the element actually animates
- Don't use `transition: all` — name properties explicitly
- Don't introduce new fonts — Anton + Lora + (Space Mono / Space Grotesk for stats) cover everything
- Don't break the 1200px container max-width
- Don't change the wave SVG paths
- Don't restore the `.reveal` IntersectionObserver — it was dead code

---

## 12. File reference index

| Concept | File |
|---|---|
| CSS tokens, button styles, mobile overrides | [src/index.css](src/index.css) |
| Tailwind colours, font aliases | [tailwind.config.js](tailwind.config.js) |
| Section order | [src/App.jsx](src/App.jsx) |
| Font preloads | [index.html](index.html) |
| Webflow CDN assets | [src/assets.js](src/assets.js) |
| Class-name util `cn()` | [src/lib/utils.ts](src/lib/utils.ts) |
| Coach fan component | [src/components/ui/card-stack.tsx](src/components/ui/card-stack.tsx) |
| Team scroll-stack component | [src/components/ui/scroll-cards.tsx](src/components/ui/scroll-cards.tsx) |
| Testimonial column | [src/components/ui/testimonials-columns-1.tsx](src/components/ui/testimonials-columns-1.tsx) |
