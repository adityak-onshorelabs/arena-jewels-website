# Design System: Arena Jewels

## 1. Visual Theme & Atmosphere

"The design sheet, and the butter paper laid over it." The site reads like the Arena designer's own drawing sheet: bristol-white paper with faint pencil centre lines crossing where a piece is placed, coloured-pencil notes in the margin, and a tick when the client approves. A sheet of butter paper (jeweller's tracing paper) lies over each drawing; lift it and the finished piece sits underneath, on the same centre lines. The catalogue photographs, all shot on a black velvet bust, appear as **velvet plates** mounted on the sheet: the only dark surfaces, like photographs clipped to a drawing.

Source of the object: `source/Design_Sketches.pdf` (paper, centre-line construction, margin tick, "brushed gold" note), `source/NECKLACE_CATLOUGE.pdf` (velvet bust photography), `source/logo-photo.jpeg` (gold wordmark on paper).

Scene: an Arena owner opening the link on a phone in the Charni Road showroom under warm display lights, and later a client on a phone at home in the evening, wondering what their idea would look like made. Light theme (paper) with velvet plates. No dark mode.

## 2. Color Palette & Roles

Strategy: **Full palette, the pencil box.** Paper is the surface; graphite carries text; ochre (the gold pencil, matched to the logo) is the brand and action colour; three stone pencils (aqua, rose, peridot) appear only as small marks tied to real stones in the sketches, together under 5 percent of any screen. Velvet appears only as photo plates, the hero film and the footer. OKLCH is the source of truth.

| Token | OKLCH | Hex | Role |
|---|---|---|---|
| `--color-paper` | `oklch(97.2% 0.008 85)` | `#F8F5F0` | Page surface: the drawing sheet. Cooler and whiter than v1 ivory |
| `--color-tracing` | `oklch(94.5% 0.010 85)` | `#F0ECE5` | Butter paper: the reveal overlay, inputs, phone menu, wells |
| `--color-graphite` | `oklch(27% 0.008 70)` | `#292622` | All body and heading text. Never pure black |
| `--color-graphite-soft` | `oklch(47% 0.010 70)` | `#5F5A55` | Secondary text, codes, captions |
| `--color-rule` | `oklch(82% 0.008 75)` | `#C7C3BE` | Pencil centre lines, hairlines. Decorative only, never text |
| `--color-ochre` | `oklch(52% 0.095 75)` | `#89601F` | Gold pencil: logo, primary button, links, tick marks, focus ring |
| `--color-ochre-light` | `oklch(80% 0.10 82)` | `#DEB870` | Gold on velvet: text and icons on dark only |
| `--color-velvet` | `oklch(16% 0.012 300)` | `#0E0C12` | Photo plates, hero film, footer. Matches catalogue backdrop |
| `--color-paper-on-velvet` | `oklch(93% 0.008 85)` | `#EAE7E2` | Text on velvet |
| `--color-aqua` | `oklch(62% 0.08 215)` | `#4592A4` | Pencil mark: diamonds and aquamarine. Marks only |
| `--color-rose` | `oklch(60% 0.09 10)` | `#AF6974` | Pencil mark: rose gold, pink pavé. Marks only |
| `--color-peridot` | `oklch(60% 0.13 128)` | `#698E2F` | Pencil mark: peridot drops. Marks only |

shadcn mapping: `--background` paper, `--foreground` graphite, `--primary` ochre, `--primary-foreground` paper, `--muted` tracing, `--muted-foreground` graphite-soft, `--border` rule, `--ring` ochre.

Rules: no pure black or white. No gradients anywhere except the hero film's bottom scrim (velvet to transparent). Stone pencils never carry text. Contrast verified with `scripts/contrast.py`: lowest text pair is ochre on tracing 4.77:1; rule is 1.61:1 and is never text.

## 3. Typography

