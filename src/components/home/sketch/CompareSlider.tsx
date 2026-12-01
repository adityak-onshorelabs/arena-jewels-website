'use client';

import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ArrowIcon } from '@/components/ui/Icons';
import { SketchFrame } from './SketchFrame';
import type { SketchPair } from './types';

interface CompareSliderProps {
  pair: SketchPair;
}

/** Before/after slider. Horizontal drags move the line; vertical drags scroll the page as normal. */
export function CompareSlider({ pair }: CompareSliderProps) {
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
      className="relative aspect-4/5 w-full touch-pan-y select-none"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onClick={(e) => setFromX(e.clientX)}
    >
      <SketchFrame src={pair.sketch.src} alt={pair.sketch.alt} pencil={!pair.product} sizes="84vw" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <SketchFrame src={pair.product?.src ?? pair.sketch.src} alt="" sizes="84vw" />
      </div>
      <div
        className="pointer-events-none absolute inset-y-0 w-px bg-gold"
        style={{ left: `${pos}%` }}
        aria-hidden="true"
      />
      <div
        role="slider"
        tabIndex={0}
        aria-label={`Reveal ${pair.name}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKey}
        className="absolute top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-ivory-soft/95 text-gold shadow-float"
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
