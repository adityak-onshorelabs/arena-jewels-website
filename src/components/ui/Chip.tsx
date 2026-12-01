import type { ReactNode } from 'react';

interface ChipProps {
  selected?: boolean;
  onClick?: () => void;
  children: ReactNode;
}

/** Filter chip (docs/02-design.md §7.3). */
export function Chip({ selected, onClick, children }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`inline-flex h-10 shrink-0 items-center rounded-pill border px-[18px] text-small font-medium whitespace-nowrap transition-colors duration-300 ${
        selected ? 'border-black bg-black text-ivory' : 'border-gold bg-transparent text-black hover:bg-ivory-soft'
      }`}
    >
      {children}
    </button>
  );
}
