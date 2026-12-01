# Rules for AI Coding Agents

Project: Arena Jewels website demo · Owner: Neeraj · Status: Draft · Updated: 1 Dec 2026

Rules for Claude Code and any other AI coding agent working in this repo. Everything below the line can be copied as-is into `AGENTS.md` or `CLAUDE.md` at the repo root.

---

# Arena Jewels website: agent rules

Frontend-only Next.js showcase site for Arena Jewels, a bespoke jewellery house in Mumbai. Pitch demo by OnShore Labs. Built by Neeraj; QA by Aditya and Neeraj. It sells nothing: the only action is a WhatsApp enquiry.

## Read first, in this order

1. `docs/01-prd.md`: pages, sections, acceptance criteria, content rules.
2. `docs/02-design.md`: tokens, type, components, motion. Use tokens; never hard-code colours or sizes.
3. `docs/03-architecture.md`: folders, rendering, media pipelines.
4. `docs/04-database.md`: `Piece` type, names register, `site.config.ts`.
5. `docs/05-api.md`: WhatsApp messages (some are verbatim and must not change).
6. `docs/14-testing-qa.md` and `docs/15-debugging.md` before saying anything is done.

## Stack

Next.js App Router, TypeScript strict, Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`), Motion (`motion/react`), Lenis (laptop only), `next/image`, `next/font/google` (Cormorant Garamond, Inter), Playwright. npm. Deployed on Vercel as `arena-jewels-website`.

## Conventions

- Server components by default. Add `'use client'` only for state, effects, scroll or pointer handling.
- Pages read pieces only through `src/lib/pieces.ts` (`getWebsitePieces`, `getPieceBySlug`, `getRelated`, `getFeatured`). Never import the raw pieces array in a component.
- Business details (WhatsApp, address, hours, Instagram, URLs) only from `src/config/site.config.ts`.
- WhatsApp links only from `buildWhatsAppLink` and `whatsappMessages` in `src/lib/whatsapp.ts`.
- Copy lives in `src/content/copy.ts`, not inline in components.
- Components: PascalCase files, one component per file, props typed with an interface.
- Tailwind utilities with design tokens (`bg-ivory`, `text-gold`, `font-serif`). No arbitrary hex values. No inline styles except computed motion values.
- Images: `next/image` with `width`, `height` (or `fill` + `sizes`) and meaningful `alt`.
- Videos: `BackgroundVideo` component only (it handles `muted`, `playsInline`, posters, phone file, reduce-motion).
- Animations: variants from `src/lib/motion.ts`; durations 0.6 to 1.2 s; respect `prefers-reduced-motion`.
- No randomness during render (causes hydration mismatches).

## Hard rules

1. **No prices.** No "₹", "price", "starting from", "sale", "discount" or sales "offers" anywhere on the site, including metadata and alt text. (The brief's FAQ question "Do you offer natural and lab-grown diamonds?" is the one allowed use of "offer".)
2. **Banned catalogue pages.** Pages 6, 7, 10 and 18 must never render, be routed, be referenced by an image path or be placed in `public/`. They exist in `pieces.ts` only with `websiteAllowed: false` and no images.
3. **Catalogue photos** are only cropped, resized and compressed. Never edit, recolour, upscale with AI or generate variants.
4. **No invented facts.** No founding year, owner names, awards, client counts, opening hours, delivery times, certification bodies or gold rates. If copy needs a fact that is not in the docs, stop and ask.
5. **No lorem ipsum, placeholder images, "coming soon", TODO text on screen, or broken links.**
6. **Karat vs carat.** Gold purity is karat, written 9K, 14K, 18K. Stone weight is carat, written ct. Never mix them.
7. **Indian formats.** Indian English spelling (jewellery, colour, centre, personalised, licence as a noun). Dates "12 Dec 2026". Mobile numbers "+91 88669 98108".
8. **No environment variables, API keys or secrets.** Nothing that can break after deploy.
9. **No new features, pages, packages, fields or sections without asking.** No CMS, analytics, cookies, local storage state, pop-ups, newsletter, chat widgets, cookie banners, blog, extra languages.
10. **Tone.** Quiet, confident, warm. Few words. No exclamation marks, no emojis.
11. **Phone first.** No sideways scroll at any width. No text under 14 px on phones. Respect safe-area insets.
12. **Brief messages are verbatim.** Do not reword the floating button or piece enquiry WhatsApp messages.
13. **Design tokens are frozen after design freeze.** A token change must be agreed and mirrored in `arena-jewels-system`.

## Commands

```bash
npm run dev         # local dev server
npm run lint        # ESLint
npm run typecheck   # tsc --noEmit
npm run build       # must pass with zero errors and zero warnings we added
npm run test:e2e    # Playwright smoke tests
```

## Definition of done

A change is done only when all of these are true:

- [ ] Matches the acceptance criteria in `docs/01-prd.md` for that section.
- [ ] Uses design tokens and existing components; nothing hard-coded.
- [ ] `npm run lint`, `npm run typecheck`, `npm run build` and `npm run test:e2e` pass.
- [ ] Checked in the browser at 360, 390, 768, 1024 and 1440 px at least; no sideways scroll; no console errors or warnings.
- [ ] Reduce-motion checked if the change has motion or video.
- [ ] No prices, no banned pages, no invented facts, no placeholder text.
- [ ] Screenshots at phone and laptop width attached to the PR.
- [ ] Docs updated if a decision changed.

## When unsure

Ask. Do not pick between two readings of the brief silently, and do not add something "nice to have".
