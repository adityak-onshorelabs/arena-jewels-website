import { pieces, type Piece, type FilterCategory } from "@/content/pieces";

const BANNED_PAGES = ["06", "07", "10", "18"];

const website = pieces
  .filter((p) => p.websiteAllowed)
  .sort((a, b) => a.order - b.order);

// Build-time guards: a broken rule fails `next build`.
for (const p of website) {
  for (const img of [...p.images, p.sketch, p.render].filter(Boolean) as { src: string }[]) {
    if (BANNED_PAGES.some((n) => img.src.includes(`catalogue-${n}`))) {
      throw new Error(`Banned catalogue page referenced by ${p.slug}`);
    }
  }
}
if (website.filter((p) => p.featured).length !== 6) throw new Error("Exactly 6 featured pieces required");

export type Filter = "all" | FilterCategory | "from-sketch";

export const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "necklaces", label: "Necklaces" },
  { id: "sets", label: "Sets" },
  { id: "earrings", label: "Earrings" },
  { id: "bangles-rings", label: "Bangles and rings" },
  { id: "from-sketch", label: "From sketch" },
];

export function getWebsitePieces(): Piece[] {
  return website;
}

export function getPiece(slug: string): Piece | undefined {
  return website.find((p) => p.slug === slug);
}

export function getFeatured(): Piece[] {
  return website.filter((p) => p.featured);
}

export function getSketchPieces(): Piece[] {
  return website.filter((p) => p.fromSketch);
}

export function matchesFilter(p: Piece, f: Filter) {
  if (f === "all") return true;
  if (f === "from-sketch") return p.fromSketch;
  return p.category === f;
}

export function getRelated(slug: string, n = 4): Piece[] {
  const cur = getPiece(slug);
  if (!cur) return [];
  const others = website.filter((p) => p.slug !== slug);
  const same = others.filter((p) => p.category === cur.category);
  const rest = others.filter((p) => p.category !== cur.category);
  return [...same, ...rest].slice(0, n);
}

/** The image a card shows: the photo, else the render, else the sketch. */
export function coverOf(p: Piece) {
  return p.images[0] ?? p.render ?? p.sketch!;
}

export const typeLabel: Record<Piece["type"], string> = {
  necklace: "Necklace",
  earrings: "Earrings",
  bangle: "Bangle",
  ring: "Ring",
  set: "Set",
};
