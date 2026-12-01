# Design Language

Project: Arena Jewels website demo · Owner: Neeraj · Status: Draft · Updated: 1 Dec 2026

This document is the single source of the Arena Jewels design language: tokens, type, spacing, components, motion, logo and imagery. At design freeze, the system project (`arena-jewels-system`) copies these values and the core component files exactly, so every value here must be final and precise.

## 1. Principles

1. Ivory, gold and black. Nothing else bright.
2. Large photos, empty space, very few words.
3. Slow and calm. Motion is gentle, never bouncy.
4. Phone first. Design at 390 px, then widen.
5. Readable before decorative. Gold text must pass contrast or it is not text.

## 2. Colour tokens

Defined once as CSS variables in `src/app/globals.css` (Tailwind v4 `@theme`, so each also becomes a utility such as `bg-ivory`, `text-gold`).

```css
@theme {
  --color-ivory:      #F5EFE6; /* main background */
  --color-ivory-soft: #FBF8F3; /* cards, alternate sections, phone menu */
  --color-gold:       #A57C3B; /* accents, buttons, lines, large gold text */
  --color-gold-light: #C9A66B; /* highlights, hover, lines on ivory, text on black only */
  --color-black:      #0E0E0E; /* text, photo sections, footer */
  --color-grey:       #6B6560; /* secondary text */
}
```

### Contrast (WCAG 2.1, measured)

| Foreground on background | Ratio | Allowed use |
|---|---|---|
| Black on ivory | 16.8 : 1 | All text |
| Grey on ivory | 5.0 : 1 | Secondary text, captions (14 px and up) |
| Gold on ivory | 3.3 : 1 | Text 24 px and larger only (headings, numbers, code labels at 24 px); icons; lines |
| Gold-light on ivory | 2.0 : 1 | Lines and decorations only. **Never text** |
| Ivory on black | 16.8 : 1 | All text |
| Gold on black | 5.1 : 1 | Text of any size |
| Gold-light on black | 8.4 : 1 | Text of any size; hover state on black |
| Black on gold | 5.1 : 1 | Primary button label |
| Ivory on gold | 3.3 : 1 | Icons only (floating WhatsApp button) |

### Usage rules

- `gold-light` is never used for text on ivory or ivory-soft.
- Small text (below 24 px) is black or grey on light backgrounds, ivory or gold on black.
- Hero text over video is ivory, always over the bottom gradient (section 9).
- No other colours on the website. (The system may add red and green for warnings and success only.)
- Selection colour: `gold-light` background with black text.
- Focus ring: 2 px `gold` outline with 3 px offset on light backgrounds; 2 px `gold-light` on black.

Proposed, decide before freeze: if the team prefers ivory labels on gold buttons, add `--color-gold-deep: #8A6530` (4.6 : 1 with ivory text) and use it as the button background. Until then the primary button uses a black label on gold.

## 3. Typography

Loaded with `next/font/google` in `src/app/layout.tsx`, self-hosted at build time (no runtime request to Google).

```ts
import { Cormorant_Garamond, Inter } from 'next/font/google';

export const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const sans = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});
```

```css
@theme {
  --font-serif: var(--font-cormorant), 'Times New Roman', serif;
  --font-sans:  var(--font-inter), system-ui, sans-serif;
}
```

- Serif (Cormorant Garamond): headings, brand statement, piece names, large numbers, phone menu links.
- Sans (Inter): body, buttons, chips, labels, form fields, footer.
- Minimum text size on phones: 14 px. Body is 16 px.

### Type scale

Phone values apply at 360 to 430 px; desktop values at 1280 px and up; between them, use the `clamp()` shown.

