# Architecture

Project: Arena Jewels website demo · Owner: Neeraj · Status: Draft · Updated: 1 Dec 2026

This document fixes the stack, folder structure, rendering mode and media pipelines. The whole site is static: every page is built at deploy time from typed content files, with no server code at runtime.

## 1. Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js, App Router, latest stable at setup | Exact versions pinned in `package-lock.json` |
| Language | TypeScript, `strict: true` | |
| Styling | Tailwind CSS v4 | Tokens in `@theme` in `globals.css` ([02](02-design.md)) |
| Animation | Motion (Framer Motion), imported from `motion/react` | Reveals, header, menu, Sketch to Heirloom |
| Smooth scroll | Lenis (`lenis/react`) | Laptop only, off for reduce-motion |
| Photo viewer | `yet-another-react-lightbox` with the Zoom plugin | Full-screen and pinch-zoom on piece pages |
| Fonts | `next/font/google` | Cormorant Garamond, Inter |
| Images | `next/image` | AVIF and WebP |
| Tests | Playwright (`@playwright/test`) | Smoke tests ([14](14-testing-qa.md)) |
| Hosting | Vercel, project `arena-jewels-website` | |

No backend, no database, no API routes, no environment variables, no analytics.

## 2. Folder structure

```text
arena-jewels-website/
├─ docs/                          project docs (this folder)
├─ public/
│  ├─ brand/                      logo-gold.svg, logo-black.svg, logo-ivory.svg, mark-gold.svg
│  ├─ media/
│  │  ├─ catalogue/               catalogue-01.jpg … catalogue-20.jpg (never 06, 07, 10, 18)
│  │  ├─ sketches/                sketch-<slug>.jpg + product-<slug>.jpg pairs
│  │  ├─ video/                   hero-desktop.mp4, hero-mobile.mp4, craft-desktop.mp4 …
│  │  ├─ posters/                 hero-desktop.jpg, hero-mobile.jpg …
│  │  ├─ stock/                   still photos for Bespoke and About
│  │  └─ og/                      og-default.jpg (1200 × 630)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx               fonts, header, footer, floating button, metadata base
│  │  ├─ globals.css              Tailwind import + @theme tokens
│  │  ├─ page.tsx                 Home  /
│  │  ├─ collections/
│  │  │  ├─ page.tsx              /collections
│  │  │  └─ [slug]/page.tsx       /collections/[slug]
│  │  ├─ bespoke/page.tsx         /bespoke
│  │  ├─ about/page.tsx           /about
│  │  ├─ visit/page.tsx           /visit
│  │  ├─ not-found.tsx            brand 404
│  │  ├─ icon.svg, apple-icon.png favicon set
│  │  ├─ opengraph-image.jpg      default share image
│  │  └─ robots.ts                noindex until approved (see 01 Q9)
│  ├─ components/
│  │  ├─ ui/                      Button, TextLink, Chip, Card          (copied to system at freeze)
│  │  ├─ brand/                   Logo                                  (copied to system at freeze)
│  │  ├─ layout/                  Header, PhoneMenu, Footer, FloatingWhatsApp
│  │  ├─ media/                   BackgroundVideo, Reveal, Lightbox
│  │  ├─ home/                    Hero, BrandStatement, SketchToHeirloom, FeaturedStrip,
│  │  │                           JourneyTeaser, VideoBreak, DiamondPanels, ClosingCta
│  │  ├─ collections/             FilterChips, PieceGrid, PieceGallery, RelatedPieces
│  │  ├─ bespoke/                 JourneySteps, Faq
│  │  └─ visit/                   MapEmbed, EnquiryForm
│  ├─ content/
│  │  ├─ pieces.ts                every piece (typed, see 04)
│  │  ├─ copy.ts                  page copy: statements, steps, FAQ, About text
│  │  └─ media.ts                 video and poster paths per section
│  ├─ config/
│  │  └─ site.config.ts           WhatsApp, address, hours, Instagram, site URL
│  └─ lib/
│     ├─ fonts.ts                 next/font setup
│     ├─ whatsapp.ts              buildWhatsAppLink + message builders (see 05)
│     ├─ pieces.ts                getWebsitePieces, getPieceBySlug, getRelated, getFeatured
│     ├─ format.ts                Indian phone and date formatting
│     └─ motion.ts                shared variants, useReducedMotion helpers
├─ tests/                         Playwright smoke tests
├─ next.config.ts
├─ playwright.config.ts
└─ package.json
```

## 3. Rendering

| Route | Mode | Notes |
|---|---|---|
| `/`, `/collections`, `/bespoke`, `/about`, `/visit` | Static (SSG) | Server components by default |
| `/collections/[slug]` | Static via `generateStaticParams` | Only `websiteAllowed` pieces; `export const dynamicParams = false` so any other slug is a 404 |
| `not-found` | Static | |

```ts
// src/app/collections/[slug]/page.tsx (shape only)
export const dynamicParams = false;
export function generateStaticParams() {
  return getWebsitePieces().map((p) => ({ slug: p.slug }));
}
```

Client components (`'use client'`) only where needed: Header (scroll state), PhoneMenu, FloatingWhatsApp (hide state), BackgroundVideo, Reveal, SketchToHeirloom, FeaturedStrip, FilterChips, Lightbox, EnquiryForm, the Lenis provider. Pages stay server components and pass data down.

Collections filter state lives in the URL (`?filter=sets`) using `useSearchParams`, wrapped in `<Suspense>` so the page still builds statically.

No randomness at render time (featured order, "You may also like") so server and client HTML match.

## 4. Image pipeline

