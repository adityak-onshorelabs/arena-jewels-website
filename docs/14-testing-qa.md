# Testing and QA

Project: Arena Jewels website demo · Owner: Neeraj · Status: Draft · Updated: 1 Dec 2026

How the website is tested before handover. QA is done jointly by Aditya and Neeraj: both run the device checks, Aditya owns the final tick on the checklist, Neeraj fixes.

## 1. Who does what

| Activity | Aditya | Neeraj |
|---|---|---|
| Width matrix in the browser | Yes | Yes (during build) |
| Real iPhone Safari | Yes | Yes |
| Real Android Chrome | Yes | Yes |
| Reduce-motion pass | Yes | |
| Content check (prices, banned pages, spelling, karat/carat) | Yes | |
| Lighthouse and 4G test | | Yes |
| Playwright smoke tests | Reviews | Writes and runs |
| Bug fixing | Re-tests | Fixes |

## 2. Width matrix

Test every page at every width. Phones and tablets also in landscape.

| Width | Device class | Portrait | Landscape |
|---|---|---|---|
| 360 px | Small Android | Yes | Yes |
| 390 px | iPhone 13 to 16 | Yes | Yes |
| 430 px | Large iPhone | Yes | Yes |
| 768 px | Tablet | Yes | Yes |
| 1024 px | Tablet landscape, small laptop | Yes | n/a |
| 1280 px | Laptop | n/a | n/a |
| 1440 px | Laptop | n/a | n/a |
| 1920 px | Desktop | n/a | n/a |

At each: no sideways scroll, no cut-off text, no text under 14 px on phones, nothing under the notch, home bar or keyboard, hero fills edge to edge.

To find sideways scroll quickly, run in the console: `document.querySelectorAll('*').forEach(e => { if (e.scrollWidth > document.documentElement.clientWidth) console.log(e) })`, or add a temporary `* { outline: 1px solid red }`.

## 3. Real devices

- At least one iPhone (Safari) and one Android phone (Chrome), on mobile data and on Wi-Fi.
- Open the production link in a private window, as the owners will.
- Test WhatsApp links with WhatsApp installed; on a laptop, check WhatsApp Web opens.
- Share three links (Home, a piece, Visit Us) in a WhatsApp chat and check the preview image and title.

## 4. Reduce motion

