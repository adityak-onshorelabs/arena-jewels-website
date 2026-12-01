import type { IconProps } from './types';

interface ArrowIconProps extends IconProps {
  direction?: 'left' | 'right';
}

export function ArrowIcon({ className, size = 16, direction = 'right' }: ArrowIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`${direction === 'left' ? '-scale-x-100' : ''} ${className ?? ''}`}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      <path d="M3 12h17M14 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
