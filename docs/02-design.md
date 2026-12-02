# Design Language

Project: Arena Jewels website demo · Owner: Neeraj · Status: Draft for approval (replaces v1) · Updated: 2 Dec 2026

> **2 Dec 2026 direction change:** type is now Rozha One (display) + Manrope (text), and motion is expanded (catalogue reel, Lenis on desktop, word and image reveals, marquee). Section 3 and 8 values below still describe the 1 Dec spec; the live values are in `src/lib/fonts.ts` and `src/app/globals.css`, and the reasoning is in `DESIGN.md` → "Direction change". Re-measure and rewrite §3 and §8 before design freeze.

This document is the single source of the Arena Jewels design language: tokens, type, spacing, components, motion, logo and imagery. At design freeze, the system project (`arena-jewels-system`) copies these values and the core component files exactly, so every value here must be final and precise. The concept and its reasoning are in `DESIGN.md` at the repo root; this file holds the values.

Concept: **the design sheet, and the butter paper laid over it.** Paper surface, graphite text, gold pencil for action, velvet plates for the catalogue photographs, pencil centre lines and the designer's approval tick as the structural devices.

## 1. Principles

1. The drawing comes first. Paper is the page; a piece is shown as sketch, then finished.
2. Velvet only where a piece is photographed. Everything else is paper.
3. Pencil colours mark stones and actions, never decorate.
4. Phone first. Design at 390 px, then widen.
5. Readable before decorative. A colour that fails contrast is a mark, not text.

## 2. Colour tokens

Defined once as CSS variables in `src/app/globals.css` (Tailwind v4 `@theme`, so each also becomes a utility such as `bg-paper`, `text-ochre`). OKLCH is the source; hex is for the system and print.

```css
@theme {
  --color-paper:           oklch(97.2% 0.008 85);  /* #F8F5F0 page surface */
  --color-tracing:         oklch(94.5% 0.010 85);  /* #F0ECE5 butter paper, inputs, menu */
  --color-graphite:        oklch(27% 0.008 70);    /* #292622 text */
  --color-graphite-soft:   oklch(47% 0.010 70);    /* #5F5A55 secondary text, codes */
  --color-rule:            oklch(82% 0.008 75);    /* #C7C3BE centre lines, hairlines */
  --color-ochre:           oklch(52% 0.095 75);    /* #89601F gold pencil: logo, buttons, links, tick */
  --color-ochre-deep:      oklch(46% 0.09 75);     /* #765217 button hover */
  --color-ochre-light:     oklch(80% 0.10 82);     /* #DEB870 gold on velvet */
  --color-velvet:          oklch(16% 0.012 300);   /* #0E0C12 photo plates, hero film, footer */
  --color-paper-on-velvet: oklch(93% 0.008 85);    /* #EAE7E2 text on velvet */
  --color-aqua:            oklch(62% 0.08 215);    /* #4592A4 stone mark: diamond, aquamarine */
  --color-rose:            oklch(60% 0.09 10);     /* #AF6974 stone mark: rose gold, pink pavé */
  --color-peridot:         oklch(60% 0.13 128);    /* #698E2F stone mark: peridot */
}
```

### Contrast (WCAG 2.1, measured with `brand-site/scripts/contrast.py`)

| Foreground on background | Ratio | Allowed use |
|---|---|---|
| Graphite on paper | 13.91 : 1 | All text |
| Graphite on tracing | 12.84 : 1 | All text |
| Graphite-soft on paper | 6.30 : 1 | Secondary text, codes, captions |
| Graphite-soft on tracing | 5.82 : 1 | Secondary text, placeholders |
| Ochre on paper | 5.16 : 1 | Text of any size, links, ticks |
| Paper on ochre | 5.16 : 1 | Primary button label |
| Ochre on tracing | 4.77 : 1 | Text of any size |
| Paper-on-velvet on velvet | 15.82 : 1 | All text on velvet |
| Paper-on-velvet at 72% on velvet | 11.67 : 1 | Secondary text on velvet |
| Ochre-light on velvet | 10.34 : 1 | Text and icons on velvet |
| Velvet on ochre-light | 10.34 : 1 | Primary button label on velvet |
| Aqua / rose / peridot on paper | 3.26 / 3.81 / 3.50 : 1 | Marks and 3 px+ lines only. **Never text** |
| Rule on paper | 1.61 : 1 | Decorative centre lines only. **Never text or input borders** |

