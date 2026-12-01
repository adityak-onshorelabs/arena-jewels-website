# Setup

Project: Arena Jewels website demo · Owner: Neeraj · Status: Draft · Updated: 1 Dec 2026

How to create, run and deploy the project from nothing, and how to prepare the photos and videos. The package manager is npm; there are no environment variables.

## 1. Prerequisites

| Tool | Version | Why |
|---|---|---|
| Node.js | 22 LTS or newer | Next.js runtime |
| npm | Comes with Node | Package manager (do not mix with pnpm or yarn) |
| Git + GitHub CLI (`gh`) | Current | Repo, PRs |
| Vercel CLI (optional) | Current, `npm i -g vercel` | Linking and manual deploys |
| ffmpeg | Current | Video compression, posters |
| ImageMagick 7 (`magick`) | Current | Trim, resize, crops |
| Poppler (`pdftoppm`) | Current | Export PDF pages as images |

On Windows these can be installed with Scoop (`scoop install nodejs-lts gh ffmpeg imagemagick poppler`) or winget; on macOS with Homebrew. Check each tool's own install page if a package name differs.

## 2. Create the app

```bash
npx create-next-app@latest arena-jewels-website \
  --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
cd arena-jewels-website
```

Accept the defaults for any other prompt. Then copy this `docs/` folder and `README.md` into the new folder (the docs were written before the code).

## 3. Packages

```bash
npm install motion lenis yet-another-react-lightbox
npm install -D @playwright/test prettier prettier-plugin-tailwindcss
npx playwright install --with-deps chromium webkit
```

Pin exact versions: add `save-exact=true` to `.npmrc` before installing, and commit `package-lock.json`. Do not add other packages without asking ([06](06-agents.md)).

## 4. Scripts (`package.json`)

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "format": "prettier --write .",
    "test:e2e": "playwright test"
  },
  "engines": { "node": ">=22" }
}
```

If the installed Next.js version still generates `"lint": "next lint"`, keep whichever works with that version.

## 5. Folders

```bash
mkdir -p public/brand public/media/{catalogue,sketches,video,posters,stock,og}
mkdir -p src/components/{ui,brand,layout,media,home,collections,bespoke,visit}
mkdir -p src/content src/config src/lib tests
```

Structure and purpose: [03-architecture.md](03-architecture.md#2-folder-structure).

## 6. Run locally

```bash
npm run dev                 # http://localhost:3000
npm run build && npm start  # production build, closest to Vercel
```

To test on a real phone on the same Wi-Fi: `npm run dev -- -H 0.0.0.0`, then open `http://<laptop-ip>:3000` on the phone. Video autoplay and safe-area insets behave the same as production; Open Graph previews need a deployed URL.

## 7. Deploy (Vercel)

1. Push to GitHub (`gh repo create arena-jewels-website --private --source . --push`).
2. In Vercel, "Add New Project", import the repo, name it `arena-jewels-website`. Framework preset: Next.js. No environment variables.
3. Production branch: `main`. Every PR gets a preview URL.
4. Settings to check: [11-auth-security.md](11-auth-security.md#vercel-settings).

CLI alternative: `vercel link` (choose `arena-jewels-website`), then `vercel` for a preview and `vercel --prod` for production.

## Asset preparation

The client's original files are in [`source/`](../source/README.md) (catalogue PDF, sketches PDF, logo photo, checklist). Export into `raw/`, which is gitignored, and copy only finished files into `public/`. Images cut from banned pages 06, 07, 10 and 18 stay in `raw/` and are never committed.

### Catalogue pages

```bash
# Export all 20 pages at 300 dpi -> raw/catalogue-01.jpg … raw/catalogue-20.jpg
pdftoppm -r 300 -jpeg -jpegopt quality=95 source/NECKLACE_CATLOUGE.pdf raw/catalogue

# Trim white margins, cap the long side at 2400 px, compress, strip metadata.
# Banned pages 06, 07, 10, 18 are deliberately not in this list.
for n in 01 02 03 04 05 08 09 11 12 13 14 15 16 17 19 20; do
  magick "raw/catalogue-$n.jpg" -fuzz 8% -trim +repage \
    -resize "2400x2400>" -quality 85 -strip \
    "public/media/catalogue/catalogue-$n.jpg"
done
```

Check each result by eye: the trim must not cut into the bust. Only crop, resize and compress; no other edits.

### Sketches

```bash
pdftoppm -r 300 -jpeg source/Design_Sketches.pdf raw/sketch-sheet
# Crop each design by hand (WxH+X+Y in pixels), keeping the paper background:
magick raw/sketch-sheet-1.jpg -crop 2000x2500+300+200 +repage -resize "2400x2400>" -quality 85 \
  public/media/sketches/sketch-<slug>.jpg
```

Export the AI product image at the same pixel size and framing as its sketch, then save as `product-<slug>.jpg`.

### Share images (1200 × 630)

```bash
magick public/media/catalogue/catalogue-01.jpg -resize "1200x630^" -gravity center \
  -extent 1200x630 -quality 80 -strip public/media/og/og-<slug>.jpg
```

Keep each under 300 KB.

### Videos

```bash
# Desktop: 1920x1080, 25 fps, no audio, under 4 MB
ffmpeg -i source.mp4 -ss 0 -t 14 -an \
  -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=25" \
  -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart \
  public/media/video/hero-desktop.mp4

# Phone: 720x1280 portrait centre crop, under 2 MB
ffmpeg -i source.mp4 -ss 0 -t 14 -an \
  -vf "crop=ih*9/16:ih,scale=720:1280,fps=25" \
  -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart \
  public/media/video/hero-mobile.mp4

# Posters: first frame of each file
ffmpeg -i public/media/video/hero-desktop.mp4 -frames:v 1 -q:v 3 public/media/posters/hero-desktop.jpg
ffmpeg -i public/media/video/hero-mobile.mp4  -frames:v 1 -q:v 3 public/media/posters/hero-mobile.jpg
```

If a file is over the limit, raise `-crf` by 2 and re-run. If the subject is off-centre, change the crop `x` offset (`crop=ih*9/16:ih:<x>:0`).

Optional seamless loop (cross-fades the first second over the last; a 14 s clip becomes 13 s):

```bash
ffmpeg -i clip.mp4 -an -filter_complex \
 "[0:v]trim=0:1,setpts=PTS-STARTPTS[head];[0:v]trim=1:14,setpts=PTS-STARTPTS[body];\
  [body][head]xfade=transition=fade:duration=1:offset=12[v]" \
 -map "[v]" -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart loop.mp4
```

### Logo SVGs

```bash
npx svgo public/brand/*.svg
```

Text must be converted to outlines in the design tool before export.
