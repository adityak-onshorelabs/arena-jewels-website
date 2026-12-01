# Implementation Plan

Project: Arena Jewels website demo · Owner: Neeraj · Status: Draft · Updated: 1 Dec 2026

The build order, milestones and owners for the website. Neeraj builds everything; Aditya and Neeraj do QA together; the design freeze gate releases the design language to the system project, which Aditya builds.

## Ownership

| Person | Owns |
|---|---|
| Neeraj | All build work: assets, design language, every page, SEO, deployment, fixes |
| Aditya | PR reviews, joint QA with Neeraj, design freeze sign-off, copying the frozen design language into `arena-jewels-system` |
| Arbaaz | Client details still open (hours, original logo, owner names), deadline, pitch hand-off |

## Milestones

| Milestone | Meaning | Target |
|---|---|---|
| M1 Foundation | Repo, Vercel, assets ready | TBD |
| M2 Signature | Shared chrome, Home hero and Sketch to Heirloom live on a preview URL | TBD |
| M3 Design freeze | Tokens and core components signed off and copied to the system | TBD |
| M4 Content complete | Every page built | TBD |
| M5 QA passed | Full checklist ticked by Aditya and Neeraj | TBD |
| M6 Handover | Production link sent to Arbaaz | TBD |

## Build steps

| # | Step | Deliverable | Owner | Done when | Date |
|---|---|---|---|---|---|
| 1 | Setup | GitHub repo `arena-jewels-website`, Next.js app, packages, lint, Playwright, Vercel project linked, first preview deploy | Neeraj | Preview URL opens on a phone; `npm run build` passes ([09](09-setup.md)) | TBD |
| 2a | Catalogue assets | `catalogue-01.jpg` to `catalogue-20.jpg` exported at 2000 px plus, margins trimmed; 06, 07, 10, 18 stay in the gitignored `raw/` folder | Neeraj | Files in `public/media/catalogue/` minus the four banned pages | TBD |
| 2b | Sketch assets | 3 cropped sketches and 3 AI product images (triangle necklace, serpent cuff, triangle drop earrings), same framing per pair | Neeraj | Each product image faithful to its sketch (shape, metal colours, stones, brushed finish); reviewed by Aditya | TBD |
| 2c | Names register | One name per piece, codes assigned, register filled in [04](04-database.md#names-register) | Neeraj | Names checked against real brands with a web search; Aditya agrees | TBD |
| 2d | Logo | SVG wordmark in gold, black, ivory; square mark; favicon set | Neeraj | Matches the reference at 120 px and 600 px; text outlined | TBD |
| 2e | Stock media | Hero video, video break, Bespoke step media, About image; desktop and mobile files; posters; licence list | Neeraj | Each video under 4 MB (mobile under 2 MB), loops cleanly; licence list complete ([13](13-integrations.md#stock-media-licence-list)) | TBD |
| 3 | Design language | `@theme` tokens, fonts, type scale, motion tokens; `Button`, `TextLink`, `Chip`, `Card`, `Logo` with all states | Neeraj | Every value in [02](02-design.md) implemented; dev-only style page shows all states | TBD |
| 4 | Shared chrome | Header (transparent and solid), phone menu, floating WhatsApp button, footer, `site.config.ts`, `whatsapp.ts`, Lenis provider, `Reveal` | Neeraj | Works at all 8 widths; WhatsApp links correct; scroll position kept after menu closes | TBD |
| 5 | Home: hero | `BackgroundVideo`, hero text, buttons, scroll cue | Neeraj | Edge to edge on phone, tablet, laptop; plays inline on a real iPhone; poster first; reduce-motion still image | TBD |
| 6 | Home: Sketch to Heirloom | Pinned scroll (laptop), drag slider (phone), reduce-motion fallback | Neeraj | All 3 designs on laptop and phone; slider does not block vertical scroll on iPhone and Android | TBD |
| 7 | **Design freeze gate** | Design freeze checklist complete; git tag `design-freeze-v1`; handoff note listing copied files | Neeraj + Aditya | Every item in [02 Design freeze checklist](02-design.md#design-freeze-checklist) ticked and signed by both | TBD |
| 8 | Copy to system | Tokens and core components copied into `arena-jewels-system` | Aditya | System renders the same button, chip, card, header, logo | TBD |
| 9 | Home: remaining sections | Brand statement, featured strip, journey teaser, video break, natural and lab-grown panels, closing CTA | Neeraj | Acceptance criteria H2 to H8 in [01](01-prd.md#7-home-page-top-to-bottom) met | TBD |
| 10 | Collections and piece pages | Gallery with filters, piece page, lightbox, related pieces, 404 | Neeraj | 19 pieces render; banned pages absent; enquiry message correct for every piece | TBD |
| 11 | The Bespoke Journey | 5 steps with media, diamonds, gold purity, old gold, FAQ | Neeraj | Only the 4 FAQ questions; karat and carat correct | TBD |
| 12 | About and Visit Us | About copy and image; address, map, hours rule, WhatsApp button, enquiry form | Neeraj | No invented facts; form opens WhatsApp with the three answers | TBD |
| 13 | SEO and sharing | Metadata per page, OG images, favicon, `robots` noindex, theme colour | Neeraj | Shared links show the Arena Jewels image and title in WhatsApp on a phone | TBD |
| 14 | QA with Aditya | Full run of [14](14-testing-qa.md): widths, real devices, reduce-motion, checklist, Lighthouse, smoke tests | Aditya + Neeraj | Every item ticked or logged as a bug | TBD |
| 15 | Fixes | All bugs from step 14 fixed and re-tested | Neeraj (fix), Aditya (re-test) | Zero open bugs of severity High or Medium | TBD |
| 16 | Handover | `useTest` set to `false` (business number live), final production deploy, licence list, links sent to Arbaaz | Neeraj | Production link opens in a private window on a phone with no errors; one real enquiry tested to the business number with Arbaaz's agreement | TBD |

## Order rationale

- Assets come first because the hero video, sketch pairs and names decide the look.
- The hero and Sketch to Heirloom are built before the design freeze because they stress the tokens, motion and components hardest.
- The system can start its screens on the frozen language while the website finishes its remaining pages.

## Risks

| Risk | Mitigation |
|---|---|
| AI product images drift from the sketches | Generate several, pick the most faithful; Aditya reviews each pair in step 2b |
| Stock videos too heavy for 4G | Mobile files under 2 MB; posters always; measure in step 14 |
| Sticky pinning janky on some laptops | Built early (step 6); reduce-motion fallback ready |
| Open client details (hours, logo) arrive late | Defaults in [01 Open questions](01-prd.md#14-open-questions); all in `site.config.ts` |