### Usage rules

- Text is graphite, graphite-soft or ochre on paper and tracing; paper-on-velvet or ochre-light on velvet. Nothing else.
- Stone pencils appear only as small marks beside a stone the sketch shows (aqua dot beside a diamond note), together under 5% of a screen.
- Input borders use graphite-soft (not rule) so fields stay visible.
- Selection colour: tracing background with graphite text.
- Focus ring: 2 px ochre outline, 3 px offset on paper; 2 px ochre-light on velvet.
- No gradients except the hero film scrim (section 9).

## 3. Typography

Loaded with `next/font/google` in `src/lib/fonts.ts`, self-hosted at build time.

```ts
import { Alegreya, Alegreya_Sans } from 'next/font/google';

export const serif = Alegreya({
  subsets: ['latin'],
  weight: 'variable',          // 400 to 900
  style: ['normal', 'italic'],
  variable: '--font-alegreya',
  display: 'swap',
});

export const sans = Alegreya_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-alegreya-sans',
  display: 'swap',
});
```

```css
@theme {
  --font-serif: var(--font-alegreya), 'Georgia', serif;
  --font-sans:  var(--font-alegreya-sans), system-ui, sans-serif;
}
```

- Serif (Alegreya): headings, brand statement, piece names, margin notes (italic), phone menu links.
- Sans (Alegreya Sans): body, buttons, chips, codes, sheet labels, form fields, footer.
- Minimum text size on phones: 15 px. Body is 17 px.
- Why: one pen-drawn superfamily, like the designer's hand. Rejected: Cormorant Garamond, Inter (v1, impeccable reject list), Montserrat pairing (ui-ux-pro-max), Bodoni Moda (competes with the logo).

### Type scale

Phone values at 360 to 430 px; desktop at 1280 px and up; between them, the `clamp()`.

| Token | Font / weight | Phone | Desktop | clamp() | Line height | Tracking |
|---|---|---|---|---|---|---|
| `display` | Serif 500 | 44 px | 88 px | `clamp(2.75rem, 1.6rem + 4.9vw, 5.5rem)` | 1.04 | -0.015em |
| `h1` | Serif 500 | 38 px | 64 px | `clamp(2.375rem, 1.7rem + 2.9vw, 4rem)` | 1.08 | -0.01em |
| `h2` | Serif 500 | 32 px | 52 px | `clamp(2rem, 1.55rem + 1.9vw, 3.25rem)` | 1.1 | -0.005em |
| `h3` | Serif 600 | 22 px | 30 px | `clamp(1.375rem, 1.2rem + 0.8vw, 1.875rem)` | 1.2 | 0 |
| `statement` | Serif 400 | 28 px | 52 px | `clamp(1.75rem, 1.15rem + 2.6vw, 3.25rem)` | 1.22 | -0.005em |
| `note` | Serif 400 italic | 17 px | 19 px | `clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem)` | 1.4 | 0 |
| `lead` | Sans 400 | 19 px | 21 px | `clamp(1.1875rem, 1.13rem + 0.25vw, 1.3125rem)` | 1.55 | 0 |
| `body` | Sans 400 | 17 px | 18 px | `clamp(1.0625rem, 1.04rem + 0.1vw, 1.125rem)` | 1.6 | 0 |
| `small` | Sans 400 | 15 px | 15 px | `0.9375rem` | 1.5 | 0.005em |
| `label` | Sans 500, all-small-caps, tabular | 15 px | 15 px | `0.9375rem` | 1.3 | 0.08em |
| `button` | Sans 500 | 16 px | 17 px | `clamp(1rem, 0.98rem + 0.1vw, 1.0625rem)` | 1 | 0.01em |
| `code` (piece code) | Sans 500, all-small-caps, tabular | 15 px | 15 px | `0.9375rem` | 1.3 | 0.08em |

