export type PieceType = 'necklace' | 'earrings' | 'bangle' | 'ring' | 'set';
/** Code prefix per type: NK necklace, ER earrings, BG bangle, RG ring, ST set. */
export type CodePrefix = 'NK' | 'ER' | 'BG' | 'RG' | 'ST';
/** Filter chips on /collections (besides "All" and "From Sketch"). */
export type FilterCategory = 'necklaces' | 'sets' | 'earrings' | 'bangles-rings';
export type PieceCode = `AJ-${CodePrefix}-${string}`;

export interface PieceImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
}

export type PieceSource =
  | { kind: 'catalogue'; page: number }
  | { kind: 'sketch'; sheet: 1 | 2 | 3; position?: string };

export interface Piece {
  slug: string;
  name: string;
  code: PieceCode;
  type: PieceType;
  category: FilterCategory;
  fromSketch: boolean;
  line: string;
  story: string;
  images: PieceImage[];
  sketch?: PieceImage;
  source: PieceSource;
  tile: 'tall' | 'square';
  featured: boolean;
  websiteAllowed: boolean;
  order: number;
}
