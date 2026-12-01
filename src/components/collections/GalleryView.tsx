'use client';

import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import type { Piece } from '@/content/types';
import { FILTERS, matchesFilter, type Filter } from '@/lib/filters';

export type GalleryPiece = Pick<
  Piece,
  'slug' | 'name' | 'code' | 'line' | 'images' | 'tile' | 'fromSketch' | 'category'
>;

interface GalleryViewProps {
  pieces: GalleryPiece[];
  filter: Filter;
  onFilter?: (f: Filter) => void;
}

/** Static view used as the prerendered fallback (shows All). */
export function GalleryView({ pieces, filter, onFilter }: GalleryViewProps) {
  // Hide any chip that would be empty
  const chips = FILTERS.filter((f) => pieces.some((p) => matchesFilter(p, f.id)));
  const shown = pieces.filter((p) => matchesFilter(p, filter));
  return (
    <>
      <div className="relative">
        <div
          className="container-luxe no-scrollbar flex gap-2 overflow-x-auto gutter pb-1"
          role="group"
          aria-label="Filter pieces"
        >
          {chips.map((f) => (
            <Chip key={f.id} selected={filter === f.id} onClick={() => onFilter?.(f.id)}>
              {f.label}
            </Chip>
          ))}
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-linear-to-l from-ivory to-transparent md:hidden"
          aria-hidden="true"
        />
      </div>
      <ul className="container-luxe mt-10 columns-2 gap-4 gutter md:columns-3 lg:gap-6 xl:columns-4">
        {shown.map((p, i) => (
          <li key={p.slug} className="mb-8 break-inside-avoid lg:mb-10">
            <Card piece={p} priority={i < 4} showLine={false} />
          </li>
        ))}
      </ul>
    </>
  );
}