| Token | Font / weight | Phone | Desktop | clamp() | Line height | Tracking |
|---|---|---|---|---|---|---|
| `display` | Serif 400 | 44 px | 88 px | `clamp(2.75rem, 1.6rem + 4.9vw, 5.5rem)` | 1.05 | -0.01em |
| `h1` | Serif 400 | 38 px | 64 px | `clamp(2.375rem, 1.7rem + 2.9vw, 4rem)` | 1.1 | -0.01em |
| `h2` | Serif 400 | 32 px | 48 px | `clamp(2rem, 1.6rem + 1.7vw, 3rem)` | 1.15 | 0 |
| `h3` | Serif 500 | 24 px | 32 px | `clamp(1.5rem, 1.3rem + 0.85vw, 2rem)` | 1.2 | 0 |
| `statement` | Serif 400 italic optional | 28 px | 52 px | `clamp(1.75rem, 1.15rem + 2.6vw, 3.25rem)` | 1.25 | 0 |
| `lead` | Sans 400 | 18 px | 20 px | `clamp(1.125rem, 1.07rem + 0.25vw, 1.25rem)` | 1.6 | 0 |
| `body` | Sans 400 | 16 px | 17 px | `clamp(1rem, 0.98rem + 0.1vw, 1.0625rem)` | 1.65 | 0 |
| `small` | Sans 400 | 14 px | 14 px | `0.875rem` | 1.5 | 0.01em |
| `eyebrow` | Sans 500, uppercase | 14 px | 14 px | `0.875rem` | 1.4 | 0.18em |
| `button` | Sans 500, uppercase | 14 px | 15 px | `clamp(0.875rem, 0.86rem + 0.1vw, 0.9375rem)` | 1 | 0.14em |
| `code` (piece code) | Sans 500, uppercase | 14 px | 14 px | `0.875rem` | 1.4 | 0.12em |

Rules: maximum line length 34em for body, 20em for statements. Headings are sentence case. Never all-caps serif except the logo.

## 4. Spacing

4 px base. Tailwind v4 uses `--spacing: 0.25rem`, so `p-4` = 16 px.

| Token | px | Typical use |
|---|---|---|
| `space-1` | 4 | Icon to label |
| `space-2` | 8 | Chip gap |
| `space-3` | 12 | Label to field |
| `space-4` | 16 | Phone side gutter minimum, card padding |
| `space-6` | 24 | Paragraph gap, phone gutter (default) |
| `space-8` | 32 | Tablet gutter |
| `space-12` | 48 | Block gap within a section |
| `space-16` | 64 | Laptop gutter, phone section padding |
| `space-24` | 96 | Phone section padding (feature sections) |
| `space-32` | 128 | Laptop section padding |
| `space-40` | 160 | Laptop padding around the brand statement |

Layout:
- Page gutter: 24 px phone, 32 px tablet, 64 px laptop, 96 px at 1920.
- Content max width: 1440 px (centred). Text blocks max 720 px.
- Full-bleed media (hero, video break, About image) ignore gutters and max width.

## 5. Radii and shadows

| Token | Value | Use |
|---|---|---|
| `--radius-none` | 0 | Images, video, cards, buttons, inputs (luxury, square) |
| `--radius-pill` | 9999px | Chips |
| `--radius-full` | 50% | Floating WhatsApp button, slider handle |

| Token | Value | Use |
|---|---|---|
| `--shadow-float` | `0 8px 24px rgb(14 14 14 / 0.18)` | Floating WhatsApp button |
| `--shadow-soft` | `0 2px 12px rgb(14 14 14 / 0.06)` | Cards on ivory-soft (mainly system) |
| `--hairline` | `1px solid rgb(165 124 59 / 0.35)` | Solid header bottom border, dividers |

No other shadows. Photos never get shadows or rounded corners.

## 6. Breakpoints

Mobile first. Test widths and code breakpoints are different things.

| Test widths | 360, 390, 430 (phones) · 768, 1024 (tablets) · 1280, 1440, 1920 (laptops and desktops) |
|---|---|

