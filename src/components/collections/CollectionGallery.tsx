'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import type { Piece } from '@/content/types';
import { FILTERS, matchesFilter, parseFilter, type Filter } from '@/lib/filters';

type CardPiece = Pick<Piece, 'slug' | 'name' | 'code' | 'line' | 'images' | 'tile' | 'fromSketch' | 'category'>;

/** Reads ?filter= from the URL so Back from a piece page returns to the same filter. */
export function CollectionGallery({ pieces }: { pieces: CardPiece[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const filter = parseFilter(params.get('filter'));
  const setFilter = (f: Filter) => {
    const url = f === 'all' ? pathname : `${pathname}?filter=${f}`;
    router.replace(url, { scroll: false });
  };
  return <GalleryView pieces={pieces} filter={filter} onFilter={setFilter} />;
}

/** Static view used as the prerendered fallback (shows All). */
export function GalleryView({
  pieces,
  filter,
  onFilter,
}: {
  pieces: CardPiece[];
  filter: Filter;
  onFilter?: (f: Filter) => void;
}) {
  // Hide any chip that would be empty
  const chips = FILTERS.filter((f) => pieces.some((p) => matchesFilter(p as Piece, f.id)));
  const shown = pieces.filter((p) => matchesFilter(p as Piece, filter));
  return (
    <>
      <div className="relative">
        <div className="gutter container-luxe no-scrollbar flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter pieces">
          {chips.map((f) => (
            <Chip key={f.id} selected={filter === f.id} onClick={() => onFilter?.(f.id)}>
              {f.label}
            </Chip>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-ivory to-transparent md:hidden" aria-hidden="true" />
      </div>
      <p className="gutter container-luxe mt-6 text-small text-grey" aria-live="polite">
        {shown.length} {shown.length === 1 ? 'piece' : 'pieces'}
      </p>
      <ul className="gutter container-luxe mt-6 columns-2 gap-4 md:columns-3 lg:gap-6 xl:columns-4">
        {shown.map((p, i) => (
          <li key={p.slug} className="mb-8 break-inside-avoid lg:mb-10">
            <Card piece={p} priority={i < 4} showLine={false} />
          </li>
        ))}
      </ul>
    </>
  );
}