Family: **Alegreya** (serif, variable 400 to 900, with italic) and **Alegreya Sans** (400, 500, 700), one superfamily drawn by Juan Pablo del Peral from calligraphic, pen-made forms. It reads as a hand that draws, which is the object. The logo keeps the only high-contrast Didone on the page; the site type never imitates it.

Rejected: Cormorant Garamond and Inter (v1, both on the impeccable reject list), Cormorant + Montserrat (ui-ux-pro-max suggestion), Playfair, Bodoni Moda (would compete with the logo). Second-order check: this is not the editorial-typographic lane (no mono labels, no broadsheet columns, imagery-led, pencil colour in the margins).

| Role | Setting |
|---|---|
| Display | Alegreya 500, `clamp(2.75rem, 1.6rem + 4.9vw, 5.5rem)`, line-height 1.04, tracking -0.015em |
| H2 | Alegreya 500, `clamp(2rem, 1.55rem + 1.9vw, 3.25rem)`, 1.1 |
| H3 / piece name | Alegreya 600, `clamp(1.375rem, 1.2rem + 0.8vw, 1.875rem)`, 1.2 |
| Margin note | Alegreya italic 400, 17 to 19px, ochre or stone-pencil colour for the leader line, graphite text |
| Body | Alegreya Sans 400, 17px phone / 18px desktop, 1.6, max 34em |
| Label / code | Alegreya Sans 500, small caps via `font-variant-caps: all-small-caps`, 15px, tracking 0.08em, tabular figures (`AJ-NK-0007`, `SHEET 03`) |
| Button | Alegreya Sans 500, 16px, sentence case, tracking 0.01em |

Scale ratio ≥ 1.25. Headings sentence case. No all-caps serif.

## 4. Components

- **Sheet**: every section is a sheet. A 1px `rule` centre line crosses each sheet vertically and horizontally through its focal point (piece, headline), extended to the edges and stopping 24px short of content, exactly as in the sketches. A sheet label sits top-left in label type: `SHEET 03 · SKETCH TO HEIRLOOM`. Sheets are never nested and never boxed.
- **Velvet plate**: a catalogue photo on its own black velvet, radius 0, no shadow, no border. Under it, a label line: name in H3, code in label type. Plates hang from the sheet's centre lines, never sit in uniform grids of identical size.
- **Margin note**: a short italic note with a 1px pencil leader line pointing to a real feature of a piece ("brushed gold", "pear-cut peridot"). Only facts visible in the client's sketches or confirmed by the client.
- **Tick**: the designer's approval tick, hand-drawn SVG in ochre. Marks the selected filter chip, the current nav link, a completed step, and the end of the reveal. It replaces underlines and filled pills for selected states.
- **Buttons**: primary = ochre fill, paper label, radius 2px, min-height 52px, padding 0 28px; hover darkens to `oklch(46% 0.09 75)`; on velvet the primary is ochre-light fill with velvet label. Secondary = graphite text link with a 1px ochre pencil underline that draws left to right on hover.
- **Signature, "Lift the butter paper"**: adapted from Watermelon `scrub-slider`. The sketch is printed on a tracing-coloured sheet laid over the finished piece, both registered on the same centre lines. Drag the sheet's edge (touch and pointer) or scroll-scrub on laptop to lift it; the finished piece shows through, the design name and code write in, and the tick lands in the margin when fully lifted. Underneath: native `input type="range"` (0 to 100, step 1, labelled "Reveal the finished piece"), arrow keys move 10. Ends with "Draw mine" (WhatsApp, closing message). The finished image is labelled "Approval render" because that is what the client is shown at step 3 of the journey.
- **Journey line**: adapted from Watermelon `step-indicator`. One pencil line with five ticks; the active step's label and sentence slide along it. Replaces v1's five numbered tiles.
- **Filters**: adapted from Watermelon `filter-disclosure`. Text-only chips in label type; selected chip gets the tick, not a fill.
- **FAQ**: adapted from Watermelon `card-split-accordian` over native `details/summary`; the open question splits from its neighbours with a pencil rule.
- **Visit form**: adapted from Watermelon `progressive-input-stack`; three questions, finished ones stack as editable strips; submit opens WhatsApp.
- Radii: 0 for plates and sheets, 2px for buttons and inputs, full circle only for the floating WhatsApp button. Shadows: none, except the floating WhatsApp button (`0 6px 20px oklch(16% 0.012 300 / 0.22)`). Depth comes from paper versus velvet.

