# Product Requirements

Project: Arena Jewels website demo · Owner: Neeraj · Status: Draft · Updated: 1 Dec 2026

This document fixes what the website must contain, page by page, and how we know each part is done. If something is not written here or in the brief, ask before building it.

## 1. Goal

Build the most beautiful custom jewellery website the Arena Jewels owners have ever seen, so that they feel it is theirs and trust OnShore Labs with their business. The site shows what Arena Jewels can create. It sells nothing.

## 2. Success criteria

| # | Criterion | How we check |
|---|---|---|
| S1 | The owners open the link on a phone, without guidance, and find it beautiful and clearly theirs | Their reaction at the pitch |
| S2 | Nothing they tap is broken, empty or says "coming soon"; every visible button does something | [QA checklist](14-testing-qa.md) |
| S3 | Every enquiry opens WhatsApp with the right message already typed, on phone and laptop | Smoke tests + real devices |
| S4 | First screen loads in under 3 seconds on a normal 4G phone | Lighthouse mobile + real 4G test |
| S5 | Looks right at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px, portrait and landscape | Width matrix in [14](14-testing-qa.md) |

## 3. Audience

| Audience | Needs |
|---|---|
| Primary: the two owners of Arena Jewels | See their brand presented as a luxury house; open on phone first; possibly older and not used to software, so nothing should need explaining |
| Secondary: future clients of Arena Jewels | Understand that every piece is made to order, see the craft, enquire on WhatsApp |

## 4. Positioning and tone

- Bespoke luxury: the client's idea becomes an heirloom. The selling point is the craft and the personal process, not a catalogue or a price.
- Tone: quiet, confident, warm. Few words.
- Never: "best price", "offer" or "special offer" in the sales sense, "sale", "discount", exclamation marks, emojis. (The FAQ question "Do you offer natural and lab-grown diamonds?" is from the brief and is allowed.)
- Feel benchmarks (study, never copy layouts or text): Cartier, Van Cleef & Arpels, Graff, Messika, Bulgari, Sabyasachi Jewelry. Full-screen video, empty space, slow motion, large photos, very few words.

## 5. Pages

| Page | Route | Purpose |
|---|---|---|
| Home | `/` | First impression, brand story, Sketch to Heirloom, featured pieces |
| Collections | `/collections` | Every allowed piece in a filterable gallery |
| Piece | `/collections/[slug]` | One piece in detail, with WhatsApp enquiry |
| The Bespoke Journey | `/bespoke` | How a custom piece is made; diamonds and gold explained simply |
| About | `/about` | The house, the craft, the people |
| Visit Us | `/visit` | Address, map, hours, enquiry form |

A brand-styled 404 page is also required so no link ever shows a default error screen.

## 6. On every page

### 6.1 Header
- Logo on the left on laptop; centred on phones.
- Laptop: menu links on the right (Collections, Bespoke, About, Visit Us) and a gold "Enquire" button.
- Home hero: transparent header with ivory text and ivory logo over the video. After scrolling, solid ivory with dark text and slightly shorter.
- All other pages: solid ivory from the top.

