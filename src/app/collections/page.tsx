import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageIntro } from '@/components/layout/PageIntro';
import { CollectionGallery } from '@/components/collections/CollectionGallery';
import { GalleryView } from '@/components/collections/GalleryView';
import { getWebsitePieces } from '@/lib/pieces';

export const metadata: Metadata = {
  title: 'Collections',
  description: 'Necklaces, sets, earrings and bangles, each made to order by our karigars in Mumbai.',
  openGraph: {
    images: [{ url: '/media/og/og-collections.jpg', width: 1200, height: 630, alt: 'Arena Jewels collections' }],
  },
};

export default function CollectionsPage() {
  const pieces = getWebsitePieces().map(({ slug, name, code, line, images, tile, fromSketch, category }) => ({
    slug,
    name,
    code,
    line,
    images,
    tile,
    fromSketch,
    category,
  }));
  return (
    <div className="pb-24 lg:pb-32">
      <PageIntro eyebrow="Collections" title="Every piece, made to order">
        Choose a piece as it is, or as a beginning. Every design can be personalised.
      </PageIntro>
      <Suspense fallback={<GalleryView pieces={pieces} filter="all" />}>
        <CollectionGallery pieces={pieces} />
      </Suspense>
    </div>
  );
}