## 5. Layout

- 12-column grid, max width 1440px, gutters 16px phone, 32px tablet, 64px laptop. The grid is invisible; the centre lines are visible.
- Asymmetric: the focal object sits on a centre line placed at column 7 or column 5, alternating sheet by sheet, so the page zigzags like turning drawings. Copy column spans 4 to 5 columns opposite the object.
- Vertical rhythm: sheets 128 to 160px apart on laptop, 80 to 96px on phone; inside a sheet, tight groups (8 to 16px) between name, code and note.
- Mobile first; no horizontal page scroll; the featured strip scrolls inside its own track.

## 6. Motion

Library: Motion (`motion/react`). Lenis on desktop fine pointers only (see Direction change). No GSAP, no scroll hijacking beyond the sticky catalogue reel. Header is solid paper with a hairline; no backdrop blur.

- Hero: text is server-rendered visible; the headline lines rise 16px from opacity 0.001 to 1 (transform only) over 0.9s with `cubic-bezier(0.22, 1, 0.36, 1)`.
- Sheets: centre lines draw in (SVG `pathLength` 0 to 1, 0.8s) when the sheet is 25 percent in view, once. Content fades with a 12px rise, once.
- Tick: draws in 0.35s when a state is selected or a step completes.
- Signature: the butter paper follows the finger with no inertia; on release it settles to the nearest of 0 or 100 within 0.4s, no overshoot.
- `prefers-reduced-motion: reduce`: no line drawing, no rises; videos show posters; the signature shows sketch and render side by side with the tick already placed.

## 7. Imagery

- Catalogue photos only from allowed pages (never 6, 7, 10, 18). Crop, resize, compress only. They keep their velvet backgrounds; that is the plate.
- Sketches are scanned paper; keep the paper, the centre lines, the tick and the notes. Never clean them up.
- The three approval renders (triangle necklace, serpent cuff, geometric earrings) are new images made from the sketches, shot-matched to the catalogue (velvet bust, single soft key light), and labelled "Approval render" everywhere they appear. Until they exist, H3 ships with the sketch only and no fake reveal.
- Stock video (hero film, video break) is placeholder until real craft footage arrives; marked `placeholder: true` in the content file and listed in the licence file.

## Direction change, 2 Dec 2026 (studio request, Niraj; needs Aditya's sign-off)

Goal moved to a premium site that attracts a **young audience**, with much more motion and bolder type.

- **Type:** display is now **Rozha One** (Indian Type Foundry; one heavy high-contrast Didone weight, a fat-face cousin of the logo). Text and interface are **Manrope**. Labels are 12px Manrope 700, uppercase, 0.16em tracking. Alegreya is retired. Never request weights other than 400 from Rozha One (`font-synthesis: none`).
- **Catalogue reel:** Home §H4 and Collections use a pinned horizontal reel. Vertical scroll pins the velvet section (CSS `position: sticky`) and drives the track sideways through a Motion spring (stiffness 110, damping 26, mass 0.7). Each panel has a giant outline numeral with counter-parallax, the piece name, code, chips and a plate with inner parallax and ≤2.5° tilt. A rail shows `01 / N`, the names, and a progress line. Below 1024px or with reduced motion it becomes a native swipe carousel with snap. Mechanic adapted from the Star Asiya fleet reel; no visual is shared.
- **Lenis smooth scroll:** desktop fine pointers only (`(pointer: fine) and (min-width: 64rem)`), `lerp 0.09`, off with reduced motion, stopped while the phone menu is open. Performance rule: no scroll listeners outside Motion's `useScroll`; transforms only.
- **More motion:** headings rise word by word (`Words`); images open with a clip-path reveal and settle from 1.18 scale; the video break has parallax; a marquee of piece names reacts to scroll speed and direction (skew ±7°); primary buttons fill with a sweep. All motion degrades to static under `prefers-reduced-motion`.
- **Home intro:** logo wipe with pencil edge, blur out, words rise (timings from Vision Blend). Once per session.

