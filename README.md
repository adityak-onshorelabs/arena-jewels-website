# Arena Jewels Website (Demo)

Project: Arena Jewels website demo · Owner: Neeraj · Status: Draft · Updated: 1 Dec 2026

A frontend-only Next.js showcase website that OnShore Labs is building as a pitch demo for Arena Jewels, a custom jewellery house in Mumbai. This README explains what the project is, who does what, and where every decision is written down.

## What this is

- A luxury showcase site: Home, Collections, Piece pages, The Bespoke Journey, About, Visit Us.
- It sells nothing. No prices, no cart, no login. The only action is an enquiry, and every enquiry opens WhatsApp with a message already typed.
- Phone first. The owners will open the link on their phones before anything else.
- Static site on Vercel. No backend, no database, no environment variables, no API keys.

It is one of two separate demos:

| Project | Repo / Vercel project | Builder | Purpose |
|---|---|---|---|
| Website (this repo) | `arena-jewels-website` | Neeraj | Public showcase; defines the design language |
| Business system | `arena-jewels-system` | Aditya | Owner app for designs, quotes, orders, stock, money (browser storage only) |

The two repos share no code. See "Design language handoff" below.

## Team and ownership

| Person | Role on this repo |
|---|---|
| Neeraj | Builds the website single-handedly: asset preparation, design language, every page, deployment |
| Aditya | Joint QA and testing with Neeraj; reviews pull requests; receives the design language at design freeze |
| Arbaaz | OnShore Labs contact with the client; supplies client details (hours, owner names, original logo) and deadlines |

## Design language handoff

The website defines the design language (colours, fonts, type scale, spacing, motion, logo, core components). When the **design freeze** is signed off (see [Design freeze checklist](docs/02-design.md#design-freeze-checklist)), the tokens and core component files are **copied** into `arena-jewels-system`. They are not published as a shared package. After the freeze, any change to a token is made in both repos by hand and noted in both changelogs.

## Confirmed client details

| Item | Value |
|---|---|
| WhatsApp (business) | +91 88669 98108 |
| Address | Arena Jewels, The Jewels Building, next to Roxy Theatre, Charni Road, Mumbai |
| Instagram | https://www.instagram.com/arenajewels_ |
| Footer credit | "Crafted by OnShore Labs" stays |
| Test WhatsApp number | Any number; kept as a clearly marked test value in `src/config/site.config.ts` |

All of these live in one file: `src/config/site.config.ts` ([data model](docs/04-database.md#siteconfigts)).

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
npm run test:e2e   # Playwright smoke tests
```

Full setup: [docs/09-setup.md](docs/09-setup.md).

## Documentation

| Doc | What it decides |
|---|---|
| [01 Product requirements](docs/01-prd.md) | Pages, sections, acceptance criteria, content rules, scope |
| [02 Design language](docs/02-design.md) | Tokens, type, components, motion, logo, design freeze |
| [03 Architecture](docs/03-architecture.md) | Stack, folders, rendering, image and video pipelines |
| [04 Content data model](docs/04-database.md) | `Piece` type, names register, `site.config.ts`, asset naming |
| [05 Links and metadata](docs/05-api.md) | WhatsApp link contract and messages, Maps embed, Open Graph |
| [06 Rules for AI agents](docs/06-agents.md) | Copy into `AGENTS.md` / `CLAUDE.md` |
| [08 Implementation plan](docs/08-implementation.md) | Build order, milestones, owners |
| [09 Setup](docs/09-setup.md) | Tools, install, scripts, deploy, asset commands |
| [10 Feature development](docs/10-feature-development.md) | Adding pages, sections, pieces; branch and PR flow |
| [11 Security](docs/11-auth-security.md) | No data, no secrets, licences, headers |
| [12 MCP servers](docs/12-mcp.md) | Figma, Context7, browser, GitHub tooling |
| [13 Integrations](docs/13-integrations.md) | WhatsApp, Maps, Instagram, stock media, fonts, Vercel |
| [14 Testing and QA](docs/14-testing-qa.md) | Width matrix, devices, checklist, smoke tests |
| [15 Debugging](docs/15-debugging.md) | Known problems and fixes |

## Hard rules (summary)

1. No prices anywhere, in any form.
2. Catalogue pages 6, 7, 10 and 18 never appear on the website.
3. Catalogue photos are only cropped, resized and compressed. Never edited, recoloured or AI-modified.
4. No invented facts (founding year, owner names, awards, client counts, opening hours).
5. No lorem ipsum, no placeholder images, no "coming soon", no console errors.
6. Karat (K) for gold purity, carat (ct) for stone weight. Indian formats throughout.
7. No pop-ups, newsletter, chat widgets, cookie banners or trackers.

## Status

Branch `demo-ui`: the v2 demo build (Next.js 16, Motion, Lenis), made with the Onshore brand-site method. Concept: "the design sheet, and the butter paper laid over it". Preview: https://arena-jewels-v2.vercel.app (noindex).

- Concept, tokens and decisions: [`PRODUCT.md`](PRODUCT.md), [`DESIGN.md`](DESIGN.md) (see "Direction change, 2 Dec 2026"), [`PLAN.md`](PLAN.md), [`docs/02-design.md`](docs/02-design.md).
- Still open: the three approval renders from the sketches, real craft footage, the original logo file, a test WhatsApp number (links use the business number), Playwright smoke tests (`npm run test:e2e` is not set up yet).
- Needs Aditya's sign-off: the young-audience direction, Rozha One + Manrope, the pinned catalogue reel and Lenis.

## Source files

The original files from Arena Jewels (catalogue PDF, sketches PDF, logo photo, confirmed-details checklist) are in [`source/`](source/README.md). Read its rules before exporting anything from them.
