'use client';

import { useEffect, useRef, useState } from 'react';
import type { Piece } from '@/content/types';
import { Card } from '@/components/ui/Card';
import { TextLink } from '@/components/ui/TextLink';
import { ArrowIcon } from '@/components/ui/Icons';

interface FeaturedStripProps {
  pieces: Pick<Piece, 'slug' | 'name' | 'code' | 'line' | 'images' | 'tile' | 'fromSketch'>[];
}

export function FeaturedStrip({ pieces }: FeaturedStripProps) {
  const ref = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = () => {
    const el = ref.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };
  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <section aria-labelledby="featured-heading" className="py-24 lg:py-32">
      <div className="container-luxe flex items-end justify-between gap-6 gutter">
        <div>
          <p className="eyebrow text-grey">The collection</p>
          <h2 id="featured-heading" className="mt-4 text-h2">
            Pieces we have made
          </h2>
        </div>
        <div className="hidden gap-2 lg:flex">
          {([-1, 1] as const).map((d) => (
            <button
              key={d}
              type="button"
              aria-label={d === -1 ? 'Previous pieces' : 'Next pieces'}
              disabled={d === -1 ? atStart : atEnd}
              onClick={() => scrollBy(d)}
              className="flex h-12 w-12 items-center justify-center border border-gold text-black transition-colors hover:bg-ivory-soft disabled:border-gold/30 disabled:text-black/30 disabled:hover:bg-transparent"
            >
              <ArrowIcon direction={d === -1 ? 'left' : 'right'} />
            </button>
          ))}
        </div>
      </div>
      <ul
        ref={ref}
        onScroll={update}
        className="mt-12 no-scrollbar flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto overscroll-x-contain px-6 md:scroll-px-8 md:px-8 lg:scroll-px-16 lg:gap-6 lg:px-16 3xl:scroll-px-24 3xl:px-24"
      >
        {pieces.map((p) => (
          <li key={p.slug} className="w-[72%] shrink-0 snap-start sm:w-[60%] md:w-[38%] lg:w-[27%] xl:w-[23%]">
            <Card piece={p} aspect="tall" sizes="(min-width: 1024px) 25vw, 72vw" />
          </li>
        ))}
        <li className="flex w-[60%] shrink-0 snap-start items-center justify-center md:w-[30%] lg:w-[20%]">
          <TextLink href="/collections" arrow>
            View all pieces
          </TextLink>
        </li>
      </ul>
    </section>
  );
}
