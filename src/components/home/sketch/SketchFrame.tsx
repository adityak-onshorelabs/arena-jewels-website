import Image from 'next/image';

interface SketchFrameProps {
  src: string;
  alt: string;
  pencil?: boolean;
  sizes?: string;
}

export function SketchFrame({ src, alt, pencil, sizes = '(min-width: 1024px) 30vw, 84vw' }: SketchFrameProps) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-ivory-soft">
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={`object-cover ${pencil ? 'brightness-106 contrast-135 grayscale' : ''}`}
        draggable={false}
      />
    </div>
  );
}