Rules: body max 34em, statements max 18em. Headings and buttons sentence case. Labels and codes use `font-variant-caps: all-small-caps`, never uppercase transforms. No all-caps serif except the logo.

## 4. Spacing

4 px base. Tailwind v4 `--spacing: 0.25rem`.

| Token | px | Typical use |
|---|---|---|
| `space-1` | 4 | Tick to label |
| `space-2` | 8 | Name to code |
| `space-3` | 12 | Label to field |
| `space-4` | 16 | Phone gutter, plate to caption |
| `space-6` | 24 | Paragraph gap; centre line stops 24 px short of content |
| `space-8` | 32 | Tablet gutter |
| `space-12` | 48 | Block gap within a sheet |
| `space-16` | 64 | Laptop gutter |
| `space-20` | 80 | Phone sheet padding |
| `space-24` | 96 | Phone sheet padding (feature sheets) |
| `space-32` | 128 | Laptop sheet padding |
| `space-40` | 160 | Laptop padding around the brand statement |

Layout:
- Page gutter: 16 px phone, 32 px tablet, 64 px laptop, 96 px at 1920.
- Content max width 1440 px; text blocks max 680 px.
- Full-bleed: hero film, video break, About image. Plates follow the grid.
- Each sheet places its focal point on column 5 or column 7 (12-column grid), alternating down the page.

## 5. Radii and shadows

| Token | Value | Use |
|---|---|---|
| `--radius-none` | 0 | Plates, photos, video, sheets |
| `--radius-paper` | 2px | Buttons, inputs, the butter-paper overlay corners |
| `--radius-full` | 50% | Floating WhatsApp button, reveal handle |

| Token | Value | Use |
|---|---|---|
| `--shadow-float` | `0 6px 20px oklch(16% 0.012 300 / 0.22)` | Floating WhatsApp button only |
| `--hairline` | `1px solid var(--color-rule)` | Header bottom, dividers |
| `--centre-line` | `1px solid var(--color-rule)` | Sheet centre lines |

No other shadows. Photos never get shadows, borders or rounded corners.

## 6. Breakpoints

Unchanged from v1. Test widths: 360, 390, 430 · 768, 1024 · 1280, 1440, 1920.

```css
@theme {
  --breakpoint-sm:  24.375rem; /*  390 px */
  --breakpoint-md:  48rem;     /*  768 px */
  --breakpoint-lg:  64rem;     /* 1024 px: laptop menu; scroll-scrubbed reveal from here */
  --breakpoint-xl:  80rem;     /* 1280 px */
  --breakpoint-2xl: 90rem;     /* 1440 px */
  --breakpoint-3xl: 120rem;    /* 1920 px */
}
```

## 7. Core components

All tap targets at least 44 px (48 px in the system).

### 7.1 Primary button (ochre)

| State | Style |
|---|---|
| Default | Background `ochre`, label `paper`, `button` type, padding 0 28 px, min-height 52 px, radius 2 px |
| Hover | Background `ochre-deep`, 0.25 s |
| Pressed | Scale 0.98 |
| Focus visible | Focus ring (section 2) |
| On velvet | Background `ochre-light`, label `velvet`; hover `paper-on-velvet` |
| Disabled | Not used |

Optional leading WhatsApp icon 18 px, label colour.

### 7.2 Text link

| State | Style |
|---|---|
| Default | `graphite` on paper, `paper-on-velvet` on velvet; 1 px `ochre` underline at 40% length, offset 5 px |
| Hover | Underline draws to full length, 0.35 s, left to right |
| Focus visible | Focus ring |
| With arrow | Trailing pencil arrow, moves 4 px right on hover |

### 7.3 Chip (collection filters)

