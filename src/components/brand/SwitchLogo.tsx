import { Logo } from './Logo';

interface SwitchLogoProps {
  solid: boolean;
  className?: string;
}

/** Two stacked colourways that cross-fade, for the header's transparent and solid states. */
export function SwitchLogo({ solid, className = '' }: SwitchLogoProps) {
  return (
    <span className={`relative inline-block ${className}`}>
      <Logo
        colour="gold"
        priority
        className={`w-full transition-opacity duration-[600ms] ${solid ? 'opacity-100' : 'opacity-0'}`}
      />
      <Logo
        colour="ivory"
        priority
        className={`absolute inset-0 w-full transition-opacity duration-[600ms] ${solid ? 'opacity-0' : 'opacity-100'}`}
      />
    </span>
  );
}