```text
PDF page ──pdftoppm 300 dpi──> raw JPG ──trim margins──> resize long side 2400 px, q85
  ──> public/media/catalogue/catalogue-NN.jpg ──next/image──> AVIF / WebP at the needed width
```

- Source files in `public/media` are high-quality JPG (long side 2000 to 2400 px, under 1 MB each). `next/image` creates AVIF and WebP at request time and Vercel caches them.
- `next.config.ts`: `images: { formats: ['image/avif', 'image/webp'], qualities: [75, 85] }` (add `qualities` only if the installed Next.js version supports it).
- Always pass `sizes`. Typical values:
  - Collections tile: `(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw`
  - Piece main photo: `(min-width: 1024px) 60vw, 100vw`
  - Full-bleed: `100vw`
- `priority` (or `preload` in newer versions) only on the first visible image of a page (hero poster, piece main photo).
- Width and height come from the `Piece` data so there is no layout shift.
- Commands for preparing images: [09-setup.md](09-setup.md#asset-preparation).

## 5. Video pipeline

| File | Spec |
|---|---|
| `<name>-desktop.mp4` | 1920 × 1080, H.264, no audio, 8 to 20 s, smooth loop, under 4 MB, `+faststart` |
| `<name>-mobile.mp4` | 720 × 1280 portrait crop, H.264, no audio, under 2 MB |
| `posters/<name>-desktop.jpg`, `<name>-mobile.jpg` | First frame of each file |

`BackgroundVideo` behaviour:

1. Server renders the poster with `next/image` (`priority` for the hero), full bleed, plus an empty `<video muted loop playsInline autoPlay preload="none">`.
2. On the client, if reduce-motion is on, stop here: the poster stays.
3. Otherwise pick the file with `matchMedia('(max-width: 767px)')`, set `src`, call `play()`.
4. When the `playing` event fires, fade the video in over the poster (0.8 s). If `play()` is rejected (low-power mode), keep the poster. No error is shown.
5. The video break section only loads its file when it is within one screen of the viewport (`IntersectionObserver`).

`muted` and `playsInline` must be present in the rendered HTML for iPhone autoplay ([15](15-debugging.md)).

## 6. Sketch to Heirloom

The most important section. Two different implementations, switched at 1024 px.

### Laptop (`lg` and up, not reduce-motion): pinned scroll

- Outer section height `300svh` (one screen per design). Inner stage `position: sticky; top: 0; height: 100svh`. CSS sticky is used rather than JS pinning so it works with Lenis.
- `useScroll({ target: sectionRef, offset: ['start start', 'end end'] })` gives progress 0 to 1, split into three segments.
- In each segment: the sketch is shown; from 15% to 75% of the segment the product photo is revealed over it with `clip-path: inset(0 0 0 X%)` moving right to left plus a slight opacity dissolve; the design name fades and rises at 70%; at 100% the next sketch cross-fades in.
- A thin gold progress line and "01 / 03" counter at the side.
- Images: both images of a pair are the same aspect ratio and size so the wipe lines up. Sketch on paper white inside a framed panel; product on black.

### Phone and tablet (below `lg`): drag slider

- Horizontal scroll-snap row of cards (one design per card, `scroll-snap-type: x mandatory`), with dots under it.
- Each card: product image under, sketch over, sketch clipped by `clip-path: inset(0 X% 0 0)`; a vertical gold line with a 44 px round handle.
- Dragging uses pointer events on the handle and image area with `touch-action: pan-y`, so vertical page scrolling still works and only horizontal drags move the slider.
- A visually hidden `<input type="range">` mirrors the position for keyboard and screen readers.
- Starts at 50%. On first view, the handle eases from 50% to 35% and back once as a hint (skipped for reduce-motion).
- Design name and "Sketch" / "Finished piece" labels on each card.

### Reduce-motion on laptop

Three pairs shown side by side, sketch above product, no pinning.

```text
                         Sketch to Heirloom
            ┌──────────────────────┴──────────────────────┐
     width >= 1024 px                                width < 1024 px
     and motion allowed                              (or any touch layout)
            │                                              │
  section 300svh, sticky stage                 scroll-snap cards, 1 per design
  scroll progress 0 → 1                        before/after slider per card
  ├─ 0.00–0.33 design 1 wipe + name            pointer drag, touch-action: pan-y
  ├─ 0.33–0.66 design 2 wipe + name            hidden range input for a11y
  └─ 0.66–1.00 design 3 wipe + name
            │
     reduce-motion → static pairs grid
```

## 7. Smooth scroll and motion

- `LenisProvider` (client) mounts Lenis only when `(pointer: fine)` and width is 1024 px or more and reduce-motion is off.
- Lenis is stopped while the phone menu or lightbox is open.
- `Reveal` wraps sections: Motion `whileInView`, `viewport={{ once: true, amount: 0.2 }}`, variants from `lib/motion.ts`, returns children unchanged under reduce-motion.

## 8. System overview

```text
            ┌───────────────────── Vercel (static) ─────────────────────┐
 Visitor ──>│  Next.js pages (HTML at build)   /_next/image (AVIF/WebP) │
 (phone /   │  public/media (video, posters)    favicon, OG images      │
  laptop)   └───────────────┬────────────────────────────┬──────────────┘
                            │ taps Enquire               │ Visit Us map
                            v                            v
                   wa.me/<number>?text=…        Google Maps iframe
                   (WhatsApp app / Web)         (keyless embed URL)

 Build time:  src/content/pieces.ts + src/config/site.config.ts
              ──> generateStaticParams ──> static HTML per page
```

## 9. Things that are deliberately absent

API routes, server actions, middleware, cookies, local storage for state, analytics, CMS, i18n. If a feature seems to need one of these, ask first ([06](06-agents.md)).
