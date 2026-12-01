import type { IconProps } from './types';

export function MenuIcon({ className, size = 26 }: IconProps) {
  return (
    <svg
      viewBox="0 0 26 26"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      <path d="M3 9h20M3 17h20" strokeLinecap="round" />
    </svg>
  );
}
