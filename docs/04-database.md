# Content Data Model

Project: Arena Jewels website demo · Owner: Neeraj · Status: Draft · Updated: 1 Dec 2026

There is no database. All content is typed TypeScript in `src/content/` and all business details are in `src/config/site.config.ts`. This document defines those types, the shared names register, and how media files are named.

## 1. Where content lives

| File | Holds |
|---|---|
| `src/content/pieces.ts` | Every piece, typed as `Piece[]` |
| `src/content/copy.ts` | Page copy: hero lines, brand statement, journey steps, diamond and gold text, FAQ, About |
| `src/content/media.ts` | Video, poster and stock photo paths per section |
| `src/config/site.config.ts` | WhatsApp numbers, address, hours, Instagram, site URL, credit link |
| `src/lib/pieces.ts` | Read helpers; the only way pages read pieces |

## 2. Piece type

```ts
// src/content/types.ts
export type PieceType = 'necklace' | 'earrings' | 'bangle' | 'ring' | 'set';

/** Code prefix per type: NK necklace, ER earrings, BG bangle, RG ring, ST set. */
export type CodePrefix = 'NK' | 'ER' | 'BG' | 'RG' | 'ST';

/** Filter chips on /collections (besides "All" and "From Sketch"). */
export type FilterCategory = 'necklaces' | 'sets' | 'earrings' | 'bangles-rings';

export type PieceCode = `AJ-${CodePrefix}-${string}`; // e.g. AJ-NK-0007 (4 digits)

export interface PieceImage {
  src: string;            // '/media/catalogue/catalogue-01.jpg'
  alt: string;            // plain description of the piece
  width: number;          // intrinsic px, prevents layout shift
  height: number;
  objectPosition?: string; // e.g. '50% 30%' so tiles never cut the piece
}

export type PieceSource =
  | { kind: 'catalogue'; page: number }                 // 1 to 20
  | { kind: 'sketch'; sheet: 1 | 2 | 3; position?: string }; // e.g. 'top right'

export interface Piece {
  slug: string;              // kebab-case of name: 'trinity-collar'
  name: string;              // from the names register, one or two words
  code: PieceCode;           // from the names register
  type: PieceType;
  category: FilterCategory;  // which chip it appears under
  fromSketch: boolean;       // also appears under "From Sketch"
  line: string;              // one line for cards, brand tone, no prices
  story: string;             // 2 to 3 sentences for the piece page
  images: PieceImage[];      // product photo(s); first is the main one
  sketch?: PieceImage;       // sketch-based pieces only
  source: PieceSource;
  tile: 'tall' | 'square';   // collections grid rhythm
  featured: boolean;         // exactly 6 pieces are true
  websiteAllowed: boolean;   // false for catalogue pages 6, 7, 10, 18
  order: number;             // gallery order
}
```

Type to category and prefix:

| type | category | prefix |
|---|---|---|
| necklace | necklaces | NK |
| earrings | earrings | ER |
| bangle | bangles-rings | BG |
| ring | bangles-rings | RG |
| set | sets | ST |

## 3. Rules

