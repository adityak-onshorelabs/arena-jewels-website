import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Piece } from "@/content/pieces";
import { coverOf, typeLabel } from "@/lib/pieces";
import { Arrow } from "@/components/site/marks";

/**
 * A catalogue photograph on its own velvet. The jewellery is contained, never cropped:
 * the photographs were shot on the same black velvet, so the plate continues the backdrop.
 * Sketches sit on paper instead.
 */
export function Frame({ src, alt, aspect = "4/5", arch = false, sizes, priority = false, sketch = false, objectPosition, reveal = true, className = "", style, i = 0, children }: {
  src: string; alt: string; aspect?: string; arch?: boolean; sizes: string; priority?: boolean; sketch?: boolean;
  objectPosition?: string; reveal?: boolean; className?: string; style?: CSSProperties; i?: number; children?: React.ReactNode;
}) {
  return (
    <div className={`frame ${arch ? "frame-arch" : ""} ${sketch ? "frame-paper" : ""} ${reveal ? "reveal" : ""} ${className}`}
      style={{ aspectRatio: aspect, "--i": i, ...style } as CSSProperties}>
      <div className="frame-in">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority}
          style={{ objectFit: sketch ? "cover" : "contain", objectPosition: objectPosition ?? "50% 50%" }} />
      </div>
      <span className="frame-ring" aria-hidden="true" />
      {children}
    </div>
  );
}

export function PieceCard({ piece, aspect, arch = false, sizes, priority = false, i = 0, showLine = false }: {
  piece: Piece; aspect?: string; arch?: boolean; sizes: string; priority?: boolean; i?: number; showLine?: boolean;
}) {
  const img = coverOf(piece);
  // Default to the photograph's own proportions, so nothing is cropped or letterboxed.
  const isSketch = !piece.images[0] && !piece.render;
  return (
    <Link href={`/collections/${piece.slug}`} className="card">
      <Frame src={img.src} alt={img.alt} aspect={aspect ?? `${img.width}/${img.height}`} arch={arch} sizes={sizes} priority={priority} sketch={isSketch}
        objectPosition={isSketch ? img.objectPosition : undefined} i={i}>
        {isSketch && <span className="t-label absolute top-4 left-1/2 z-[3] -translate-x-1/2 whitespace-nowrap text-ochre">From sketch</span>}
        <span className="card-view t-small" aria-hidden="true">View piece <Arrow size={14} /></span>
      </Frame>
      <span className="mt-5 flex items-baseline justify-between gap-4">
        <span className="card-name t-serif" style={{ fontSize: "clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem)", lineHeight: 1.15 }}>{piece.name}</span>
        <span className="t-label soft shrink-0">{typeLabel[piece.type]}</span>
      </span>
      <span className="t-label soft mt-1 block" style={{ letterSpacing: "0.14em" }}>{piece.code}</span>
      {showLine && <span className="t-small soft mt-2 block">{piece.line}</span>}
    </Link>
  );
}
