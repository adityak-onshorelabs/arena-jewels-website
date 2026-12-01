import type { Metadata } from 'next';
import Image from 'next/image';
import { PageIntro } from '@/components/layout/PageIntro';
import { Reveal } from '@/components/media/Reveal';
import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { aboutCopy } from '@/content/copy';
import { links } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'About',
  description: 'Every piece begins with a person and a drawing.',
};

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title={aboutCopy.intro} />
      <section className="container-luxe grid gap-8 gutter pb-24 lg:grid-cols-2 lg:gap-20 lg:pb-32">
        {aboutCopy.philosophy.map((p, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <p className={i === 0 ? 'font-serif text-statement' : 'text-lead text-grey lg:pt-3'}>{p}</p>
          </Reveal>
        ))}
      </section>

      <div className="relative h-[70svh] min-h-[420px] w-full bg-black lg:h-svh">
        <Image
          src="/media/posters/craft-desktop.jpg"
          alt="Close view of a polished gold collar set with coloured stones"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <section aria-labelledby="craft" className="container-luxe gutter py-24 lg:py-32">
        <Reveal>
          <h2 id="craft" className="text-h2">
            {aboutCopy.craftHeading}
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-3 lg:gap-16">
          {aboutCopy.craft.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className="border-t border-gold/35 pt-6">
              <h3 className="text-h3">{c.title}</h3>
              <p className="mt-3 text-grey">{c.body}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="relative aspect-[4/5] bg-ivory-soft">
            <Image
              src="/media/sketches/sketch-3.jpg"
              alt="Hand-drawn sketch of a drop earring"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/5] bg-black">
            <Image
              src="/media/catalogue/catalogue-15.jpg"
              alt="Two-row necklace with a flower medallion on a black bust"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="on-dark bg-black text-ivory">
        <div className="container-luxe flex flex-col items-start gap-8 gutter py-24 lg:flex-row lg:items-center lg:justify-between lg:py-32">
          <p className="max-w-[22ch] font-serif text-h2">{aboutCopy.closing}</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href={links.general()} whatsapp>
              Enquire
            </Button>
            <TextLink href="/visit" tone="light" arrow>
              Visit us
            </TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
