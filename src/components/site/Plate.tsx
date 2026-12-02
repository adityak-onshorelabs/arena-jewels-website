import Image from "next/image";
import Link from "next/link";
import type { Piece } from "@/content/pieces";
import { coverOf } from "@/lib/pieces";

/** A catalogue photograph mounted on the sheet, with its name and code under it. */
export function PiecePlate({ piece, aspect = "4/5", sizes, priority = false, showLine = false }: {
  piece: Piece; aspect?: string; sizes: string; priority?: boolean; showLine?: boolean;
}) {
  const img = coverOf(piece);
  const isSketch = !piece.images[0] && !piece.render;
  return (
    <Link href={`/collections/${piece.slug}`} className="plate-link">
      <div className={`plate reveal ${isSketch ? "sketch-plate" : ""}`} style={{ aspectRatio: aspect }}>
        <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority}
          style={{ objectFit: "cover", objectPosition: img.objectPosition ?? "50% 50%" }} />
        {isSketch && <span className="t-label absolute top-3 left-3 text-ochre">From sketch</span>}
      </div>
      <span className="caption">
        <span className="t-h3" style={{ fontSize: "clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem)" }}>{piece.name}</span>
        <span className="t-label soft">{piece.code}</span>
        {showLine && <span className="t-small soft mt-1">{piece.line}</span>}
      </span>
    </Link>
  );
}