1. **Banned pages.** Catalogue pages 6, 7, 10 and 18 are listed in `pieces.ts` only so the names and codes stay aligned with the system. They have `websiteAllowed: false`, `featured: false` and `images: []`. Their image files are never copied into `public/` (anything in `public/` is downloadable by URL).
2. **Never render.** Pages read pieces only through `getWebsitePieces()`, which filters `websiteAllowed`. No component imports the raw array.
3. **One names list.** Every name and code comes from the names register below. The same piece has the same name and code on the website and in the system.
4. **Codes.** `AJ-<prefix>-<4 digits>`, numbered per prefix, in catalogue page order, then sketches. Codes are never reused or renumbered after freeze. The system continues each sequence for its own extra designs (for example variations).
5. **Featured.** Exactly 6 pieces, all `websiteAllowed`. At least one is From Sketch.
6. **Related pieces.** `getRelated(slug, 4)`: same category first, then by `order`, excluding the current piece. Deterministic.
7. **Copy.** `line` and `story` follow the tone rules in [01](01-prd.md#12-content-rules): no prices, no promises of specific weights, stones or delivery times.

Build-time checks in `src/lib/pieces.ts` (throw during `next build` if broken):

```ts
export function validatePieces(pieces: Piece[]): void {
  // unique slug, name and code
  // code prefix matches type
  // websiteAllowed === false  =>  images.length === 0 && !featured && !sketch
  // catalogue pages 6, 7, 10, 18  =>  websiteAllowed === false
  // exactly 6 featured, all websiteAllowed
  // every image src exists under /public and is not catalogue-06|07|10|18
  // line and story have no '₹', 'price', 'offer', 'sale', 'discount' (whole words) and no '!'
}
```

## Names register

The canonical list of names and codes. Neeraj fills the names (AI-generated, rules in the brief: one or two words, easy to say, sounds like fine jewellery, never a real brand, designer or famous collection; check each with a web search). Final at design freeze; the system copies this table.

Types below follow the brief: catalogue pages show necklaces; pages 9, 17 and 18 also show matching earrings (page 9 also a bangle and ring), so they are sets.

| Source | Type | Code (proposed) | Name | Website |
|---|---|---|---|---|
| Catalogue p1 | necklace | AJ-NK-0001 | Silken Twist | Yes |
| Catalogue p2 | necklace | AJ-NK-0002 | Kesar Collar | Yes |
| Catalogue p3 | necklace | AJ-NK-0003 | Blush Lace | Yes |
| Catalogue p4 | necklace | AJ-NK-0004 | Genda Collar | Yes |
| Catalogue p5 | necklace | AJ-NK-0005 | Still Water | Yes |
| Catalogue p6 | necklace | AJ-NK-0006 | Gilded Coil | **No** |
| Catalogue p7 | necklace | AJ-NK-0007 | Silver Coil | **No** |
| Catalogue p8 | necklace | AJ-NK-0008 | Dawn Torque | Yes |
| Catalogue p9 | set (necklace, earrings, bangle, ring) | AJ-ST-0001 | Winged Collar | Yes |
| Catalogue p10 | necklace | AJ-NK-0009 | Rose Chain | **No** |
| Catalogue p11 | necklace | AJ-NK-0010 | Promenade | Yes |
| Catalogue p12 | necklace | AJ-NK-0011 | Sunlit Drop | Yes |
| Catalogue p13 | necklace | AJ-NK-0012 | Double Veil | Yes |
| Catalogue p14 | necklace | AJ-NK-0013 | Dusk Marquise | Yes |
| Catalogue p15 | necklace | AJ-NK-0014 | Bloom Medallion | Yes |
| Catalogue p16 | necklace | AJ-NK-0015 | Riverline Lariat | Yes |
| Catalogue p17 | set (necklace, earrings) | AJ-ST-0002 | Woven Gold | Yes |
| Catalogue p18 | set (necklace, earrings) | AJ-ST-0003 | Coil Set | **No** |
| Catalogue p19 | necklace | AJ-NK-0016 | Rose Cascade | Yes |
| Catalogue p20 | necklace | AJ-NK-0017 | Evening Line | Yes |
| Sketch sheet 1 (triangle necklace, brushed gold) | necklace | AJ-NK-0018 | Trillion Collar | Yes, From Sketch |
| Sketch sheet 2 (serpent cuff) | bangle | AJ-BG-0001 | Coiled Cuff | Yes, From Sketch |
| Sketch sheet 3, top right (triangle drop earrings) | earrings | AJ-ER-0001 | Trillion Drops | Yes, From Sketch |
| Sketch sheet 3, optional (interlocking links, two swirl drops) | earrings | AJ-ER-0002 to 0004 | TBD | Only if product images are made |

Website total: 16 catalogue pieces + 3 sketch pieces = 19 (up to 22 with the optional earrings).

Status (1 Dec 2026): names checked by web search against jewellery brands and collections. Renamed after clashes: Golden Hour (Foundrae, Melorra), Naga Cuff (John Hardy), Prism Collar and Prism Drops (Tiffany, Eva Fehren, Pandora); renamed as risky: Marigold (Senco), Swan Wing (Swarovski), Monsoon Line (Monsoon, David Morris), Saffron Collar (Adriana Orsini). Not a trademark search. Waiting for Aditya's agreement.

## site.config.ts

`src/config/site.config.ts` is the one place for business details. No environment variables.

```ts
export const siteConfig = {
  name: 'Arena Jewels',
  tagline: 'Bespoke fine jewellery, made only for you',
  siteUrl: 'https://arena-jewels-website.vercel.app', // change if a custom domain is used

  whatsapp: {
    business: { e164: '918866998108', display: '+91 88669 98108' },
    // TEST VALUE: a team member's own WhatsApp number, used during build and QA
    // so test enquiries never reach the client's business number.
    test: { e164: '91XXXXXXXXXX', display: '+91 XXXXX XXXXX' }, // TEST, fill before QA
    useTest: true, // set to false at handover (implementation step 16)
  },

  address: {
    lines: ['Arena Jewels', 'The Jewels Building', 'Next to Roxy Theatre', 'Charni Road, Mumbai'],
    mapsQuery: 'Arena Jewels, The Jewels Building, next to Roxy Theatre, Charni Road, Mumbai',
  },

  // Unknown until the client confirms. null hides the hours row (see 01 Q1).
  hours: null as null | { days: string; time: string }[],

  instagram: 'https://www.instagram.com/arenajewels_',

  credit: { label: 'Crafted by OnShore Labs', url: 'TBD' }, // OnShore Labs website, see 01 Q5

  copyright: '© 2026 Arena Jewels',
} as const;
```

| Field | Used by | Rule |
|---|---|---|
| `whatsapp.business` / `test` / `useTest` | Every WhatsApp link via `buildWhatsAppLink` | `e164` is digits only, country code first, no `+`; `display` uses Indian grouping |
| `address` | Footer, phone menu, Visit Us, closing CTA, Maps embed | Same text everywhere |
| `hours` | Visit Us | `null` until confirmed |
| `instagram` | Footer | Tracking query removed from the client's link |
| `credit` | Footer | Must be a real URL before QA |
| `siteUrl` | Open Graph, piece enquiry link | No trailing slash |

## Asset naming

| Asset | Path and name | Notes |
|---|---|---|
| Catalogue photo | `public/media/catalogue/catalogue-01.jpg` … `catalogue-20.jpg` | Two-digit page number. 06, 07, 10, 18 are never exported to `public/` or committed (they exist only inside `source/NECKLACE_CATLOUGE.pdf`) |
| Sketch | `public/media/sketches/sketch-<slug>.jpg` | White paper background kept, one design per image |
| Sketch product image | `public/media/sketches/product-<slug>.jpg` | Same pixel size and framing as its sketch |
| Video | `public/media/video/<section>-desktop.mp4`, `<section>-mobile.mp4` | Sections: `hero`, `craft` (video break), `journey-<n>` if used |
| Poster | `public/media/posters/<section>-desktop.jpg`, `<section>-mobile.jpg` | First frame |
| Stock photo | `public/media/stock/<subject>-<nn>.jpg` | e.g. `bench-hands-01.jpg` |
| Share image | `src/app/opengraph-image.jpg`, `public/media/og/og-<page>.jpg` | 1200 × 630, under 300 KB |
| Logo | `public/brand/logo-<colour>.svg`, `mark-gold.svg` | See [02](02-design.md#10-logo) |

All file names: lowercase, hyphens, no spaces. Every stock file is listed in the licence list ([13](13-integrations.md#stock-media-licence-list)).
