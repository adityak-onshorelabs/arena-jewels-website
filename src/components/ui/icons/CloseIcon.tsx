import type { IconProps } from './types';

export function CloseIcon({ className, size = 26 }: IconProps) {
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
      <path d="M6 6l14 14M20 6 6 20" strokeLinecap="round" />
    </svg>
  );
}
