'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import 'yet-another-react-lightbox/styles.css';
import type { PieceImage } from '@/content/types';
import { PlusIcon } from '@/components/ui/Icons';

interface Slide extends PieceImage {
  label?: string;
}

interface PieceGalleryProps {
  slides: Slide[];
  dark: boolean;
}

/** Large photo(s); tap opens a full-screen viewer with pinch-zoom (docs/01-prd.md §8.2). */
export function PieceGallery({ slides, dark }: PieceGalleryProps) {
  const [index, setIndex] = useState(-1);
  const open = index >= 0;

  useEffect(() => {
    if (!open) return;
    document.documentElement.dataset.overlay = 'viewer';
    return () => {
      delete document.documentElement.dataset.overlay;
    };
  }, [open]);

  return (
    <>
      <div className={`grid gap-2 ${slides.length > 1 ? 'md:grid-cols-2' : ''}`}>
        {slides.map((s, i) => (
          <button
            key={s.src + i}
            type="button"
            onClick={() => setIndex(i)}
            className={`group relative block w-full overflow-hidden ${dark ? 'bg-black' : 'bg-ivory-soft'} ${
              s.width === s.height ? 'aspect-square' : 'aspect-[4/5]'
            }`}
            aria-label={`View ${s.label ? s.label.toLowerCase() : 'photo'} full screen`}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-contain"
            />
            {s.label && (
              <span className="absolute top-3 left-3 bg-ivory/90 px-2 py-1 text-small text-black">{s.label}</span>
            )}
            <span className="absolute right-3 bottom-3 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/90 text-black transition-transform group-hover:scale-105">
              <PlusIcon />
            </span>
          </button>
        ))}
      </div>
      <Lightbox
        open={open}
        index={Math.max(index, 0)}
        close={() => setIndex(-1)}
        slides={slides.map((s) => ({ src: s.src, alt: s.alt, width: s.width, height: s.height }))}
        plugins={[Zoom]}
        zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
        controller={{ closeOnPullDown: true, closeOnBackdropClick: true }}
        carousel={{ finite: true }}
        render={slides.length < 2 ? { buttonPrev: () => null, buttonNext: () => null } : undefined}
        styles={{ container: { backgroundColor: 'color-mix(in srgb, var(--color-black) 97%, transparent)' } }}
        labels={{ Close: 'Close full screen view' }}
      />
    </>
  );
}