| State | Style |
|---|---|
| Default | No fill, no border; `label` type `graphite-soft`; height 44 px; padding 0 12 px |
| Hover | Text `graphite` |
| Selected | Text `graphite`; ochre tick (14 px) drawn before the label; `aria-pressed="true"` |
| Focus visible | Focus ring |

Chip row scrolls sideways in its own container on phones (never the page), 24 px paper fade on the right edge.

### 7.4 Card (velvet plate)

| State | Style |
|---|---|
| Default | Catalogue photo on its own velvet, radius 0; aspect 4:5 or 1:1 by sheet layout, never a uniform grid of one size; under it name in `h3` and code in `code` type `graphite-soft` |
| Loading | `velvet` block at final size, photo fades in 0.6 s |
| Hover (laptop) | Photo scales to 1.03 over 0.9 s; a 1 px `rule` centre line crosses the plate |
| Pressed (touch) | Opacity 0.9 |
| Focus visible | Focus ring around the plate |

### 7.5 Header

| State | Style |
|---|---|
| Over hero film (Home only) | No background, `paper-on-velvet` logo colourway and links; 72 px phone / 88 px laptop |
| Solid | `paper` background (opaque, **no backdrop blur**), `graphite` links, ochre logo, `--hairline` bottom; 60 px / 72 px |
| Transition | Background, colour, height over 0.4 s, `--ease-pencil`, within the first 40 px of scroll |
| Phone layout | Hamburger left, logo centred, empty slot right |
| Laptop layout | Logo left, links right, then "Enquire" primary button |
| Active link | Ochre tick under the link (not an underline) |

### 7.6 Phone menu

| State | Style |
|---|---|
| Closed | Not in the accessibility tree |
| Open | Full-screen `tracing`; close icon in the hamburger's place; links in serif 36 px, 16 px apart; a vertical centre line on the left of the links; WhatsApp primary button; address in `small` `graphite-soft` above the safe-area inset |
| Transition | Fade 0.4 s; links rise 12 px, 0.06 s stagger |
| Scroll | Page scroll locked; position restored exactly on close |

### 7.7 Floating WhatsApp button

| State | Style |
|---|---|
| Default | 56 px circle, `ochre` background, `paper` WhatsApp icon 26 px, `--shadow-float`; right 16 px, bottom `calc(16px + env(safe-area-inset-bottom))` |
| Hover | Background `ochre-deep` |
| Pressed | Scale 0.96 |
| Enter | Fades in 0.6 s after first paint |
| Hidden | While the phone menu or full-screen viewer is open |
| Label | `aria-label="Chat with Arena Jewels on WhatsApp"` |

### 7.8 Footer

| Element | Style |
|---|---|
| Background | `velvet` (the last plate) |
| Logo | Paper-on-velvet colourway, 160 px phone / 200 px laptop |
| Links | `paper-on-velvet`, `body`; hover `ochre-light` |
| Address | `paper-on-velvet` at 72%, `small` |
| Icons | WhatsApp and Instagram 24 px, `ochre-light`, 44 px tap area |
| Bottom line | "© 2026 Arena Jewels" left; "Crafted by OnShore Labs" right (stacked on phones); `small`, `paper-on-velvet` at 72% |
| Bottom padding | `env(safe-area-inset-bottom)` + 72 px on phones |

### 7.9 Other website components (not copied to the system)

| Component | Watermelon source adapted | Notes |
|---|---|---|
| Butter-paper reveal (H3 signature) | `scrub-slider` | Sketch on tracing over the approval render, registered on shared centre lines. Phone: drag the paper edge, one design per swipe card. Laptop: scroll-scrubbed inside a pinned sheet (native scroll, CSS `position: sticky`). Hidden native `input type="range"`, label "Reveal the finished piece", arrows step 10. Tick draws at 100. Ends with "Draw mine" |
| Journey line (H5, Bespoke) | `step-indicator` | One pencil line, five ticks, active label slides |
| Collection filters | `filter-disclosure` | Chip spec 7.3 |
| Featured strip (H4) | `collection-grid-disclosure` (mechanic only) | Six plates of varied aspect on a horizontal track; arrows disable at ends |
| FAQ | `card-split-accordian` over native `details` | Open item splits from neighbours with a pencil rule |
| Visit form | `progressive-input-stack` | Three questions; finished ones become editable strips; submit opens WhatsApp |
| Margin note, tick, centre line | custom SVG | DESIGN.md §4 |

