import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { BrandStatement } from '@/components/home/BrandStatement';
import { SketchToHeirloom, type SketchPair } from '@/components/home/SketchToHeirloom';
import { FeaturedStrip } from '@/components/home/FeaturedStrip';
import { JourneyTeaser } from '@/components/home/JourneyTeaser';
import { VideoBreak } from '@/components/home/VideoBreak';
import { DiamondPanels } from '@/components/home/DiamondPanels';
import { ClosingCta } from '@/components/home/ClosingCta';
import { brandStatement, sketchCopy } from '@/content/copy';
import { getFeatured, getWebsitePieces } from '@/lib/pieces';
import { links } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: { absolute: 'Arena Jewels · Bespoke fine jewellery, Mumbai' },
};

export default function Home() {
  const pairs: SketchPair[] = getWebsitePieces()
    .filter((p) => p.fromSketch && p.sketch)
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      code: p.code,
      sketch: { src: p.sketch!.src, alt: p.sketch!.alt },
      product: p.images[0].src !== p.sketch!.src ? { src: p.images[0].src, alt: p.images[0].alt } : undefined,
    }));
  const featured = getFeatured().map(({ slug, name, code, line, images, tile, fromSketch }) => ({
    slug,
    name,
    code,
    line,
    images,
    tile,
    fromSketch,
  }));

  return (
    <>
      <Hero beginHref={links.hero()} />
      <BrandStatement lines={brandStatement} />
      <SketchToHeirloom pairs={pairs} {...sketchCopy} />
      <FeaturedStrip pieces={featured} />
      <JourneyTeaser />
      <VideoBreak />
      <DiamondPanels />
      <ClosingCta href={links.closing()} />
    </>
  );
}
