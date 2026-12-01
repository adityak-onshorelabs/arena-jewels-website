# Auth and Security

Project: Arena Jewels website demo · Owner: Neeraj · Status: Draft · Updated: 1 Dec 2026

The website has no login, stores no user data and holds no secrets, so its security work is about keeping it that way, protecting the client's designs and media rights, and setting safe defaults on Vercel.

## 1. What the site does not have

| Item | Status |
|---|---|
| Login, accounts, sessions | None |
| Cookies | None set by the site |
| Local storage | Not used for any state (only Lenis or libraries may use memory, never storage) |
| Forms that submit to a server | None. The Visit Us form builds a WhatsApp link in the browser |
| Environment variables, API keys, secrets | None. `.env*` files must not exist in the repo |
| API routes, server actions, middleware | None |
| Third-party trackers, analytics, pixels | None |
| Pop-ups, cookie banners, newsletter, chat widgets | None |

Because nothing is collected or stored, no cookie banner or privacy policy page is needed for the demo.

## 2. Enquiries

- All enquiries go through `https://wa.me/...` links ([05](05-api.md)).
- Form answers exist only in the page until the link opens. They are never logged (no `console.log` of form values), stored or sent elsewhere.
- During build and QA, links use the test number in `site.config.ts` so the client's business number does not receive test messages. Switched to the business number at handover.

## 3. Copyright and licences

### Catalogue pages
- Pages 6, 7, 10 and 18 closely follow signature designs of famous international jewellery houses. They must never be published: not rendered, not routed, not in `public/`, not in OG images, and no image cut from them is ever committed. They exist only inside the original PDF in `source/`, which is never served, and in the gitignored `raw/` folder. The repo stays private; if it ever goes public, remove `source/` from the history first.
- If one is committed by mistake, remove it and rewrite the branch before it reaches `main`; if it reached `main`, tell Aditya and Arbaaz.
- Catalogue photos are the client's property: crop, resize and compress only.

### Stock media
- Only sources whose licence allows free commercial use without attribution requirements we cannot meet (for example Pexels, Coverr). Check the licence page of each source at download time.
- Every clip and photo goes in the licence list ([13](13-integrations.md#stock-media-licence-list)) with its source link, licence and download date.
- No visible brand logos, no faces looking at the camera.

### AI-generated images
- The sketch-to-product images are made from Arena Jewels' own sketches. List the tool used in the licence list.

### Fonts
- Cormorant Garamond and Inter are under the SIL Open Font License; self-hosted by `next/font`.

## 4. Security headers

Set in `next.config.ts` `headers()` for all routes:

| Header | Value |
|---|---|
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `X-Frame-Options` | `DENY` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |
| `Content-Security-Policy` | `default-src 'self'; img-src 'self' data: blob:; media-src 'self'; frame-src https://www.google.com https://maps.google.com; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self'; frame-ancestors 'none'` |

Notes:
- `'unsafe-inline'` for scripts is needed by Next.js without nonces; acceptable for a static demo with no user data. Tighten later if the site becomes the real product.
- In development, Next.js needs `'unsafe-eval'`; apply the CSP only in production builds or add it for dev only.
- Test the Maps iframe and the lightbox after adding the CSP. If Google Maps uses another host for the embed, add it to `frame-src` and record it here.

## 5. Dependency hygiene

- Minimal dependencies (listed in [03](03-architecture.md#1-stack)). No new packages without asking.
- Exact versions (`save-exact=true`), `package-lock.json` committed, `npm ci` in CI and on Vercel.
- Run `npm audit --omit=dev` before design freeze and before handover; fix High and Critical.
- Prefer well-known packages with recent releases; no packages that inject third-party scripts.

## Vercel settings

| Setting | Value |
|---|---|
| Project name | `arena-jewels-website` |
| Framework preset | Next.js |
| Environment variables | None |
| Production branch | `main` |
| Deployment Protection | Production must be public (anyone with the link opens it in a private window). Preview protection may stay on for team-only previews |
| Vercel Analytics / Speed Insights | Off (no trackers) |
| Git access | Only Neeraj and Aditya as members |
| Domain | `arena-jewels-website.vercel.app` unless a custom domain is agreed ([01](01-prd.md#14-open-questions) Q8) |

## 6. Indexing

`robots` is `noindex, nofollow` on every page until the client agrees to public indexing. This keeps an unapproved demo using a real brand out of search results while links still work and preview correctly on WhatsApp.
