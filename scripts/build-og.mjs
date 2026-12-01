// Share images (1200 × 630, under 300 KB): logo over a still from the client's own photos.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
mkdirSync('public/media/og', { recursive: true });

const logo = await sharp('public/brand/logo-ivory.svg', { density: 144 }).resize(520).png().toBuffer();
const shade = Buffer.from(
  `<svg width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#0E0E0E" stop-opacity="0.8"/><stop offset="0.6" stop-color="#0E0E0E" stop-opacity="0.35"/><stop offset="1" stop-color="#0E0E0E" stop-opacity="0.15"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`,
);

async function og(src, out, position = 'centre') {
  await sharp(src)
    .resize(1200, 630, { fit: 'cover', position })
    .composite([{ input: shade }, { input: logo, gravity: 'centre' }])
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(out);
}
await og('public/media/posters/hero-desktop.jpg', 'src/app/opengraph-image.jpg');
await og('public/media/catalogue/catalogue-04.jpg', 'public/media/og/og-collections.jpg');
console.log('ok');