Raw Watermelon sources live in `reference/watermelon/`, excluded from tsconfig and eslint. Each adapted file starts with a provenance comment.

## 8. Motion

```css
@theme {
  --ease-pencil: cubic-bezier(0.22, 1, 0.36, 1);   /* reveals, header, menu */
  --ease-paper:  cubic-bezier(0.65, 0, 0.35, 1);   /* butter-paper settle */
  --duration-1:  0.35s; /* tick draw, link underline */
  --duration-2:  0.6s;  /* image fade, menu */
  --duration-3:  0.8s;  /* centre-line draw, sheet fade */
  --duration-4:  0.9s;  /* hero lines */
}
```

| Pattern | Spec |
|---|---|
| Centre-line draw | SVG `pathLength` 0 to 1, `--duration-3`, once when 25% of the sheet is in view |
| Fade and rise | Opacity 0.001 to 1, translateY 12 px to 0, `--duration-3`, once; content is server-rendered visible |
| Hero entrance | Headline lines rise 16 px over `--duration-4`, CTAs follow at 0.15 s steps; transform only |
| Tick | Stroke draws over `--duration-1` |
| Butter paper | Follows input with no inertia; on release settles to 0 or 100 in 0.4 s, `--ease-paper`, no overshoot |
| Image load | Fade over `--duration-2` |
| Scroll | Native only. No Lenis, no GSAP, no scroll-jacking |
| Never | Bounce, spring overshoot, parallax that moves text, autoplaying carousels, sparkle effects |

### Reduce motion (`prefers-reduced-motion: reduce`)

- Videos are not loaded; posters show.
- No line drawing, no rises; everything renders final.
- The butter-paper reveal shows sketch and render side by side, tick placed; the range input still works.
- Hover zoom removed. Opacity transitions up to 0.2 s allowed.

## 9. Video and gradient treatment

- Hero film and video break: full bleed, `object-fit: cover`, no borders or radius, hero `100svh`. Footage is velvet-dark by choice (macro of stones, hands at the bench), so it reads as a moving plate.
- The only gradient on the site: bottom scrim `linear-gradient(to top, oklch(16% 0.012 300 / 0.72) 0%, oklch(16% 0.012 300 / 0.3) 45%, transparent 62%)`, plus `linear-gradient(to bottom, oklch(16% 0.012 300 / 0.35), transparent 120px)` under the header.
- Hero headline text is in the HTML at full opacity before JS runs (fixes the v1 `opacity:0` issue).

## 10. Logo

Fixed identity. The photographed logo is never used as the logo; rebuild it as SVG until the original file arrives (PRD Q2). Design around it; never restyle it.

### Anatomy (from the reference photo)

| Part | Spec |
|---|---|
| "ARENA" | High-contrast Didone-style serif capitals with hairline serifs, tight tracking. Trace from the photo; Bodoni Moda is a tracing aid only, never the site's type |
| Swash | Thin curved stroke from a tail left of the first "A", sweeping up through the "A" and under the "R", small round diamond on the left end |
| Sparkle | Four-point star with a small round diamond at the right end of the crossbar of the last "A" |
| "JEWELS" | Small capitals in the same serif, letter-spacing about 0.6em, centred under "ARENA" |
| Rules | Thin horizontal line each side of "JEWELS", each ending in a tiny four-point star |
| Proportions | "JEWELS" cap height about 28% of "ARENA"; lockup width about 1.75 × height |

### Files

