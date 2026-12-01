import { existsSync } from 'node:fs';
import path from 'node:path';
import { pieces as allPieces } from '@/content/pieces';
import type { Piece } from '@/content/types';

const BANNED_PAGES = new Set([6, 7, 10, 18]);
const PREFIX = { necklace: 'NK', earrings: 'ER', bangle: 'BG', ring: 'RG', set: 'ST' } as const;
const BANNED_WORDS = /(₹|\bprice\b|\boffer\b|\bsale\b|\bdiscount\b|!)/i;

/** Build-time checks (docs/04-database.md §3). Throws during `next build` if broken. */
export function validatePieces(pieces: Piece[]): void {
  const seen = { slug: new Set<string>(), name: new Set<string>(), code: new Set<string>() };
  for (const p of pieces) {
    for (const key of ['slug', 'name', 'code'] as const) {
      if (seen[key].has(p[key])) throw new Error(`Duplicate ${key}: ${p[key]}`);
      seen[key].add(p[key]);
    }
    if (!p.code.startsWith(`AJ-${PREFIX[p.type]}-`)) throw new Error(`Code prefix does not match type: ${p.code}`);
    if (p.source.kind === 'catalogue' && BANNED_PAGES.has(p.source.page) && p.websiteAllowed)
      throw new Error(`Catalogue page ${p.source.page} must never be on the website`);
    if (!p.websiteAllowed && (p.images.length || p.featured || p.sketch))
      throw new Error(`Hidden piece ${p.code} must have no images and not be featured`);
    if (p.websiteAllowed) {
      if (!p.images.length) throw new Error(`${p.code} has no images`);
      for (const img of [...p.images, ...(p.sketch ? [p.sketch] : [])]) {
        if (/catalogue-(06|07|10|18)\./.test(img.src)) throw new Error(`Banned image used: ${img.src}`);
        if (!existsSync(path.join(process.cwd(), 'public', img.src))) throw new Error(`Missing image: ${img.src}`);
      }
      if (BANNED_WORDS.test(p.line) || BANNED_WORDS.test(p.story)) throw new Error(`Banned word in copy: ${p.code}`);
    }
  }
  const featured = pieces.filter((p) => p.featured);
  if (featured.length !== 6) throw new Error(`Exactly 6 pieces must be featured, found ${featured.length}`);
  if (!featured.some((p) => p.fromSketch)) throw new Error('At least one featured piece must be From Sketch');
}

validatePieces(allPieces);

const websitePieces = allPieces.filter((p) => p.websiteAllowed).sort((a, b) => a.order - b.order);

export function getWebsitePieces(): Piece[] {
  return websitePieces;
}

export function getPieceBySlug(slug: string): Piece | undefined {
  return websitePieces.find((p) => p.slug === slug);
}

export function getFeatured(): Piece[] {
  return websitePieces.filter((p) => p.featured);
}

/** Same category first, then by order; excludes the current piece. Deterministic. */
export function getRelated(slug: string, count = 4): Piece[] {
  const current = getPieceBySlug(slug);
  if (!current) return [];
  const others = websitePieces.filter((p) => p.slug !== slug);
  const same = others.filter((p) => p.category === current.category);
  const rest = others.filter((p) => p.category !== current.category);
  return [...same, ...rest].slice(0, count);
}

export const TYPE_LABEL: Record<Piece['type'], string> = {
  necklace: 'Necklace',
  earrings: 'Earrings',
  bangle: 'Bangle',
  ring: 'Ring',
  set: 'Set',
};