```css
@theme {
  --breakpoint-sm:  24.375rem; /*  390 px, small phone tweaks only */
  --breakpoint-md:  48rem;     /*  768 px, tablet */
  --breakpoint-lg:  64rem;     /* 1024 px, tablet landscape, small laptop; pinned Sketch to Heirloom from here */
  --breakpoint-xl:  80rem;     /* 1280 px, laptop */
  --breakpoint-2xl: 90rem;     /* 1440 px */
  --breakpoint-3xl: 120rem;    /* 1920 px */
}
```

Laptop menu (links in header) appears from `lg`. Below `lg`, the hamburger is used.

## 7. Core components

Every component lists its states. All tap targets are at least 44 px tall on the website (48 px in the system).

### 7.1 Primary button (gold)

| State | Style |
|---|---|
| Default | Background `gold`, label `black`, `button` type, padding 16 px 28 px, min-height 48 px, radius 0 |
| Hover (pointer) | Background `gold-light`, 0.3 s ease |
| Pressed | Background `gold`, scale 0.98 |
| Focus visible | Focus ring (section 2) |
| Disabled | Not used on the website (no disabled actions) |
| On video / black | Same; never outlined-only on video |

Optional leading WhatsApp icon, 18 px, same colour as the label.

### 7.2 Text link

| State | Style |
|---|---|
| Default | `body` or `button` type; `black` on ivory, `ivory` on video/black; 1 px underline in `gold-light`, offset 6 px |
| Hover | Underline grows to full `gold`, 0.4 s |
| Focus visible | Focus ring |
| With arrow | Trailing thin arrow, moves 4 px right on hover |

### 7.3 Chip (collection filters)

| State | Style |
|---|---|
| Default | 1 px `gold` border, `black` text, transparent, `small` type 500, height 40 px, padding 0 18 px, radius pill |
| Hover | Background `ivory-soft` |
| Selected | Background `black`, text `ivory`, border `black` |
| Focus visible | Focus ring |

Chip row scrolls sideways inside its own container on phones (never the page), with a 24 px fade on the right edge.

### 7.4 Card (piece tile)

| State | Style |
|---|---|
| Default | Photo only (black background photos), aspect 4:5 (tall) or 1:1 (square); name in serif `h3` (phone 20 px) under the photo; one line or code in `small` grey |
| Loading | `ivory-soft` block at the final size, photo fades in over 0.8 s |
| Hover (laptop) | Photo scales to 1.04 over 1.2 s; name overlay fades in on the photo bottom with a gradient |
| Pressed (touch) | Opacity 0.9 |
| Focus visible | Focus ring around the photo |

### 7.5 Header

| State | Style |
|---|---|
| Transparent (Home hero only) | No background, ivory logo and links, ivory hamburger; height 72 px phone / 88 px laptop |
| Solid | `ivory` background at 96% with backdrop blur 8 px, black links, gold logo, bottom hairline; height 60 px phone / 72 px laptop |
| Transition | Background, colour and height animate over 0.6 s with `--ease-luxe` |
| Phone layout | Hamburger left, logo centred, equal-width empty slot right |
| Laptop layout | Logo left, links right, then "Enquire" primary button |
| Active link | 1 px `gold` underline |

### 7.6 Phone menu

| State | Style |
|---|---|
| Closed | Not in the accessibility tree |
| Open | Full-screen `ivory-soft`; close icon top left in the hamburger's place; links in serif 36 px, 16 px apart, staggered fade and rise; WhatsApp primary button; address in `small` grey at the bottom, above the safe-area inset |
| Open / close transition | Fade 0.6 s; links rise 16 px with 0.08 s stagger |
| Scroll | Page scroll locked; scroll position restored exactly on close |

### 7.7 Floating WhatsApp button

| State | Style |
|---|---|
| Default | 56 px circle, `gold` background, ivory WhatsApp icon 26 px, `--shadow-float`; fixed at right 16 px, bottom `calc(16px + env(safe-area-inset-bottom))` |
| Hover | Background `gold-light`, icon `black` |
| Pressed | Scale 0.96 |
| Enter | Fades in 0.6 s after first paint |
| Hidden | While the phone menu or full-screen photo viewer is open |
| Label | `aria-label="Chat with Arena Jewels on WhatsApp"` |

