# Media licences

Project: Arena Jewels website demo · Owner: Neeraj · Updated: 1 Dec 2026

Every media file in `public/media` and `public/brand`, where it came from and under what terms (docs/13-integrations.md §4).

No stock media is used yet. Coverr and Pexels were searched for a "craftsman's hands" or diamond clip on 1 Dec 2026: Coverr had nothing suitable (coins, makeup, market stalls), and Pexels refused automated access. The videos below are instead cut from the client's own catalogue photos (crop, resize and slow camera move only, `scripts/build-videos.sh`). To be confirmed with Aditya; a stock clip can replace `craft-*` later without code changes.

| File | Used on | Source | Link | Creator | Licence | Prepared |
|---|---|---|---|---|---|---|
| public/media/catalogue/catalogue-NN.jpg (16 files: 01–05, 08, 09, 11–17, 19, 20) | Collections, piece pages, Home, Bespoke, About | Arena Jewels catalogue PDF, embedded photos copied byte for byte | source/NECKLACE_CATLOUGE.pdf | Arena Jewels | Client-owned | 1 Dec 2026 |
| public/media/sketches/sketch-1.jpg, sketch-2.jpg, sketch-3.jpg | Sketch to Heirloom, piece pages, Bespoke, About | Arena Jewels design sketches PDF, cropped | source/Design_Sketches.pdf | Arena Jewels | Client-owned | 1 Dec 2026 |
| public/media/video/hero-desktop.mp4, hero-mobile.mp4 | Home hero and intro | Catalogue pages 3, 4, 11, 15 | scripts/build-videos.sh | Arena Jewels (photos), OnShore Labs (edit) | Client-owned | 1 Dec 2026 |
| public/media/video/craft-desktop.mp4, craft-mobile.mp4 | Home video break, Bespoke step 4 | Catalogue pages 2, 17, 19 | scripts/build-videos.sh | Arena Jewels (photos), OnShore Labs (edit) | Client-owned | 1 Dec 2026 |
| public/media/posters/*.jpg | Video posters, About image | First frames of the videos above | scripts/build-videos.sh | as above | Client-owned | 1 Dec 2026 |
| public/media/og/og-collections.jpg, src/app/opengraph-image.jpg | Share previews | Hero poster and catalogue page 4 with the logo | scripts/build-og.mjs | as above | Client-owned | 1 Dec 2026 |
| public/brand/*.svg, src/app/icon.svg, src/app/apple-icon.png | Logo, favicon | Rebuilt from source/logo-photo.jpeg using Cormorant Garamond | scripts/build-logo.mjs | OnShore Labs; font by Christian Thalmann | Font: SIL Open Font License 1.1 | 1 Dec 2026 |
| public/media/sketches/product-<slug>.jpg | Sketch to Heirloom | Not made yet (step 2b) | | | | |
