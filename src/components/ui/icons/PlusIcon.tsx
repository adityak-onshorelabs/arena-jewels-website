import type { IconProps } from './types';

export function PlusIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      <path d="M9 2v14M2 9h14" strokeLinecap="round" />
    </svg>
  );
}