### 7.8 Footer

| Element | Style |
|---|---|
| Background | `black` |
| Logo | Gold colourway, 160 px wide phone / 200 px laptop |
| Links | `ivory`, `body`; hover `gold-light` |
| Address | `ivory` at 80% opacity, `small` |
| Icons | WhatsApp and Instagram, 24 px, `gold-light`, 44 px tap area |
| Bottom line | "© 2026 Arena Jewels" left; "Crafted by OnShore Labs" right (stacked on phones); `small` type in `ivory` at 60% opacity (`grey` is too dark on black) |
| Bottom padding | Extra `env(safe-area-inset-bottom)` + 72 px on phones so the floating button never covers text |

### 7.9 Other website components (not copied to the system)

Before/after slider, pinned sketch reveal, featured strip, FAQ disclosure, full-screen photo viewer, video background, reveal wrapper. Their behaviour is in [03-architecture.md](03-architecture.md).

## 8. Motion

```css
@theme {
  --ease-luxe:   cubic-bezier(0.22, 1, 0.36, 1);   /* reveals, header, menus */
  --ease-inout:  cubic-bezier(0.65, 0, 0.35, 1);   /* wipes, slides */
  --duration-1:  0.6s;  /* header, buttons, menu fade */
  --duration-2:  0.8s;  /* image fade-in, card hover name */
  --duration-3:  1s;    /* section fade and rise */
  --duration-4:  1.2s;  /* hero text, statement lines, photo zoom */
}
```

| Pattern | Spec |
|---|---|
| Fade and rise | Opacity 0 to 1, translateY 24 px to 0, `--duration-3`, `--ease-luxe`, triggers once when 20% of the element is in view |
| Stagger | 0.08 s between children; 0.12 s between statement lines or words |
| Hero entrance | Headline lines rise 32 px over 1.2 s; line, buttons follow at 0.2 s steps |
| Scroll cue | Thin 40 px gold line with a dot travelling down, 2 s loop |
| Image load | Fade 0 to 1 over 0.8 s |
| Smooth scroll | Lenis on laptop only (`(pointer: fine)` and width 1024 px and up), lerp 0.1; native scroll on touch |
| Never | Bounce, spring overshoot, durations under 0.3 s for reveals, parallax that moves text, autoplaying carousels |

### Reduce motion (`prefers-reduced-motion: reduce`)

- Videos are not loaded. Their poster images show instead.
- No fade-and-rise, no stagger, no word-by-word text: content is visible immediately.
- Lenis is not started.
- Sketch to Heirloom (laptop) shows the three sketch and product pairs side by side, unpinned. The phone slider still works because the visitor drives it.
- Scroll cue is static. Hover zoom is removed. Opacity transitions up to 0.2 s are allowed.

## 9. Video and gradient treatment

- Full bleed, `object-fit: cover`, no borders, margins or radius, height `100svh` for the hero.
- Readability gradient over the bottom half: `linear-gradient(to top, rgb(14 14 14 / 0.72) 0%, rgb(14 14 14 / 0.35) 45%, rgb(14 14 14 / 0) 60%)`.
- Top gradient under the transparent header: `linear-gradient(to bottom, rgb(14 14 14 / 0.35), transparent 120px)`.

## 10. Logo

The photographed logo must never be used as the logo. Rebuild it as SVG until the original file arrives.

### Anatomy (from the reference photo)

| Part | Spec |
|---|---|
| "ARENA" | High-contrast serif capitals (closest free match: Cormorant Garamond 500 or Bodoni Moda), tight tracking |
| Swash | A thin curved stroke that starts as a tail left of the first "A", sweeps up through the "A" and under the "R", with a small round diamond set on the left end |
| Sparkle | A four-point star with a small round diamond at the right end of the crossbar of the last "A" |
| "JEWELS" | Small capitals in the same serif, letter-spacing about 0.6em, centred under "ARENA" |
| Rules | A thin horizontal line on each side of "JEWELS", each ending in a tiny four-point star at the outer end |
| Proportions | "JEWELS" cap height about 28% of "ARENA" cap height; total width about 1.75 times height (horizontal lockup) |

