# Links and Metadata (no backend API)

Project: Arena Jewels website demo · Owner: Neeraj · Status: Draft · Updated: 1 Dec 2026

The website has no backend API. Its only outward "interfaces" are WhatsApp links, the Google Maps embed and page metadata; this document fixes their exact format and every prefilled message.

## 1. WhatsApp link contract

```text
https://wa.me/<number>?text=<urlencoded message>
```

| Part | Rule |
|---|---|
| `<number>` | Digits only, country code first, no `+`, no spaces, no leading zero: `918866998108` |
| `text` | Encoded with `encodeURIComponent` (spaces become `%20`, line breaks `%0A`, `&` becomes `%26`) |
| Target | `target="_blank" rel="noopener noreferrer"` so laptops open WhatsApp Web in a new tab; phones hand over to the WhatsApp app |
| Number used | `siteConfig.whatsapp.useTest ? test.e164 : business.e164` ([04](04-database.md#siteconfigts)) |

Never build a WhatsApp URL by hand in a component. Always use the helper.

## 2. Helper

```ts
// src/lib/whatsapp.ts
import { siteConfig } from '@/config/site.config';
import type { Piece } from '@/content/types';

/** The number every link uses (test number until handover). */
export function activeWhatsAppNumber(): string;

/** Returns https://wa.me/<number>?text=<encoded message>. */
export function buildWhatsAppLink(message: string, number?: string): string;

export const whatsappMessages: {
  general: string;
  hero: string;
  closing: string;
  piece: (piece: Pick<Piece, 'name' | 'code' | 'slug'>) => string;
  visitForm: (answers: { name: string; mobile: string; idea: string }) => string;
};
```

Behaviour:
- `buildWhatsAppLink` trims the message, collapses runs of spaces, and encodes with `encodeURIComponent`.
- `piece()` builds the link with `siteConfig.siteUrl` + `/collections/` + `slug` (absolute URL, no trailing slash).
- `visitForm()` trims each answer; it is only called after the form's checks pass.

## Messages

Messages marked **Brief** are verbatim from the task brief and must not be changed. Messages marked **Proposed** were written for this doc because the brief gives no wording; review them before build.

| Where | Source | Message |
|---|---|---|
| Floating WhatsApp button, header "Enquire", phone menu, footer icon, Visit Us button | Brief | `Hello Arena Jewels, I would like to know more about your bespoke jewellery.` |
| Piece page "Enquire on WhatsApp" | Brief | `Hello Arena Jewels, I am interested in the [Piece name] ([Code]). Could you share more details? [link to the piece page]` |
| Home hero "Begin your piece" | Proposed | `Hello Arena Jewels, I would like to begin a bespoke piece. Could you help me get started?` |
| Home closing CTA ("Have a piece in mind? Let us draw it for you.") | Proposed | `Hello Arena Jewels, I have a piece in mind and would like you to draw it for me.` |
| Visit Us form | Proposed (brief requires the three answers) | See below |

Piece example, as typed into WhatsApp:

```text
Hello Arena Jewels, I am interested in the Trinity Collar (AJ-NK-0001). Could you share more details? https://arena-jewels-website.vercel.app/collections/trinity-collar
```

(Name and code here are illustrative; real values come from the names register.)

Visit Us form message:

```text
Hello Arena Jewels,
Name: <name>
Mobile: <mobile as typed, normalised to +91 XXXXX XXXXX>
I would like you to create: <idea>
```

Form checks (plain words, shown under the field):

| Field | Check | Message |
|---|---|---|
| Name | Not empty after trim | "Please enter your name" |
| Mobile | 10 digits after removing spaces, `+91` or leading `0`; starts with 6 to 9 | "Please enter a 10-digit mobile number" |
| What would you like us to create? | Not empty, at most 500 characters | "Please tell us a little about the piece" |

Nothing from the form is stored, logged or sent anywhere except inside the WhatsApp link.

## 3. Google Maps embed

Keyless embed (no API key, so nothing to configure or expire):

```text
https://www.google.com/maps?q=<encodeURIComponent(siteConfig.address.mapsQuery)>&output=embed
```

```tsx
<iframe
  src={mapsEmbedUrl}
  title="Map showing Arena Jewels, Charni Road, Mumbai"
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  className="h-[360px] w-full border-0 md:h-[480px]"
/>
```

Always show, next to the map, an "Open in Google Maps" text link:

```text
https://www.google.com/maps/search/?api=1&query=<encodeURIComponent(mapsQuery)>
```

Before handover, check on a phone that the pin lands on the right building. If it does not, switch `mapsQuery` to the store's Google Maps place name or coordinates. Failure behaviour: [13](13-integrations.md#google-maps-embed).

## 4. Page metadata and Open Graph

Set in each route with `export const metadata` (or `generateMetadata` for pieces). Root layout sets `metadataBase: new URL(siteConfig.siteUrl)` and the title template `%s · Arena Jewels`.

| Route | `<title>` | Description | OG image |
|---|---|---|---|
| `/` | Arena Jewels · Bespoke fine jewellery, Mumbai (absolute title) | Bespoke fine jewellery, made only for you. Every Arena piece begins as a drawing on paper. | `opengraph-image.jpg` (logo over a hero still) |
| `/collections` | Collections | Necklaces, sets, earrings and bangles, each made to order by our karigars in Mumbai. | `og-collections.jpg` |
| `/collections/[slug]` | `<Piece name> (<Code>)` | First sentence of the piece story | The piece's main photo, 1200 × 630 crop |
| `/bespoke` | The Bespoke Journey | From a conversation and a hand-drawn sketch to a finished, certified piece. | `og-bespoke.jpg` |
| `/about` | About | Every piece begins with a person and a drawing. | `og-about.jpg` |
| `/visit` | Visit Us | Arena Jewels, The Jewels Building, next to Roxy Theatre, Charni Road, Mumbai. | `og-visit.jpg` |

Common to every page:
- `openGraph`: `type: 'website'`, `siteName: 'Arena Jewels'`, `locale: 'en_IN'`, image 1200 × 630 with `alt`.
- `twitter`: `card: 'summary_large_image'`.
- `robots`: `{ index: false, follow: false }` until the client approves public indexing ([01](01-prd.md#14-open-questions) Q9). Link previews on WhatsApp still work with `noindex`.
- `themeColor` (in `viewport` export): `#F5EFE6`.
- Viewport: `width=device-width, initial-scale=1, viewport-fit=cover`.
- Favicon: `src/app/icon.svg`, `src/app/apple-icon.png`.

OG images must be absolute URLs (handled by `metadataBase`), JPG, under 300 KB, so WhatsApp shows them reliably. For piece pages, prepare a 1200 × 630 crop per piece at build-asset time rather than generating images at runtime.
