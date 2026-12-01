import { Reveal } from '@/components/media/Reveal';
import { diamondsCopy } from '@/content/copy';

export function DiamondPanels() {
  return (
    <section aria-labelledby="diamonds-heading" className="container-luxe gutter py-24 lg:py-32">
      <Reveal className="max-w-[720px]">
        <h2 id="diamonds-heading" className="text-h2">
          {diamondsCopy.heading}
        </h2>
        <p className="mt-5 text-lead text-grey">{diamondsCopy.intro}</p>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:gap-6">
        {[diamondsCopy.natural, diamondsCopy.lab].map((d, i) => (
          <Reveal
            key={d.title}
            delay={i * 0.08}
            className={`p-8 lg:p-12 ${i === 0 ? 'on-dark bg-black text-ivory' : 'bg-ivory-soft'}`}
          >
            <span className={`eyebrow ${i === 0 ? 'text-gold-light' : 'text-grey'}`}>Certified</span>
            <h3 className="mt-6 text-h2">{d.title}</h3>
            <p className={`mt-4 max-w-[34ch] ${i === 0 ? 'text-ivory/85' : 'text-grey'}`}>{d.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
