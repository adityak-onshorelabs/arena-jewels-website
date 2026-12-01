# Debugging

Project: Arena Jewels website demo · Owner: Neeraj · Status: Draft · Updated: 1 Dec 2026

Known problems for this kind of site and how to fix them. Check this table before spending time on a bug, and add a row whenever a new one is solved.

## 1. Known problems and fixes

| # | Symptom | Cause | Fix |
|---|---|---|---|
| D1 | iPhone opens the hero video full-screen with player controls | `playsinline` missing from the rendered HTML, or video not muted | Render `<video muted playsInline autoPlay loop>` in server HTML. Also set `video.muted = true` in JS before `play()` (React does not always reflect `muted` as an attribute) |
| D2 | Video does not autoplay (iPhone Low Power Mode, Android Data Saver, some laptops) | Browser blocks autoplay | Catch the `play()` promise rejection and keep the poster. Never show a play button or error on the hero |
| D3 | Black or blank flash before the video starts; poster flashes again on loop | Native `poster` loads late; video element shown before first frame | Render the poster with `next/image` (priority) as a layer under the video; fade the video in on the `playing` event, not on `loadeddata`. Poster must be the exact first frame |
| D4 | Hero height jumps when the iPhone address bar hides | `100vh` equals the large viewport on iOS | Use `100svh` for the hero (with `100vh` fallback); never resize the hero on scroll |
| D5 | Pinned Sketch to Heirloom stutters, jumps or unpins early on iPad or iOS | Lenis or JS pinning fighting native touch scroll; `overflow: hidden` on an ancestor breaks `position: sticky` | Lenis only on laptop (`pointer: fine`, 1024 px+). Use CSS `position: sticky`; no ancestor of the sticky stage may have `overflow` other than `visible` (use `overflow-x: clip` on `body` instead of `hidden`). Pinned version only from 1024 px |
| D6 | Before/after slider blocks the page from scrolling on phone, or drags when scrolling | Wrong `touch-action`, or listening to `touchmove` on the whole card | `touch-action: pan-y` on the slider area; start dragging only after horizontal movement exceeds vertical; pointer capture on the handle |
| D7 | Hydration mismatch warning in the console | Values that differ between server and client: `Date`, `Math.random`, `window` checks during render, `matchMedia` in initial state | Compute these in `useEffect`; default to the server-safe value (e.g. render poster, no video `src`); no randomness in featured or related lists |
| D8 | Layout shifts while images load (CLS) | Missing `width`/`height`, or `fill` without a sized parent | Always pass intrinsic `width`/`height` from `Piece` data, or `fill` inside a parent with a fixed `aspect-ratio` |
| D9 | Sideways scroll on phones | An element wider than the viewport: `100vw` elements (include the scrollbar width), negative margins, long words, the featured strip, motion `x` offsets | Find it with `* { outline: 1px solid red }` or the console snippet in [14](14-testing-qa.md#2-width-matrix). Use `w-full` not `w-screen`; `overflow-x: clip` on the strip wrapper; `overflow-wrap: anywhere` on long text |
| D10 | `next/image` blurry, or downloads a huge file on phones | Missing or wrong `sizes`; source too small | Set `sizes` per [03](03-architecture.md#4-image-pipeline). Source images at least 2000 px on the long side |
| D11 | `next/image` error "missing required width" or "fill parent must be positioned" | `fill` without `position: relative` parent, or remote-style usage | Parent `relative` with a set size or aspect ratio |
| D12 | WhatsApp message cut off after `&`, `#` or a line break, or shows `+` instead of spaces | Message not encoded, or encoded with `URLSearchParams` (uses `+`) | Always use `buildWhatsAppLink` (`encodeURIComponent`). Test with a piece name containing a space and a form answer containing `&` |
| D13 | WhatsApp opens but with no message | Number in wrong format (`+`, spaces, leading `0`) | `e164` digits only, `91` first ([05](05-api.md#1-whatsapp-link-contract)) |
| D14 | Old or missing preview when a link is shared on WhatsApp | WhatsApp caches previews per URL; OG image too large or relative URL | Check `og:image` is absolute and under 300 KB. To see a fresh preview while testing, share the URL with a new query string (`?v=2`). Use the Facebook Sharing Debugger to re-scrape (WhatsApp uses similar Open Graph scraping) |
| D15 | Scroll position lost after closing the phone menu (iPhone) | Body scroll lock using `position: fixed` without restoring `scrollY` | Save `window.scrollY` on open; on close restore with `window.scrollTo(0, saved)`; stop and restart Lenis around the menu |
| D16 | Floating WhatsApp button hidden behind the iPhone home bar | No safe-area inset | `viewport-fit=cover` in viewport, `bottom: calc(16px + env(safe-area-inset-bottom))` |
| D17 | Fonts flash or swap late | Fonts loaded by `<link>` or wrong variable | Only `next/font`, applied on `<html>` via `` className={`${serif.variable} ${sans.variable}`} `` |
| D18 | Google Map is blank in production but works locally | CSP `frame-src` missing the Maps host | Add the host to `frame-src` ([11](11-auth-security.md#4-security-headers)) |
| D19 | `useSearchParams` build error on `/collections` | Client hook used without a Suspense boundary in a static page | Wrap the filter component in `<Suspense>` |
| D20 | Reveal animations never trigger on short pages or in Playwright | `amount` threshold too high, or element already in view at load | `viewport={{ once: true, amount: 0.2 }}`; Playwright tests use `reducedMotion: 'reduce'` |

## 2. Debugging tools

| Need | Tool |
|---|---|
| Real iPhone Safari console | Connect to a Mac, enable Web Inspector on the iPhone (Settings → Safari → Advanced), Safari → Develop menu |
| Real Android Chrome console | USB debugging on, then `chrome://inspect` on the laptop |
| Phone on local dev server | `npm run dev -- -H 0.0.0.0`, open `http://<laptop-ip>:3000` |
| Slow 4G | Chrome DevTools → Network → "Slow 4G"; and a real phone on mobile data |
| Layout shift sources | DevTools → Performance panel → Layout shifts |
| Reduce motion in DevTools | Rendering tab → "Emulate CSS media feature prefers-reduced-motion" |
| Browser checks by agent | Claude in Chrome or Playwright MCP ([12](12-mcp.md)) |

## 3. Bug log

When a bug takes more than 30 minutes to fix, add a row to the table above with the symptom, cause and fix, in the same PR as the fix.
