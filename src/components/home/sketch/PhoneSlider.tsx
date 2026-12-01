'use client';

import { useRef, useState } from 'react';
import { CompareSlider } from './CompareSlider';
import { SketchIntro } from './SketchIntro';
import { SketchPairName } from './SketchPairName';
import type { SketchCopy, SketchPair } from './types';

interface PhoneSliderProps extends SketchCopy {
  pairs: SketchPair[];
}

/** Below 1024 px: one design per swipe card, each with a before/after slider. */
export function PhoneSlider({ pairs, eyebrow, heading, caption }: PhoneSliderProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const go = (i: number) => {
    const card = scroller.current?.children[i] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
  };

  return (
    <div className="py-24 lg:hidden">
      <div className="gutter">
        <SketchIntro eyebrow={eyebrow} heading={heading} />
      </div>
      <div
        ref={scroller}
        className="mt-10 no-scrollbar flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 md:scroll-px-8 md:px-8"
        onScroll={(e) => {
          const el = e.currentTarget;
          const w = (el.children[0] as HTMLElement | undefined)?.offsetWidth ?? 1;
          setActive(Math.round(el.scrollLeft / (w + 16)));
        }}
      >
        {pairs.map((p, i) => (
          <div key={p.slug} className="w-[84%] max-w-105 shrink-0 snap-start">
            <CompareSlider pair={p} />
            <SketchPairName pair={p} index={i} total={pairs.length} />
          </div>
        ))}
        <div className="w-px shrink-0" aria-hidden="true" />
      </div>
      <div className="mt-8 flex items-center justify-between gutter">
        <div className="flex gap-2" role="tablist" aria-label="Designs">
          {pairs.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={p.name}
              onClick={() => go(i)}
              className="flex h-11 w-8 items-center justify-center"
            >
              <span className={`block h-px w-6 transition-colors ${active === i ? 'bg-gold' : 'bg-gold/30'}`} />
            </button>
          ))}
        </div>
        <span className="text-small text-grey">Drag the line to reveal</span>
      </div>
      <p className="mt-10 gutter font-serif text-h3 italic">{caption}</p>
    </div>
  );
}
