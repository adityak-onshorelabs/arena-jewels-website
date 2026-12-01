// Prepares website media from source/ (see source/README.md for the rules).
// Catalogue photos: the original embedded JPEGs are copied byte for byte (no re-encode, no edits).
// Pages 6, 7, 10 and 18 are never copied.
// Prerequisite: pdfimages -j source/NECKLACE_CATLOUGE.pdf raw/catalogue/img
//               (sketches) pdfimages -png source/Design_Sketches.pdf raw/sketches/img
//               pdfimages -j source/Design_Sketches.pdf raw/sketches/img
import sharp from 'sharp';
import { copyFileSync, mkdirSync } from 'node:fs';

const BANNED = new Set([6, 7, 10, 18]);
mkdirSync('public/media/catalogue', { recursive: true });
mkdirSync('public/media/sketches', { recursive: true });

for (let page = 1; page <= 20; page++) {
  if (BANNED.has(page)) continue;
  const src = `raw/catalogue/img-${String(page - 1).padStart(3, '0')}.jpg`;
  copyFileSync(src, `public/media/catalogue/catalogue-${String(page).padStart(2, '0')}.jpg`);
}

// Sketch crops: one design per image, white paper kept, 4:5.
const sketches = [
  { file: 'raw/sketches/img-000.png', slug: 'sketch-1', left: 180, top: 410, width: 1440, height: 1800 },
  { file: 'raw/sketches/img-001.png', slug: 'sketch-2', left: 268, top: 490, width: 1200, height: 1500 },
  { file: 'raw/sketches/img-002.png', slug: 'sketch-3', left: 792, top: 247, width: 640, height: 800 },
];
for (const s of sketches) {
  await sharp(s.file)
    .extract({ left: s.left, top: s.top, width: s.width, height: s.height })
    .resize(1200, 1500, { fit: 'cover' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`public/media/sketches/${s.slug}.jpg`);
}
console.log('done');
