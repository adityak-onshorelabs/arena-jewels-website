import type { Metadata } from 'next';
import Image from 'next/image';
import { PageIntro } from '@/components/layout/PageIntro';
import { Reveal } from '@/components/media/Reveal';
import { BackgroundVideo } from '@/components/media/BackgroundVideo';
import { Button } from '@/components/ui/Button';
import { PlusIcon } from '@/components/ui/Icons';
import { diamondsCopy, faq, goldCopy, journeySteps, oldGoldCopy } from '@/content/copy';
import { media } from '@/content/media';
import { links } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'The Bespoke Journey',
  description: 'From a conversation and a hand-drawn sketch to a finished, certified piece.',
};

const stepMedia: Record<number, { src: string; alt: string; paper?: boolean } | 'video'> = {
  1: {
    src: '/media/catalogue/catalogue-12.jpg',
    alt: 'Necklace of pear-shaped stones with a yellow drop on a black bust',
  },
  2: { src: '/media/sketches/sketch-1.jpg', alt: 'Hand-drawn sketch of a triangle necklace', paper: true },
  3: { src: '/media/sketches/sketch-2.jpg', alt: 'Hand-drawn sketch of a serpent cuff', paper: true },
  4: 'video',
  5: { src: '/media/catalogue/catalogue-05.jpg', alt: 'Graduated line of cushion-cut stones on a black bust' },
};

export default function BespokePage() {
  return (
    <>
      <PageIntro eyebrow="The Bespoke Journey" title="How your piece is made">
        Every Arena piece is made once, for one person. This is how an idea becomes an heirloom.
      </PageIntro>

      <ol className="container-luxe flex flex-col gap-20 gutter pb-24 lg:gap-32 lg:pb-32">
        {journeySteps.map((s, i) => {
          const m = stepMedia[s.n];
          return (
            <li key={s.n} className="grid items-center gap-8 md:grid-cols-2 lg:gap-20">
              <Reveal
                className={`relative aspect-[4/5] overflow-hidden ${i % 2 ? 'md:order-2' : ''} ${m !== 'video' && m.paper ? 'bg-ivory-soft' : 'bg-black'}`}
              >
                {m === 'video' ? (
                  <BackgroundVideo {...media.craft} />
                ) : (
                  <Image src={m.src} alt={m.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
                )}
              </Reveal>
              <Reveal delay={0.1}>
                <span className="font-serif text-h1 text-gold">{String(s.n).padStart(2, '0')}</span>
                <h2 className="mt-4 text-h2">{s.title}</h2>
                <p className="mt-5 max-w-[34em] text-lead text-grey">{s.body}</p>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <section aria-labelledby="diamonds" className="on-dark bg-black py-24 text-ivory lg:py-32">
        <div className="container-luxe grid gap-12 gutter lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2 id="diamonds" className="text-h2">
              {diamondsCopy.heading}
            </h2>
            <p className="mt-5 max-w-[34em] text-lead text-ivory/80">{diamondsCopy.intro}</p>
          </Reveal>
          <div className="grid gap-px bg-ivory/15 sm:grid-cols-2">
            {[diamondsCopy.natural, diamondsCopy.lab].map((d) => (
              <Reveal key={d.title} className="bg-black p-6 sm:p-8">
                <h3 className="text-h3 text-gold-light">{d.title}</h3>
                <p className="mt-3 text-ivory/80">{d.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="gold"
        className="container-luxe grid gap-16 gutter py-24 lg:grid-cols-2 lg:gap-20 lg:py-32"
      >
        <Reveal>
          <h2 id="gold" className="text-h2">
            {goldCopy.heading}
          </h2>
          <dl className="mt-8 border-t border-gold/35">
            {goldCopy.rows.map((r) => (
              <div key={r.k} className="grid grid-cols-[4.5rem_1fr] items-baseline gap-4 border-b border-gold/35 py-5">
                <dt className="font-serif text-h3 text-gold">{r.k}</dt>
                <dd>{r.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.1} className="self-end bg-ivory-soft p-8 lg:p-12">
          <h2 className="text-h3">{oldGoldCopy.heading}</h2>
          <p className="mt-4 text-lead text-grey">{oldGoldCopy.body}</p>
        </Reveal>
      </section>

      <section aria-labelledby="faq" className="bg-ivory-soft py-24 lg:py-32">
        <div className="container-luxe grid gap-12 gutter lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 id="faq" className="text-h2">
            Questions
          </h2>
          <div className="border-t border-gold/35">
            {faq.map((f) => (
              <details key={f.q} className="group border-b border-gold/35">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-[1.375rem] leading-snug lg:text-h3 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <PlusIcon className="shrink-0 text-gold transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="max-w-[34em] pb-6 text-grey">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="container-luxe flex flex-col items-start gap-8 gutter py-24 lg:flex-row lg:items-center lg:justify-between lg:py-32">
        <h2 className="max-w-[18ch] text-h2">Begin with a conversation.</h2>
        <Button href={links.hero()} whatsapp>
          Begin your piece
        </Button>
      </section>
    </>
  );
}