Outlined paths, transparent background, flat single colour (the photo's metallic effect is a print finish).

| File | Fill | Use |
|---|---|---|
| `public/brand/logo-ochre.svg` | `#89601F` (`--color-ochre`) | Solid header, OG images on paper |
| `public/brand/logo-graphite.svg` | `#292622` | Print, single-colour use |
| `public/brand/logo-paper.svg` | `#EAE7E2` (`--color-paper-on-velvet`) | Over the hero film, footer |
| `public/brand/mark-ochre.svg` | `#89601F` | Square mark: the "A" with sparkle; favicon and app icons |

Rules: minimum width 120 px; clear space equal to the height of "JEWELS"; never stretched, recoloured beyond these colourways, or placed on a busy photo without the scrim. Favicon: `src/app/icon.svg` (mark) and `src/app/apple-icon.png` 180 × 180 (ochre-light mark on velvet).

## 11. Imagery

| Rule | Detail |
|---|---|
| Catalogue photos | Velvet bust photos are the plates. Crop margins, resize, compress only. Never edit, recolour or AI-modify |
| Banned pages | Catalogue pages 6, 7, 10, 18 never appear on the website, in `public/`, or in this repo |
| Sketches | Scanned paper kept as is: centre lines, tick, notes, paper tone. Never cleaned up or recoloured |
| Approval renders | Three new images made from the sketches (triangle necklace, serpent cuff, geometric earrings), matched to the catalogue (velvet bust, one soft key light). Labelled "Approval render" wherever shown. Until they exist, H3 shows sketches only, never a fake reveal |
| Stock video and photos | Macro stones, gold at the bench, hands drawing, karigars working. Dark, velvet-toned. No faces to camera, no logos, no sparkle overlays. Listed in the licence file, marked `placeholder: true` |
| Crops | 4:5 and 1:1 per sheet layout; `objectPosition` per image so the piece is never cut |
| Alt text | Plain description ("Rivière necklace with pear-shaped diamonds on a black velvet bust") |

## 12. Voice in the interface

- Buttons: "Begin your piece", "Enquire", "Enquire on WhatsApp", "Explore the collection", "View all pieces", "Draw mine".
- Sheet labels: `SHEET 01 · THE HOUSE`, `SHEET 03 · SKETCH TO HEIRLOOM` (label type, small caps).
- Margin notes: two to four words, only what the sketch or the client confirms ("brushed gold", "pear-cut peridot").
- No exclamation marks, emojis, em dashes or sales words. Sentence case except labels and codes.

## Design freeze checklist

Everything below must be final, reviewed by Neeraj and Aditya, and tagged in git (`design-freeze-v2`) before the system copies it.

- [ ] Thirteen colour tokens final (any change recorded here with the reason).
- [ ] Contrast table re-measured after any change.
- [ ] Alegreya and Alegreya Sans weights and styles final; `next/font` config copied as is.
- [ ] Type scale (phone, desktop, clamps) final.
- [ ] Spacing, radii, shadow, hairline and centre line final.
- [ ] Breakpoints final.
- [ ] Easing and duration tokens final; reduce-motion rules final.
- [ ] Logo SVGs (ochre, graphite, paper, mark) final, outlined, SVGO-optimised, checked at 120 px.
- [ ] Favicon and apple icon exported.
- [ ] Core components built with every state above: primary button, text link, chip, velvet plate card, header (both states), phone menu, floating WhatsApp button, footer, tick, centre line.
- [ ] `globals.css` `@theme` block contains every token and nothing undocumented.
- [ ] Names register ([04](04-database.md#names-register)) final.
- [ ] Handoff note lists the exact files copied: `src/app/globals.css` (tokens), `src/lib/fonts.ts`, `src/components/ui/Button.tsx`, `TextLink.tsx`, `Chip.tsx`, `Card.tsx`, `Tick.tsx`, `CentreLine.tsx`, `src/components/brand/Logo.tsx`, `public/brand/*`.
- [ ] After freeze, any token change is made in both repos in the same week and noted in both PR descriptions.
