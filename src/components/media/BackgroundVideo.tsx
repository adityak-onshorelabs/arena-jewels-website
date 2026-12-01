'use client';

import { useEffect, useRef, useState } from 'react';

interface BackgroundVideoProps {
  desktop: string;
  mobile: string;
  posterDesktop: string;
  posterMobile: string;
  alt: string;
  priority?: boolean;
  className?: string;
}

/**
 * Edge-to-edge looping video. The poster (responsive <picture>) shows instantly;
 * the video fades in once playing. Phones get the smaller file. Reduce motion: poster only.
 */
export function BackgroundVideo({
  desktop,
  mobile,
  posterDesktop,
  posterMobile,
  alt,
  priority,
  className = '',
}: BackgroundVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const phone = window.matchMedia('(max-width: 767px)');
    const pick = () => setSrc(reduce.matches ? null : phone.matches ? mobile : desktop);
    pick();
    reduce.addEventListener('change', pick);
    phone.addEventListener('change', pick);
    return () => {
      reduce.removeEventListener('change', pick);
      phone.removeEventListener('change', pick);
    };
  }, [desktop, mobile]);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    setPlaying(false);
    v.load();
    v.play().catch(() => {});
    // Pause when off screen to save battery
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), {
      threshold: 0.05,
    });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  return (
    <div className={`absolute inset-0 overflow-hidden bg-black ${className}`}>
      <picture>
        <source media="(max-width: 767px)" srcSet={posterMobile} />
        <img
          src={posterDesktop}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority={priority ? 'high' : 'auto'}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
      </picture>
      {src && (
        <video
          ref={ref}
          key={src}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${playing ? 'opacity-100' : 'opacity-0'}`}
          src={src}
          muted
          loop
          playsInline
          autoPlay
          preload={priority ? 'auto' : 'metadata'}
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
        />
      )}
    </div>
  );
}
