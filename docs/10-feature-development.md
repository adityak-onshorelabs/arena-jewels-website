# Feature Development

Project: Arena Jewels website demo · Owner: Neeraj · Status: Draft · Updated: 1 Dec 2026

How work moves from idea to `main`: recipes for the common changes, branch and commit naming, and the review and merge rules. Neeraj writes the code; Aditya reviews every PR.

## 1. Before starting anything

- Is it in the brief or [01-prd.md](01-prd.md)? If not, ask Arbaaz before building it.
- Does it need a new package, page, data field or token? Ask first ([06](06-agents.md)).

## 2. Recipes

### Add a page

New pages are only added if the brief or Arbaaz asks for them.

1. Create `src/app/<route>/page.tsx` as a server component.
2. Export `metadata` (title, description, OG image) following [05](05-api.md#4-page-metadata-and-open-graph).
3. Put its copy in `src/content/copy.ts`.
4. Build sections from existing components; wrap each in `Reveal`.
5. Add the link to the header, phone menu and footer only if it is a main page.
6. Add the route to the Playwright page list in `tests/smoke.spec.ts`.
7. Check all 8 widths and reduce-motion.

### Add a Home section

1. Create `src/components/home/<SectionName>.tsx`.
2. Use tokens for spacing (section padding `py-24 lg:py-32` style values from [02](02-design.md#4-spacing)) and type.
3. If it has video, use `BackgroundVideo`; add files and posters per [04](04-database.md#asset-naming).
4. Insert it in `src/app/page.tsx` in the order defined in [01](01-prd.md#7-home-page-top-to-bottom). Do not reorder sections without asking.
5. Check reduce-motion and the 360 px width first.

### Add a piece

1. Prepare the image(s) ([09](09-setup.md#asset-preparation)); never from catalogue pages 6, 7, 10 or 18.
2. Add the name and code to the names register in [04](04-database.md#names-register) and tell Aditya (the system must match).
3. Add the entry to `src/content/pieces.ts` with every field of `Piece`, including `width`, `height` and `alt`.
4. Write `line` (one line) and `story` (2 to 3 sentences) in the brand tone. No prices or specific promises.
5. Prepare its 1200 × 630 share image.
6. `npm run build`: `validatePieces` must pass.
7. Open `/collections`, check it under the right filter chips, open its page, tap "Enquire on WhatsApp" and check the message.

## 3. Branches

`main` is always deployable and is the Vercel production branch. Work on short-lived branches:

| Prefix | Use | Example |
|---|---|---|
| `feat/` | New section, component or page | `feat/sketch-to-heirloom` |
| `fix/` | Bug from QA | `fix/hero-video-ios-fullscreen` |
| `content/` | Copy, pieces, media | `content/piece-stories` |
| `design/` | Tokens, components, logo | `design/button-states` |
| `chore/` | Setup, deps, config | `chore/playwright-setup` |
| `docs/` | Docs only | `docs/update-names-register` |

## 4. Commits

Conventional Commits, present tense, short:

```text
feat(home): add pinned Sketch to Heirloom for laptop
fix(header): keep scroll position after phone menu closes
content(pieces): add stories for catalogue pages 11 to 16
design(tokens): freeze type scale
```

One logical change per commit. Never commit raw assets, the banned catalogue pages, `.env` files or `.vercel/`.

## 5. Pull requests

1. Push the branch and open a PR to `main` (`gh pr create`).
2. PR description: what changed, why, screenshots at 390 px and 1440 px, preview URL, checklist below.
3. Aditya reviews. For PRs Aditya opens (for example docs or test changes), Neeraj reviews.
4. The reviewer opens the Vercel preview on a real phone for any visual change.
5. Squash and merge once approved and the checklist is ticked. Delete the branch.

## 6. Pre-merge checklist

Copy into every PR description:

```markdown
- [ ] Matches the acceptance criteria in docs/01-prd.md
- [ ] Uses design tokens and existing components; no hard-coded colours or sizes
- [ ] `npm run lint`, `npm run typecheck`, `npm run build` pass
- [ ] `npm run test:e2e` passes
- [ ] Checked at 360, 390, 430, 768, 1024, 1280, 1440, 1920 px; no sideways scroll
- [ ] Checked on the preview URL on a real phone (visual changes)
- [ ] Reduce-motion checked (motion or video changes)
- [ ] No console errors or warnings
- [ ] No prices, no banned catalogue pages, no invented facts, no placeholder text
- [ ] Karat (K) / carat (ct), Indian spelling and formats correct
- [ ] Docs updated if a decision changed (and the system notified if a token changed)
```

## 7. After design freeze

Changes to anything in the [Design freeze checklist](02-design.md#design-freeze-checklist) need agreement from both Neeraj and Aditya, a `design/` branch, and a note in the PR naming the files Aditya must copy into `arena-jewels-system`.