### Files

All text converted to outlines (paths). Transparent background. Flat single colour (no gradients or bevel; the photo's metallic effect is a print finish).

| File | Fill | Use |
|---|---|---|
| `public/brand/logo-gold.svg` | `#A57C3B` | Solid header, footer, OG images |
| `public/brand/logo-black.svg` | `#0E0E0E` | Print, light backgrounds where gold is too weak |
| `public/brand/logo-ivory.svg` | `#F5EFE6` | Over video (transparent header), black sections |
| `public/brand/mark-gold.svg` | `#A57C3B` | Square mark: the "A" with sparkle, for favicon and app icons |

Rules: minimum width 120 px on screen; clear space on all sides equal to the height of "JEWELS"; never stretched, recoloured beyond the three colourways, outlined or placed on a busy photo without the gradient. Favicon set: `src/app/icon.svg` (mark) plus `src/app/apple-icon.png` 180 × 180 (gold mark on black).

## 11. Imagery

| Rule | Detail |
|---|---|
| Catalogue photos | Black velvet busts. Crop margins, resize, compress only. Never edit, recolour or AI-modify |
| Banned pages | Catalogue pages 6, 7, 10, 18 never appear on the website |
| Sketch pairs | Sketch keeps its white paper background; product image on black, studio light, matching the catalogue |
| Stock video and photos | Slow macro diamonds, gold poured or polished, craftsman's hands at the bench, designer sketching, light on silk or velvet. No logos, no faces looking at camera, no cheap bling |
| Crops in tiles | Tall 4:5 and square 1:1; set `objectPosition` per image so the piece is never cut |
| Backgrounds | Photo tiles sit on ivory; photo-heavy sections may go black |
| Alt text | Describes the piece plainly ("Rivière necklace with pear-shaped diamonds on a black bust") |

## 12. Voice in the interface

- Buttons: "Begin your piece", "Enquire", "Enquire on WhatsApp", "Explore the collection", "View all pieces".
- No exclamation marks, no emojis, no sales words.
- Sentence case everywhere except eyebrows, buttons and codes (uppercase via CSS, written in sentence case in the source).

## Design freeze checklist

Everything below must be final, reviewed by Neeraj and Aditya, and tagged in git (`design-freeze-v1`) before the system copies it.

- [ ] Six colour tokens final (any shade adjustment recorded here with the reason); decision on `--color-gold-deep` made.
- [ ] Contrast table re-measured after any change.
- [ ] Fonts, weights and styles final; `next/font` config copied as-is.
- [ ] Type scale (phone and desktop values and clamps) final.
- [ ] Spacing, radii, shadows, hairline final.
- [ ] Breakpoints final.
- [ ] Easing and duration tokens final; reduce-motion rules final.
- [ ] Logo SVGs (gold, black, ivory, mark) final, outlined, optimised (SVGO), and checked at 120 px.
- [ ] Favicon and apple icon exported.
- [ ] Core components built, with every state above working: primary button, text link, chip, card, header (both states), phone menu, floating WhatsApp button, footer.
- [ ] `globals.css` `@theme` block contains every token and nothing undocumented.
- [ ] Names register ([04](04-database.md#names-register)) final, so the system uses the same names and codes.
- [ ] Handoff note lists the exact files copied: `src/app/globals.css` (tokens section), `src/lib/fonts.ts`, `src/components/ui/Button.tsx`, `TextLink.tsx`, `Chip.tsx`, `Card.tsx`, `src/components/brand/Logo.tsx`, `public/brand/*`.
- [ ] After freeze, any token change is made in both repos in the same week and noted in both PR descriptions.
