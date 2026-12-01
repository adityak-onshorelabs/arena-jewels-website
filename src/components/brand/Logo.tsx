import Image from 'next/image';

export type LogoColour = 'gold' | 'black' | 'ivory';

interface LogoProps {
  colour?: LogoColour;
  className?: string;
  priority?: boolean;
}

/** Arena Jewels wordmark (docs/02-design.md §10). Outlined SVG, three colourways. */
export function Logo({ colour = 'gold', className = '', priority }: LogoProps) {
  return (
    <Image
      src={`/brand/logo-${colour}.svg`}
      alt="Arena Jewels"
      width={829}
      height={340}
      priority={priority}
      unoptimized
      className={`h-auto ${className}`}
    />
  );
}
