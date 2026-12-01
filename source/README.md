# Source files from Arena Jewels

Files received from the client on WhatsApp (1 Dec 2026). Originals: do not edit them in place. Everything made from them (crops, exports, product images) goes to `raw/` (gitignored) and finished files go to `public/media/`.

| File | What it is | Used for |
|---|---|---|
| `NECKLACE_CATLOUGE.pdf` | 20 pages, one product photo per page, no text. Pages 9, 17 and 18 also show matching earrings; page 9 also a bangle and ring | Website: Collections and piece pages. System: Design Master photos |
| `Design_Sketches.pdf` | 3 sheets of hand-drawn sketches: triangle necklace (brushed gold), serpent cuff bangle, four earring designs | Website: Sketch to Heirloom. System: New Design from Sketch |
| `logo-photo.jpeg` | Photo of the ARENA JEWELS gold wordmark on ivory paper | Reference only for the rebuilt SVG logo. Never used as the logo |
| `client-checklist.txt` | Confirmed details: WhatsApp number, store address, Instagram link, footer credit, GST 3% | Config values |

## Rules

- Catalogue pages 6, 7, 10 and 18 follow signature designs of famous jewellery houses. They may be used inside the system's Design Master only. Never export them into `public/` of the website, never render them on the website, and never commit images cut from them to the website repo.
- This folder is never served: it is outside `public/` and nothing imports it.
- Catalogue photos: crop, resize and compress only. No recolouring or AI edits.
- Keep this repo private. If it ever needs to be public, remove this folder from the history first.
