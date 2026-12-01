'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ArrowIcon } from '@/components/ui/Icons';

export type SketchPair = {
  slug: string;
  name: string;
  code: string;
  sketch: { src: string; alt: string };
  /** Finished product image. Until it exists, the reveal goes from pencil line to full colour. */
  product?: { src: string; alt: string };
};

type Props = { pairs: SketchPair[]; eyebrow: string; heading: string; caption: string };

const PENCIL = 'grayscale(1) contrast(1.35) brightness(1.06)';

export function SketchToHeirloom({ pairs, eyebrow, heading, caption }: Props) {
  return (
    <section aria-labelledby="sketch-heading" className="bg-ivory-soft">
      <PinnedReveal pairs={pairs} eyebrow={eyebrow} heading={heading} caption={caption} />
      <PhoneSlider pairs={pairs} eyebrow={eyebrow} heading={heading} caption={caption} />
    </section>
  );
}

/* ---------- Laptop: pinned, scroll-driven wipe ---------- */

function PinnedReveal({ pairs, eyebrow, heading, caption }: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  if (reduce) {
    return (
      <div className="gutter container-luxe hidden py-32 lg:block">
        <Intro eyebrow={eyebrow} heading={heading} />
        <div className="mt-16 grid grid-cols-3 gap-10">
          {pairs.map((p) => (
            <div key={p.slug}>
              <div className="grid grid-cols-2 gap-2">
                <div className="relative aspect-[4/5]">
                  <Frame src={p.sketch.src} alt={p.sketch.alt} filter={p.product ? undefined : PENCIL} />
                </div>
                <div className="relative aspect-[4/5]">
                  <Frame src={p.product?.src ?? p.sketch.src} alt={p.product?.alt ?? p.sketch.alt} />
                </div>
              </div>
              <PairName pair={p} />
            </div>
          ))}
        </div>
        <p className="mt-16 font-serif text-h3 italic">{caption}</p>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative hidden lg:block" style={{ height: `${pairs.length * 100 + 60}vh` }}>
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div className="gutter container-luxe grid grid-cols-[1fr_minmax(0,0.9fr)] items-center gap-16 xl:gap-24">
          <div>
            <Intro eyebrow={eyebrow} heading={heading} />
            <div className="relative mt-14 h-28">
              {pairs.map((p, i) => (
                <Layer key={p.slug} i={i} n={pairs.length} progress={scrollYProgress}>
                  <PairName pair={p} index={i} total={pairs.length} />
                </Layer>
              ))}
            </div>
            <p className="mt-10 max-w-[26ch] font-serif text-h3 italic text-black/80">{caption}</p>
            <Progress n={pairs.length} progress={scrollYProgress} />
          </div>
          <div className="relative mx-auto aspect-[4/5] h-[min(78svh,760px)] max-w-full">
            {pairs.map((p, i) => (
              <Layer key={p.slug} i={i} n={pairs.length} progress={scrollYProgress} className="absolute inset-0">
                <Wipe pair={p} i={i} n={pairs.length} progress={scrollYProgress} />
              </Layer>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Layer({
  i,
  n,
  progress,
  children,
  className = 'absolute inset-0',
}: {
  i: number;
  n: number;
  progress: MotionValue<number>;
  children: React.ReactNode;
  className?: string;
}) {
  const a = i / n;
  const b = (i + 1) / n;
  const f = 0.03;
  const input = i === 0 ? [0, b - f, b + f] : i === n - 1 ? [a - f, a + f, 1] : [a - f, a + f, b - f, b + f];
  const output = i === 0 ? [1, 1, 0] : i === n - 1 ? [0, 1, 1] : [0, 1, 1, 0];
  const opacity = useTransform(progress, input, output);
  const pointerEvents = useTransform(opacity, (o) => (o > 0.5 ? 'auto' : 'none'));
  return (
    <motion.div className={className} style={{ opacity, pointerEvents }}>
      {children}
    </motion.div>
  );
}

function Wipe({ pair, i, n, progress }: { pair: SketchPair; i: number; n: number; progress: MotionValue<number> }) {
  const a = i / n;
  const seg = 1 / n;
  const reveal = useTransform(progress, [a + seg * 0.15, a + seg * 0.8], [0, 100], { clamp: true });
  const clipPath = useTransform(reveal, (r) => `inset(0 ${100 - r}% 0 0)`);
  const lineX = useTransform(reveal, (r) => `${r}%`);
  const lineOpacity = useTransform(reveal, [0, 3, 97, 100], [0, 1, 1, 0]);
  return (
    <div className="relative h-full w-full">
      <Frame src={pair.sketch.src} alt={pair.sketch.alt} filter={pair.product ? undefined : PENCIL} sizes="45vw" />
      <motion.div className="absolute inset-0" style={{ clipPath }}>
        <Frame src={pair.product?.src ?? pair.sketch.src} alt={pair.product?.alt ?? pair.sketch.alt} sizes="45vw" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-y-0 w-px bg-gold"
        style={{ left: lineX, opacity: lineOpacity }}
      />
    </div>
  );
}

function Progress({ n, progress }: { n: number; progress: MotionValue<number> }) {
  const width = useTransform(progress, [0, 1], ['0%', '100%']);
  return (
    <div className="mt-12 flex max-w-xs items-center gap-4" aria-hidden="true">
      <div className="relative h-px flex-1 bg-gold/25">
        <motion.div className="absolute inset-y-0 left-0 bg-gold" style={{ width }} />
      </div>
      <span className="text-small text-grey">{n} designs</span>
    </div>
  );
}

/* ---------- Phone: swipe cards with a before/after slider ---------- */

function PhoneSlider({ pairs, eyebrow, heading, caption }: Props) {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const go = (i: number) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.children[i] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
  };

  return (
    <div className="py-24 lg:hidden">
      <div className="gutter">
        <Intro eyebrow={eyebrow} heading={heading} />
      </div>
      <div
        ref={scroller}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 md:scroll-px-8 md:px-8"
        onScroll={(e) => {
          const el = e.currentTarget;
          const w = (el.children[0] as HTMLElement | undefined)?.offsetWidth ?? 1;
          setActive(Math.round(el.scrollLeft / (w + 16)));
        }}
      >
        {pairs.map((p, i) => (
          <div key={p.slug} className="w-[84%] max-w-[420px] shrink-0 snap-start">
            <Compare pair={p} />
            <PairName pair={p} index={i} total={pairs.length} />
          </div>
        ))}
        <div className="w-px shrink-0" aria-hidden="true" />
      </div>
      <div className="gutter mt-8 flex items-center justify-between">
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
      <p className="gutter mt-10 font-serif text-h3 italic">{caption}</p>
    </div>
  );
}

function Compare({ pair }: { pair: SketchPair }) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; startX: number; startY: number; locked: 'x' | 'y' | null } | null>(null);

  const setFromX = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY, locked: null };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.locked) {
      const dx = Math.abs(e.clientX - d.startX);
      const dy = Math.abs(e.clientY - d.startY);
      if (dx < 6 && dy < 6) return;
      d.locked = dx > dy ? 'x' : 'y';
      if (d.locked === 'x') e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (d.locked === 'x') setFromX(e.clientX);
  };
  const onUp = () => {
    drag.current = null;
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 5));
    if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 5));
  };

  return (
    <div
      ref={box}
      className="relative aspect-[4/5] w-full touch-pan-y select-none"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onClick={(e) => setFromX(e.clientX)}
    >
      <Frame src={pair.sketch.src} alt={pair.sketch.alt} filter={pair.product ? undefined : PENCIL} sizes="84vw" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Frame src={pair.product?.src ?? pair.sketch.src} alt="" sizes="84vw" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-gold" style={{ left: `${pos}%` }} aria-hidden="true" />
      <div
        role="slider"
        tabIndex={0}
        aria-label={`Reveal ${pair.name}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKey}
        className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-ivory-soft/95 text-gold shadow-float"
        style={{ left: `${pos}%` }}
      >
        <ArrowIcon size={12} direction="left" />
        <ArrowIcon size={12} />
      </div>
      <span className="pointer-events-none absolute top-3 left-3 bg-ivory/90 px-2 py-1 text-small text-black">
        {pair.product ? 'Heirloom' : 'Colour'}
      </span>
      <span className="pointer-events-none absolute top-3 right-3 bg-ivory/90 px-2 py-1 text-small text-black">
        {pair.product ? 'Sketch' : 'Pencil'}
      </span>
    </div>
  );
}

/* ---------- Shared bits ---------- */

function Intro({ eyebrow, heading }: { eyebrow: string; heading: string }) {
  return (
    <>
      <p id="sketch-eyebrow" className="eyebrow text-grey">
        {eyebrow}
      </p>
      <h2 id="sketch-heading" className="mt-4 text-h2">
        {heading}
      </h2>
    </>
  );
}

function PairName({ pair, index, total }: { pair: SketchPair; index?: number; total?: number }) {
  return (
    <div className="pt-4">
      {index !== undefined && total !== undefined && (
        <p className="text-small text-grey">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </p>
      )}
      <Link href={`/collections/${pair.slug}`} className="group mt-1 inline-flex items-center gap-3">
        <span className="font-serif text-[1.75rem] leading-tight lg:text-h3">{pair.name}</span>
        <ArrowIcon className="text-gold transition-transform group-hover:translate-x-1" />
      </Link>
      <p className="text-code font-medium tracking-[0.12em] text-grey uppercase">{pair.code}</p>
    </div>
  );
}

function Frame({ src, alt, filter, sizes = '(min-width: 1024px) 30vw, 84vw' }: { src: string; alt: string; filter?: string; sizes?: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-ivory-soft">
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={filter ? { filter } : undefined} draggable={false} />
    </div>
  );
}
