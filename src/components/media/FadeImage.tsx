'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

/** next/image that fades in over 0.8 s once loaded (docs/02-design.md §8). */
export function FadeImage({ className = '', onLoad, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Image
      {...props}
      alt={props.alt}
      ref={(el) => {
        if (el?.complete && el.naturalWidth > 0) setLoaded(true);
      }}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      className={`${className} transition-[opacity,transform] ease-(--ease-luxe) ${loaded ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}
