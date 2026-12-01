import { Reveal } from '@/components/media/Reveal';
import { BackgroundVideo } from '@/components/media/BackgroundVideo';
import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { media } from '@/content/media';
import { closingCopy, diamondsCopy, journeySteps, videoBreakLine } from '@/content/copy';
import { siteConfig } from '@/config/site.config';

export function JourneyTeaser() {
  return (
    <section aria-labelledby="journey-heading" className="bg-ivory-soft py-24 lg:py-32">
      <div className="gutter container-luxe">
        <Reveal>
          <p className="eyebrow text-grey">The bespoke journey</p>
          <h2 id="journey-heading" className="mt-4 max-w-[16ch] text-h2">
            Five steps from your idea to your heirloom
          </h2>
        </Reveal>
        <ol className="mt-14 grid gap-px bg-gold/25 lg:grid-cols-5">
          {journeySteps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.08} className="bg-ivory-soft p-6 lg:p-8">
              <span className="font-serif text-h2 text-gold">{String(s.n).padStart(2, '0')}</span>
              <h3 className="mt-6 text-[1.5rem]">{s.title}</h3>
              <p className="mt-2 text-grey">{s.short}</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-10">
          <TextLink href="/bespoke" arrow>
            How a piece is made
          </TextLink>
        </div>
      </div>
    </section>
  );
}

export function VideoBreak() {
  return (
    <section className="on-dark relative h-[80svh] min-h-[480px] w-full overflow-hidden bg-black text-ivory lg:h-svh" aria-label="Craft">
      <BackgroundVideo {...media.craft} />
      <div
        className="absolute inset-0 bg-[linear-gradient(to_top,rgb(14_14_14/0.72)_0%,rgb(14_14_14/0.35)_45%,rgb(14_14_14/0)_60%)]"
        aria-hidden="true"
      />
      <div className="gutter container-luxe relative flex h-full items-end pb-16 lg:pb-24">
        <Reveal>
          <p className="max-w-[18ch] font-serif text-h1">{videoBreakLine}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function DiamondPanels() {
  return (
    <section aria-labelledby="diamonds-heading" className="gutter container-luxe py-24 lg:py-32">
      <Reveal className="max-w-[720px]">
        <h2 id="diamonds-heading" className="text-h2">
          {diamondsCopy.heading}
        </h2>
        <p className="mt-5 text-lead text-grey">{diamondsCopy.intro}</p>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:gap-6">
        {[diamondsCopy.natural, diamondsCopy.lab].map((d, i) => (
          <Reveal key={d.title} delay={i * 0.08} className={`p-8 lg:p-12 ${i === 0 ? 'on-dark bg-black text-ivory' : 'bg-ivory-soft'}`}>
            <span className={`eyebrow ${i === 0 ? 'text-gold-light' : 'text-grey'}`}>Certified</span>
            <h3 className="mt-6 text-h2">{d.title}</h3>
            <p className={`mt-4 max-w-[34ch] ${i === 0 ? 'text-ivory/85' : 'text-grey'}`}>{d.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ClosingCta({ href }: { href: string }) {
  return (
    <section aria-labelledby="closing-heading" className="on-dark bg-black text-ivory">
      <div className="gutter container-luxe flex flex-col items-center py-28 text-center lg:py-40">
        <Reveal>
          <h2 id="closing-heading" className="text-h1">
            {closingCopy.heading}
            <span className="block italic text-gold-light">{closingCopy.line}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12} className="mt-10 flex flex-col items-center gap-6">
          <Button href={href} whatsapp>
            Enquire on WhatsApp
          </Button>
          <p className="max-w-[30ch] text-small text-ivory/70">{siteConfig.address.oneLine}</p>
        </Reveal>
      </div>
    </section>
  );
}
