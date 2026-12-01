import Image from 'next/image';

type Colour = 'gold' | 'black' | 'ivory';

/** Arena Jewels wordmark (docs/02-design.md §10). Outlined SVG, three colourways. */
export function Logo({ colour = 'gold', className = '', priority }: { colour?: Colour; className?: string; priority?: boolean }) {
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

/** Two stacked colourways that cross-fade, for the header's transparent and solid states. */
export function SwitchLogo({ solid, className = '' }: { solid: boolean; className?: string }) {
  return (
    <span className={`relative inline-block ${className}`}>
      <Logo colour="gold" priority className={`w-full transition-opacity duration-[600ms] ${solid ? 'opacity-100' : 'opacity-0'}`} />
      <Logo
        colour="ivory"
        priority
        className={`absolute inset-0 w-full transition-opacity duration-[600ms] ${solid ? 'opacity-0' : 'opacity-100'}`}
      />
    </span>
  );
}