- iPhone: Settings → Accessibility → Motion → Reduce Motion. Android: Settings → Accessibility → Remove animations. macOS: System Settings → Accessibility → Display → Reduce motion. Windows: Settings → Accessibility → Visual effects → Animation effects off.
- Expected: still images instead of videos, no scroll animations, no smooth scroll, Sketch to Heirloom shows static pairs on laptop, slider still works on phone ([02](02-design.md#reduce-motion-prefers-reduced-motion-reduce)).

## 5. Handover checklist

From the brief, section 11 (Both projects and Website). An unticked item means the work is not done.

### Both projects
- [ ] Deployed on Vercel; the link opens in a private browser window on a phone with no errors.
- [ ] Tested on a real iPhone (Safari) and a real Android phone (Chrome), and on a laptop, at every width in section 2.
- [ ] No sideways scrolling, no cut-off text, nothing under the notch or keyboard on any screen.
- [ ] Brand colours, fonts and the rebuilt SVG logo used everywhere; the logo photo is not used as a logo.
- [ ] No spelling mistakes, no placeholder text or images, no "coming soon", no console errors.
- [ ] Rupees in Indian format, karat (K) for gold and carat (ct) for stones, dates like "12 Dec 2026". (On the website: no rupee amounts at all.)

### Website
- [ ] Hero video fills the whole screen edge to edge on phone, tablet and laptop, plays on iPhone without going full-screen, and has a poster image.
- [ ] Sketch to Heirloom works as a scroll animation on laptop and a finger-drag slider on phone, for all 3 sketches.
- [ ] Catalogue pages 6, 7, 10 and 18 appear nowhere on the website.
- [ ] No prices anywhere.
- [ ] Every Enquire button opens WhatsApp with the right piece name, code and link already typed, on phone and laptop.
- [ ] Visit Us form opens WhatsApp with the three answers typed in.
- [ ] Sharing any page link on WhatsApp shows the Arena Jewels image and title.
- [ ] A list of every stock video and photo used, with its source link and licence.
- [ ] First screen loads in under 3 seconds on a 4G phone.

### Added for this repo
- [ ] `siteConfig.whatsapp.useTest` is `false` on production; links go to +91 88669 98108.
- [ ] "Crafted by OnShore Labs" in the footer links to the right URL.
- [ ] No `TBD` or `TEST` text visible anywhere on screen.
- [ ] Reduce-motion pass done on iPhone and laptop.
- [ ] 404 page reached from a wrong URL is brand-styled.

## 6. Performance

| Metric | Target | How |
|---|---|---|
| First screen visible | Under 3 s on a normal 4G phone | Real phone on mobile data, private window, stopwatch from tap to hero poster + headline |
| Lighthouse mobile (Home, Collections, a piece) | Performance 90+, Accessibility 95+, Best Practices 95+, SEO 90+ (SEO reduced by `noindex` is expected) | Chrome DevTools Lighthouse, mobile, simulated throttling, on the production URL |
| LCP | Under 2.5 s | Lighthouse / PageSpeed Insights |
| CLS | Under 0.1 | Lighthouse |
| Hero video | Desktop under 4 MB, phone under 2 MB | File sizes |
| JS on Home | As small as possible; no unused libraries | `next build` output |

## 7. Playwright smoke tests

`tests/smoke.spec.ts`, run with `npm run test:e2e` against `npm run build && npm start` (configured as `webServer` in `playwright.config.ts`). Projects: Chromium at 390 × 844 and 1440 × 900, WebKit at 390 × 844.

| Test | Checks |
|---|---|
| Pages load | `/`, `/collections`, `/bespoke`, `/about`, `/visit` and every allowed piece page return 200 and show an `h1` |
| No console errors | Collect `console` messages of type `error` and `pageerror` events on every page; expect none |
| WhatsApp links | Every `a[href^="https://wa.me/"]` uses the active number and decodes to one of the messages in [05](05-api.md#messages); on piece pages the message contains the piece name, code and full URL |
| Visit form | Fill the three fields, submit, assert the opened URL (intercept `window.open` or the link) contains all three answers |
| Banned pages absent | No `img`/`source` `src` or `srcset` containing `catalogue-06`, `catalogue-07`, `catalogue-10`, `catalogue-18` on any page; their codes return 404 |
| No prices | Page text of every page contains no `₹` and none of the whole words "price", "prices", "sale", "discount" (case-insensitive). "offer" is not checked because the brief's FAQ uses it |
| Unknown slug | `/collections/not-a-piece` shows the 404 page |
| No sideways scroll | At 360 px, `document.documentElement.scrollWidth <= clientWidth` on every page |
| Metadata | Every page has `og:title`, `og:image` (absolute URL) and `og:description` |

Smoke tests do not replace real-device testing.

## 8. Bug reports

One GitHub issue per bug, label `bug` plus severity. Title: `[Page] short description`.

```markdown
**Page / URL:** /collections/<slug>
**Device / browser:** iPhone 15, Safari 18, portrait
**Width:** 390 px
**Steps:**
1. Open the page
2. Tap "Enquire on WhatsApp"
**Expected:** WhatsApp opens with the piece name, code and link
**Actual:** Code missing from the message
**Screenshot / recording:** (attach)
**Severity:** High | Medium | Low
```

| Severity | Meaning | Rule |
|---|---|---|
| High | Broken action, wrong content (price, banned page, wrong number), crash, sideways scroll | Fix before handover |
| Medium | Visible visual fault, slow load, animation glitch | Fix before handover |
| Low | Polish | Fix if time allows; list in the handover note |