These replace the "few words, slow" rules above where they conflict. PRD §3 still names the owners as primary audience; update the PRD if the young-audience goal is confirmed with the client.

## Redesign v3, 2 Dec 2026 (replaces the Rozha One / pinned-reel direction above)

Feedback: type too heavy, sections flat, words overlapping, jewellery cropped, horizontal reel clumsy. Goal: minimal, clean, airy, with precise motion.

- **Type:** display **Instrument Serif** (400 + italic; hairline contrast, gold italic accents via `<em>`). Text **Jost** 300/400/500 (geometric, Futura tradition; Geist tried and rejected as too plain). Labels, buttons, links, nav and chips in Jost 500 uppercase, 0.16 to 0.22em tracking. Rozha One and Manrope retired.
- **Palette:** cream paper `oklch(96.8% 0.011 82)`, ink `oklch(23% 0.008 60)`, gold `oklch(53% 0.09 75)`, velvet for one craft section and the footer. Primary button is ink, sweeps to gold on hover; secondary is a hairline pill.
- **Illustrations** (`components/site/illustrations.tsx`): gold hairline drawings in the manner of a design sheet: brilliant-cut diamond (side and top), necklace with pear drop, solitaire ring, drop earring, the logo swash and four-point sparkle, five journey icons. They draw themselves in (SVG `pathLength`) once, the first time they are seen.
- **Frames:** catalogue photos are shown at their own proportions inside velvet frames (never cropped or letterboxed); arch tops for featured pieces. Sketches sit on paper.
- **Collection:** pinned horizontal reel removed. A masonry gallery wall (3 columns laptop, 2 phone) whose middle column drifts with a slow spring parallax. Collections page: sticky filter chips with a gliding pill, the wall cross-fades on change.
- **Motion:** words fade, lift and un-blur (no overflow clipping, so italics and descenders are never cut). Images wipe up from the velvet and settle from 1.14 scale. Header hides on scroll down and returns on scroll up. All motion off under `prefers-reduced-motion`.
- **Loader between screens** (`PageLoader.tsx`): internal link clicks raise a velvet curtain with the gold wordmark and a sliding gold line, the route changes underneath, then the curtain lifts. Off for back/forward, same-page links, new tabs and reduced motion.
- **Scrollbar:** native scrollbar hidden; a 2px gold scroll-progress line runs down the right edge instead.
- **Top bar:** 88px tall on laptop, larger logo, nav in 15px Jost 500 uppercase.
- **Five steps** (`StepsShowcase.tsx`, home): a velvet sheet of five tall panels. The open panel widens to show a large numeral, the step story and a gold drawing (necklace, diamond, ring); others fold into vertical spines. Auto-advances every 6s with a progress line while in view; hover/focus/click take over. Accordion on phones. Bespoke page steps without photographs get a velvet plate with a gold drawing.
- **Bespoke page steps** (`StepsJourney.tsx`): the pinned, scroll-driven cousin of the home showcase. The velvet sheet pins on laptops; scrolling opens the five panels in turn, each with its real material (sketch on paper, finished piece on velvet) or a gold drawing. A segmented rail fills step by step and jumps to a step on click; finished steps show a tick on their spine. Phones and reduced motion: a deck of velvet cards that stack as you scroll.
