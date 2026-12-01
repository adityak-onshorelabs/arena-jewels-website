import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PieceGallery } from '@/components/collections/PieceGallery';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowIcon } from '@/components/ui/Icons';
import { getPieceBySlug, getRelated, getWebsitePieces, TYPE_LABEL } from '@/lib/pieces';
import { links } from '@/lib/whatsapp';

/** Only the pieces below exist; any other slug (including banned pages) is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getWebsitePieces().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/collections/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const piece = getPieceBySlug(slug);
  if (!piece) return { title: 'Not found' };
  const img = piece.images[0];
  return {
    title: `${piece.name} (${piece.code})`,
    description: piece.story.split('. ')[0] + '.',
    openGraph: { images: [{ url: img.src, width: img.width, height: img.height, alt: img.alt }] },
  };
}

export default async function PiecePage({ params }: PageProps<'/collections/[slug]'>) {
  const { slug } = await params;
  const piece = getPieceBySlug(slug);
  if (!piece) notFound();

  const related = getRelated(piece.slug, 4);
  const slides = piece.fromSketch
    ? [
        { ...piece.sketch!, label: 'Sketch' },
        ...piece.images.filter((i) => i.src !== piece.sketch!.src).map((i) => ({ ...i, label: 'Finished piece' })),
      ]
    : piece.images;

  const details = [
    TYPE_LABEL[piece.type],
    'Can be crafted in 9K, 14K or 18K gold',
    'Natural or certified lab-grown diamonds',
    'Made to order, to your measurements',
  ];

  return (
    <article className="pt-[calc(60px+env(safe-area-inset-top))] lg:pt-[72px]">
      <div className="container-luxe gutter py-6 lg:py-8">
        <Link
          href="/collections"
          className="group inline-flex min-h-11 items-center gap-2 text-small text-grey hover:text-black"
        >
          <ArrowIcon direction="left" className="transition-transform group-hover:-translate-x-1" />
          All pieces
        </Link>
      </div>
      <div className="container-luxe grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 lg:gutter xl:gap-24">
        <PieceGallery slides={slides} dark={!piece.fromSketch} />
        <div className="gutter lg:sticky lg:top-[calc(72px+2rem)] lg:self-start lg:px-0">
          <p className="text-code font-medium tracking-[0.12em] text-grey uppercase">{piece.code}</p>
          <h1 className="mt-3 text-h1">{piece.name}</h1>
          <p className="mt-6 max-w-[34em] text-lead text-black/85">{piece.story}</p>
          <ul className="mt-8 border-t border-gold/35">
            {details.map((d) => (
              <li key={d} className="border-b border-gold/35 py-4">
                {d}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3">
            <Button href={links.piece(piece)} whatsapp className="w-full sm:w-auto sm:self-start">
              Enquire on WhatsApp
            </Button>
            <p className="text-small text-grey">Every piece can be personalised.</p>
          </div>
        </div>
      </div>
      <section aria-labelledby="related-heading" className="container-luxe gutter py-24 lg:py-32">
        <h2 id="related-heading" className="text-h2">
          You may also like
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {related.map((p) => (
            <li key={p.slug}>
              <Card piece={p} aspect="tall" showLine={false} />
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
