// Rebuilds the Arena Jewels wordmark as outlined SVG (docs/02-design.md §10).
// Font: Cormorant Garamond (OFL), downloaded to raw/fonts/ (gitignored):
//   curl -L -o raw/fonts/CormorantGaramond.ttf "https://raw.githubusercontent.com/google/fonts/main/ofl/cormorantgaramond/CormorantGaramond%5Bwght%5D.ttf"
import opentype from 'opentype.js';
import { readFileSync, writeFileSync } from 'node:fs';

const buf = readFileSync('raw/fonts/CormorantGaramond.ttf');
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
const r = (n) => Math.round(n * 100) / 100;

function textPath(text, x, baseline, size, tracking = 0) {
  let d = '';
  let cx = x;
  const glyphs = font.stringToGlyphs(text);
  glyphs.forEach((g, i) => {
    d += g.getPath(cx, baseline, size).toPathData(2);
    cx += (g.advanceWidth / font.unitsPerEm) * size + (i < glyphs.length - 1 ? tracking : 0);
  });
  return { d, width: cx - x };
}
const measure = (text, size, tracking = 0) => textPath(text, 0, 0, size, tracking).width;

// A four-point star centred at (cx, cy)
function star(cx, cy, R, rIn = R * 0.18) {
  const p = [];
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI / 4) * i - Math.PI / 2;
    const rad = i % 2 === 0 ? R : rIn;
    p.push(`${r(cx + rad * Math.cos(a))} ${r(cy + rad * Math.sin(a))}`);
  }
  return `M${p.join('L')}Z`;
}
const circle = (cx, cy, rad) =>
  `M${r(cx - rad)} ${r(cy)}a${rad} ${rad} 0 1 0 ${r(rad * 2)} 0a${rad} ${rad} 0 1 0 ${r(-rad * 2)} 0Z`;
// A diamond: ring plus a small inner facet dot
const gem = (cx, cy, rad) =>
  circle(cx, cy, rad) +
  ` M${r(cx - rad * 0.55)} ${r(cy)}a${rad * 0.55} ${rad * 0.55} 0 1 1 ${r(rad * 1.1)} 0a${rad * 0.55} ${rad * 0.55} 0 1 1 ${r(-rad * 1.1)} 0Z`;

// ---- Wordmark geometry
const capSize = 200;
const arenaTracking = 6;
const arenaW = measure('ARENA', capSize, arenaTracking);
const padX = 70;
const W = Math.ceil(arenaW + padX * 2);
const arenaBase = 210;
const arena = textPath('ARENA', padX, arenaBase, capSize, arenaTracking);

const jSize = capSize * 0.3;
const jTracking = jSize * 0.6;
const jW = measure('JEWELS', jSize, jTracking);
const jBase = arenaBase + 90;
const jX = (W - jW) / 2;
const jewels = textPath('JEWELS', jX, jBase, jSize, jTracking);

// Glyph metrics for placing ornaments
const capH = (font.charToGlyph('A').getBoundingBox().y2 / font.unitsPerEm) * capSize;
const aAdv = (font.charToGlyph('A').advanceWidth / font.unitsPerEm) * capSize;
const rAdv = (font.charToGlyph('R').advanceWidth / font.unitsPerEm) * capSize;

// Swash: tail left of the first A, sweeping up through it and down under the R
const sx0 = padX - 48,
  sy0 = arenaBase - 6;
const swash =
  `M${r(sx0)} ${r(sy0)}` +
  `C${r(padX + 10)} ${r(sy0 - 4)} ${r(padX + aAdv * 0.35)} ${r(arenaBase - capH * 0.55)} ${r(padX + aAdv * 0.9)} ${r(arenaBase - capH * 0.6)}` +
  `C${r(padX + aAdv + rAdv * 0.5)} ${r(arenaBase - capH * 0.64)} ${r(padX + aAdv + rAdv * 0.45)} ${r(arenaBase - 6)} ${r(padX + aAdv + rAdv * 1.05)} ${r(arenaBase + 4)}`;
const swashGem = gem(padX + aAdv * 0.22, arenaBase - capH * 0.22, 7);

// Sparkle on the crossbar of the last A
const lastAx = padX + arenaW - aAdv;
const sparkX = lastAx + aAdv * 0.6,
  sparkY = arenaBase - capH * 0.4;
const sparkle = star(sparkX, sparkY, 20) + gem(sparkX, sparkY, 6.5);

// Rules either side of JEWELS, ending in tiny stars
const ruleGap = 28,
  ruleLen = Math.min(150, jX - padX - 20);
const ruleY = jBase - jSize * 0.32;
const rules =
  `M${r(jX - ruleGap - ruleLen)} ${r(ruleY - 0.75)}h${r(ruleLen)}v1.5h${r(-ruleLen)}Z` +
  `M${r(jX + jW + ruleGap)} ${r(ruleY - 0.75)}h${r(ruleLen)}v1.5h${r(-ruleLen)}Z` +
  star(jX - ruleGap - ruleLen - 10, ruleY, 9) +
  star(jX + jW + ruleGap + ruleLen + 10, ruleY, 9);

const H = jBase + 40;
const colours = { gold: '#A57C3B', black: '#0E0E0E', ivory: '#F5EFE6' };

for (const [name, fill] of Object.entries(colours)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Arena Jewels"><g fill="${fill}"><path d="${arena.d}"/><path d="${jewels.d}"/><path d="${swashGem}" fill-rule="evenodd"/><path d="${sparkle}" fill-rule="evenodd"/><path d="${rules}"/></g><path d="${swash}" fill="none" stroke="${fill}" stroke-width="3.2" stroke-linecap="round"/></svg>\n`;
  writeFileSync(`public/brand/logo-${name}.svg`, svg);
}

// Square mark: the A with its sparkle
const mSize = 220;
const mA = textPath('A', 0, 0, mSize);
const bb = font.charToGlyph('A').getPath(0, 0, mSize).getBoundingBox();
const mW = bb.x2 - bb.x1,
  mH = bb.y2 - bb.y1;
const side = Math.ceil(Math.max(mW, mH) + 60);
const ox = (side - mW) / 2 - bb.x1,
  oy = (side - mH) / 2 - bb.y1;
const markA = textPath('A', ox, oy, mSize).d;
const mSpark = star(ox + mA.width * 0.5, oy - mH * 0.33, 22) + gem(ox + mA.width * 0.5, oy - mH * 0.33, 7);
const mark = (fill, bg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${side} ${side}">${bg ? `<rect width="${side}" height="${side}" fill="${bg}"/>` : ''}<g fill="${fill}"><path d="${markA}"/><path d="${mSpark}" fill-rule="evenodd"/></g></svg>\n`;
writeFileSync('public/brand/mark-gold.svg', mark('#A57C3B'));
writeFileSync('src/app/icon.svg', mark('#C9A66B', '#0E0E0E'));
writeFileSync('raw/apple-icon-source.svg', mark('#C9A66B', '#0E0E0E'));
console.log({ W, H, side });
