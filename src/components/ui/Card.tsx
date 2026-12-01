import Link from 'next/link';
import type { Piece } from '@/content/types';
import { FadeImage } from '@/components/media/FadeImage';

interface CardProps {
  piece: Pick<Piece, 'slug' | 'name' | 'code' | 'line' | 'images' | 'tile' | 'fromSketch'>;
  /** Override the tile shape */
  aspect?: 'tall' | 'square';
  sizes?: string;
  showLine?: boolean;
  priority?: boolean;
}

/** Piece tile (docs/02-design.md §7.4). */
export function Card({
  piece,
  aspect,
  sizes = '(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw',
  showLine = true,
  priority,
}: CardProps) {
  const img = piece.images[0];
  const shape = (aspect ?? piece.tile) === 'tall' ? 'aspect-[4/5]' : 'aspect-square';
  return (
    <Link href={`/collections/${piece.slug}`} className="group block active:opacity-90">
      <div className={`relative overflow-hidden ${piece.fromSketch ? 'bg-ivory-soft' : 'bg-black'} ${shape}`}>
        <FadeImage
          src={img.src}
          alt={img.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover duration-[800ms,1200ms] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
          style={{ objectPosition: img.objectPosition ?? '50% 50%' }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden bg-linear-to-t from-black/70 to-transparent p-4 pt-16 opacity-0 transition-opacity duration-[800ms] group-hover:opacity-100 [@media(hover:hover)]:block"
          aria-hidden="true"
        >
          <span className="font-serif text-2xl text-ivory">{piece.name}</span>
        </div>
        {piece.fromSketch && (
          <span className="absolute top-3 left-3 bg-ivory/90 px-2 py-1 text-small font-medium tracking-[0.12em] text-black uppercase">
            From sketch
          </span>
        )}
      </div>
      <div className="pt-3">
        <h3 className="font-serif text-[1.25rem] leading-tight md:text-[1.5rem]">{piece.name}</h3>
        {showLine ? (
          <p className="mt-1 text-small text-grey">{piece.line}</p>
        ) : (
          <p className="mt-1 text-code font-medium tracking-[0.12em] text-grey uppercase">{piece.code}</p>
        )}
      </div>
    </Link>
  );
}
