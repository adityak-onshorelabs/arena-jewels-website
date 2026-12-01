import { Reveal } from '@/components/media/Reveal';
import { TextLink } from '@/components/ui/TextLink';
import { journeySteps } from '@/content/copy';

export function JourneyTeaser() {
  return (
    <section aria-labelledby="journey-heading" className="bg-ivory-soft py-24 lg:py-32">
      <div className="container-luxe gutter">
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
