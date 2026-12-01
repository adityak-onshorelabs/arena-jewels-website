'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { parseFilter, type Filter } from '@/lib/filters';
import { GalleryView, type GalleryPiece } from './GalleryView';

interface CollectionGalleryProps {
  pieces: GalleryPiece[];
}

/** Reads ?filter= from the URL so Back from a piece page returns to the same filter. */
export function CollectionGallery({ pieces }: CollectionGalleryProps) {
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
