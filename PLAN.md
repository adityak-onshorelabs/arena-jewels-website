# Arena Jewels v2: design plan (brand-site phases 1 to 6)

Status: **awaiting Aditya's approval. Nothing is rebuilt until approved.**
Inputs: `docs/01-prd.md` (content and pages, unchanged), `review-2026-12-01.md`, client files in `source/`.
Outputs: `PRODUCT.md`, `DESIGN.md`, `docs/02-design.md` (replaces v1).

## 1. Concept

**The design sheet, and the butter paper laid over it.** Arena's own sketches are drawn on bristol-white sheets with faint pencil centre lines, coloured-pencil rendering, a margin note ("brushed gold") and a tick where the design was approved. Their catalogue shoots every piece on a black velvet bust. The site is that sheet: paper surface, graphite text, gold-pencil actions, pencil centre lines as structure, the tick as the selected state, and the catalogue photos mounted as velvet plates.

### Candidates considered

| Candidate | Verdict |
|---|---|
| **Designer's drawing sheet + butter paper** | **Chosen.** Comes straight from the client's files; answers frame (centre lines), labels (sheet numbers, piece codes), selected state (tick), voice (margin notes), colour (pencil box) and the signature (lifting the tracing to reveal the piece) |
| Black velvet neck bust (catalogue display) | Rejected as the object: generates surface and lighting only, and leads straight to black + gold, the first-order jewellery reflex. Kept as the plate material |
| Karigar job card (the docket that travels with a piece through the workshop) | Rejected: rich in codes, but reads bureaucratic against "quiet, warm". Its piece codes are kept as labels |
| BIS hallmark stamp (18K750, HUID) | Rejected: too small to carry a layout, and pushes certification claims the PRD does not allow |
| Charni Road / Roxy Theatre Art Deco | Rejected: about the street, not the craft, and Art Deco was Rubics Realty |

## 2. Brief

- **Scene:** an owner opening the link on a phone in the showroom under warm display lights; later a client on a phone at home in the evening. Light theme with velvet plates.
- **Personality:** drawn, patient, exact.
- **Colour strategy:** Full palette, "pencil box". Paper `oklch(97.2% 0.008 85)`, graphite `oklch(27% 0.008 70)`, ochre gold pencil `oklch(52% 0.095 75)` for the logo and every action, velvet `oklch(16% 0.012 300)` for plates and footer, and three stone pencils (aqua, rose, peridot) as marks only. All text pairs AA or better (lowest 4.77:1).
- **Type:** Alegreya + Alegreya Sans, one pen-drawn superfamily. The logo stays the only Didone.
- **Layout voice:** each section is a sheet; the focal object sits on a visible centre line at column 5 or 7, alternating, so the page reads like turning drawings.
- **Motion:** native scroll and Motion only. Lines draw, ticks land, paper lifts. **No Lenis, no GSAP, no blurred header** (none was a client decision).

### Rejected from ui-ux-pro-max

The generator proposed glassmorphism, pink `#EC4899` + lavender, Cormorant + Montserrat and GSAP stagger. That is the category default and two items are impeccable bans, so it was rejected. Kept: its 4.5:1 contrast rule, visible focus, reduced-motion support, 375 to 1440 test widths and SVG-only icons.

## 3. Signature interaction

**Lift the butter paper** (H3, Sketch to Heirloom; repeated on sketch piece pages). Answers the visitor's first question: *what will my idea look like, made?* The sketch sits on a tracing sheet over the approval render, both registered on the same centre lines. Drag the paper's edge on phone, scroll-scrub on laptop; the name and code write in and the approval tick lands when the paper is fully lifted. Native range input underneath. Ends with "Draw mine" (WhatsApp closing message).

**Depends on review fix #1:** the three approval renders do not exist yet. They must be shot-matched to the catalogue (velvet bust, one key light) and labelled "Approval render". Until then, H3 shows sketches only.

## 4. Page map (home) with Watermelon mapping

| PRD | Section | Treatment | Watermelon source |
|---|---|---|---|
| H1 | Hero | Full-bleed velvet film per PRD; headline visible in HTML; paper-coloured logo; "Begin your piece" + "Explore the collection" | `hero-*` structure only |
| H2 | Brand statement | Sheet 01. Statement on paper, one centre line crossing behind the first word | custom |
| H3 | Sketch to Heirloom | Sheet 03. Butter-paper reveal ×3 | `scrub-slider` |
| H4 | Featured pieces | Six velvet plates of varied aspect on a track; arrows | `collection-grid-disclosure` (mechanic) |
| H5 | Journey teaser | One pencil line with five ticks, not five tiles | `step-indicator` |
| H6 | Video break | Full-bleed velvet film, one line | custom |
| H7 | Natural and lab-grown | One sentence with two margin notes (aqua mark), not two matching panels; only PRD claims | custom |
| H8 | Closing CTA | Paper sheet, "Have a piece in mind? Let us draw it for you.", address, WhatsApp | `cta-*` structure only |

Inner pages keep PRD §8 to §11: collections use `filter-disclosure` chips with the tick, the FAQ uses `card-split-accordian` over native `details`, the visit form uses `progressive-input-stack`, and the map stays keyless with the "Open in Google Maps" link.

## 5. Build phases (after approval)

1. Make the three approval renders (review fix #1); wire into H3, piece pages, From Sketch chip and featured card.
2. Scaffold Next.js 16 + shadcn + Tailwind v4; install the Watermelon sources into `reference/watermelon/`; tokens, fonts, logo SVGs.
3. Core components (button, link, chip, plate, header, menu, floating WhatsApp, footer, tick, centre line).
4. Home sheet by sheet, then Collections, Piece, Bespoke, About, Visit, 404.
5. SEO (canonical, OG, JSON-LD `JewelryStore`, sitemap, `noindex` until Q9), stock licence list.
6. Verify: tsc, lint, build; screenshots at 1440 and 375; overflow check; contrast; WhatsApp messages; impeccable critique and polish; definition-of-done checklist to Aditya.

## 6. Client asks (new or still open)

| # | Ask | Why |
|---|---|---|
| Q1 | Opening hours | PRD default: hide row |
| Q2 | Original logo file (vector) | Rebuilt SVG until then |
| Q5 | OnShore Labs URL for footer credit | Needed before QA |
| Q10 | Store pincode | Address shown without it |
| N1 | Can we show the three sketches with an approval render beside them, labelled "Approval render"? | Signature interaction |
| N2 | Is the "brushed gold" note (and the tick) on the sketches fine to show publicly? | Margin notes come from the sketches |
| N3 | Real craft footage or bench photos (designer drawing, karigars at work) | Replaces stock in H1, H6 and Bespoke |
| N4 | Confirm "Mumbai workshop" / in-house karigars wording | Review flagged it as unconfirmed |
| N5 | Which stones are in the serpent cuff and earrings (aquamarine? peridot?) | Margin notes must not guess |