Acceptance:
- [ ] Header switches from transparent to solid within the first 40 px of scroll on Home, with a smooth 0.6 s transition.
- [ ] Logo links to `/`. Current page link is visibly marked.
- [ ] "Enquire" opens WhatsApp with the general message ([05](05-api.md#messages)).
- [ ] Nothing in the header sits under the notch in landscape.

### 6.2 Phone menu
- Hamburger opens a full-screen ivory menu with large serif links, the WhatsApp button and the address at the bottom.
- Closing returns the visitor to the same scroll position.

Acceptance:
- [ ] Opens and closes with a fade; page behind does not scroll while open.
- [ ] Scroll position is identical before opening and after closing (checked on iPhone Safari).
- [ ] Close button and Escape key both close it; focus returns to the hamburger.

### 6.3 Floating WhatsApp button
- Gold circle with the WhatsApp icon, fixed bottom right on every page, above the phone's home bar.
- Message: "Hello Arena Jewels, I would like to know more about your bespoke jewellery."

Acceptance:
- [ ] Visible on every page, never covers the footer links or a primary button at any width.
- [ ] Sits above the home bar on iPhone (safe-area inset respected).
- [ ] Hidden while the phone menu is open (the menu has its own WhatsApp button).

### 6.4 Footer
- Black background, gold logo, page links, address, WhatsApp and Instagram icons, "© 2026 Arena Jewels", and a small line "Crafted by OnShore Labs" linking to the OnShore Labs website.

Acceptance:
- [ ] Instagram opens https://www.instagram.com/arenajewels_ in a new tab.
- [ ] Address text matches `site.config.ts` exactly.
- [ ] "Crafted by OnShore Labs" is present and links out in a new tab.

## 7. Home page (top to bottom)

| # | Section | Content | Acceptance |
|---|---|---|---|
| H1 | Hero | Looping background video, full screen edge to edge on every device; soft dark gradient over the bottom half; large serif headline (for example "Imagined by you. Crafted by hand."); line "Bespoke fine jewellery, made only for you"; gold "Begin your piece" button (WhatsApp); text link "Explore the collection" (`/collections`); small animated scroll cue | No borders, margins or rounded corners at any width; plays inline on iPhone; poster shows instantly; phone gets the smaller video file; reduce-motion shows a still image |
| H2 | Brand statement | One or two sentences in large serif on ivory, lots of empty space; fades in word by word or line by line | Readable at 360 px without awkward one-word lines; reduce-motion shows the text at once |
| H3 | Sketch to Heirloom | The 3 hand sketches turning into product photos. Laptop: section pinned while scrolling wipes or dissolves each sketch into its product photo, design name appears. Phone: before/after slider dragged with a finger, one design per swipe card. Under it: "Every Arena piece begins as a drawing on paper." | All 3 designs work on laptop and phone; slider never blocks vertical page scroll; names match the names register; see [03](03-architecture.md#6-sketch-to-heirloom) |
| H4 | Featured pieces | 6 hand-picked pieces in a horizontal strip (swipe on phone, drag or arrows on laptop). Card: large photo, name, one line. Tap opens the piece page. "View all pieces" link at the end | Exactly 6 cards, all `websiteAllowed`; arrows disable at the ends; no sideways page scroll |
| H5 | Bespoke Journey teaser | The 5 steps as numbered tiles with one line each; link to `/bespoke` | Step names and order match section 9 |
| H6 | Video break | Second edge-to-edge video (craftsman's hands or diamonds in light) with one short line over it | Same video rules as the hero |
| H7 | Natural and lab-grown | Two panels side by side (stacked on phone), one sentence each: both available, both certified | No claim beyond "both real diamonds, both certified" |
| H8 | Closing call to action | "Have a piece in mind? Let us draw it for you." with the WhatsApp button and the address | WhatsApp opens with the closing message ([05](05-api.md#messages)) |

## 8. Collections and piece pages

### 8.1 Collections (`/collections`)
- Gallery of every piece with `websiteAllowed: true`: catalogue pages except 6, 7, 10 and 18, plus the sketch-based pieces.
- Filter chips: All, Necklaces, Sets, Earrings, Bangles and Rings, From Sketch.
- 2 columns on phones, 3 on tablets, 4 on large screens. Mix tall and square tiles.
- Images fade in as they load. On laptop, hover zooms the photo slightly and shows the name.

Acceptance:
- [ ] Each chip shows only matching pieces; a chip is never empty (hide a chip if it has no pieces).
- [ ] Selected chip is kept in the URL (`?filter=sets`) so Back from a piece page returns to the same filter.
- [ ] Names are visible without hover on touch devices.
- [ ] No banned page appears under any filter.

### 8.2 Piece page (`/collections/[slug]`)
- Large photo; pinch-zoom on phone; opens full-screen on tap. Sketch-based pieces show both sketch and product photo.
- Piece name and reference code (for example AJ-NK-0007; NK necklace, ER earrings, BG bangle, RG ring, ST set).
- A 2 to 3 sentence story in the brand's tone.
- Details list, exactly: type of piece; "Can be crafted in 9K, 14K or 18K gold"; "Natural or certified lab-grown diamonds"; "Made to order, to your measurements".
- Large "Enquire on WhatsApp" button and, under it, "Every piece can be personalised."
- "You may also like": 4 other pieces.

Acceptance:
- [ ] Enquiry message contains the exact piece name, code and the full page URL ([05](05-api.md#messages)).
- [ ] Unknown slug and banned-piece slugs return the 404 page.
- [ ] "You may also like" never includes the current piece and is the same on every load (no random order).
- [ ] Full-screen viewer closes with a visible button, swipe down or Escape.

## 9. The Bespoke Journey (`/bespoke`)

- Short intro, then 5 steps, each with a photo or short video and 2 to 3 sentences:
  1. Conversation: tell us your idea or choose a piece.
  2. Sketch: our designer draws it by hand.
  3. Approval: you see a realistic image of your piece before we begin.
  4. Craft: our karigars make it.
  5. Delivery: your piece, with its certificate.
- "Natural or lab-grown diamonds": plain explanation; both are real diamonds and both come certified.
- "Gold purity": 9K, 14K and 18K in one line each.
- "Your old gold": old gold can be exchanged towards a new piece, valued at the day's gold rate.
- FAQ (tap to open), only these four:

| Question | Answer must say |
|---|---|
| Do you sell ready-made pieces? | No, every piece is made to order. |
| Can I change a design I like? | Yes. |
| Do you offer natural and lab-grown diamonds? | Yes, both certified. |
| Can I exchange old gold? | Yes, at the day's rate. |

Acceptance:
- [ ] No questions about delivery times, prices or shipping.
- [ ] FAQ works with keyboard and screen reader (native disclosure).

## 10. About (`/about`)

- Philosophy of the house (every piece begins with a person and a drawing), the craft (hand sketching, in-house karigars), a full-width image.

Acceptance:
- [ ] No founding year, awards, owner names or number of clients.

## 11. Visit Us (`/visit`)

- Store address, Google Maps embed, opening hours, WhatsApp button, short enquiry form: name, mobile number, "What would you like us to create?".
- Submitting does not send email. It opens WhatsApp with the three answers typed into the message.

Acceptance:
- [ ] Form checks fields gently in plain words ("Please enter your name"); no red error walls.
- [ ] Mobile field uses the numeric keypad and accepts Indian numbers with or without +91 and spaces.
- [ ] Nothing is stored or sent anywhere except the WhatsApp link.
- [ ] "Open in Google Maps" link is always visible, even if the map fails to load.
- [ ] Opening hours: shown only once confirmed (see Open questions).

## 12. Content rules

| Rule | Detail |
|---|---|
| No prices | Not on cards, piece pages, FAQ or metadata. No "starting from". No "₹" character anywhere on the site |
| Banned catalogue pages | Pages 6, 7, 10 and 18 never appear: no image, no tile, no route, no OG image, no file in `public/` |
| Catalogue photos | Crop, resize and compress only. Never edit, recolour or AI-modify |
| Names | One AI-generated name per piece from the shared names register ([04](04-database.md#names-register)); one or two words; never a real brand, designer or famous collection |
| No invented facts | No founding year, owner names, awards, client counts, opening hours, delivery times |
| Tone | Quiet, confident, warm; few words; no exclamation marks or emojis; no sales words |
| Spelling | Indian English (jewellery, colour, centre, personalised); karat (K) for gold purity, carat (ct) for stones |
| Formats | Dates like "12 Dec 2026"; mobile numbers like +91 88669 98108 |
| Quality | No lorem ipsum, placeholder images, "coming soon", broken links or console errors |
| Distractions | No pop-ups, newsletter, chat widgets, cookie banners |

## 13. Out of scope

- Prices, cart, checkout, payments, wishlist, customer accounts.
- A content management system or admin panel.
- Email sending, newsletter, chatbot, pop-ups.
- A blog or press page.
- Any language other than English.
- Analytics or tracking scripts.

## 14. Open questions

| # | Question | Owner | Default until answered |
|---|---|---|---|
| Q1 | Opening hours of the store | Arbaaz | Hours row replaced by "Message us on WhatsApp to plan your visit." |
| Q2 | Original logo file | Arbaaz | Rebuilt SVG wordmark ([02](02-design.md#10-logo)) |
| Q3 | Owner names (if they want them on About) | Arbaaz | Not shown |
| Q4 | Test WhatsApp number to use during build and QA | Neeraj / Aditya | A team member's own WhatsApp number, marked `TEST` in `site.config.ts` |
| Q5 | OnShore Labs website URL for the footer credit | Arbaaz | Must be filled before QA |
| Q6 | Deadline | Arbaaz | Dates in [08](08-implementation.md) stay "TBD" |
| Q7 | Who signs off the design freeze besides Neeraj and Aditya | Arbaaz | Neeraj and Aditya |
| Q8 | Custom domain, or the Vercel URL for the pitch | Arbaaz | `arena-jewels-website.vercel.app` |
| Q9 | Should the demo be hidden from search engines until the client agrees | Arbaaz | `noindex` on all pages |
| Q10 | Store pincode for the address | Arbaaz | Address shown without pincode |
