export interface SketchPair {
  slug: string;
  name: string;
  code: string;
  sketch: { src: string; alt: string };
  /** Finished product image. Until it exists, the reveal goes from pencil line to full colour. */
  product?: { src: string; alt: string };
}

export interface SketchCopy {
  eyebrow: string;
  heading: string;
  caption: string;
}
