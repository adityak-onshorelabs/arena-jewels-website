import type { Piece } from '@/content/types';

export type Filter = 'all' | 'necklaces' | 'sets' | 'earrings' | 'bangles-rings' | 'from-sketch';

export const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'necklaces', label: 'Necklaces' },
  { id: 'sets', label: 'Sets' },
  { id: 'earrings', label: 'Earrings' },
  { id: 'bangles-rings', label: 'Bangles and Rings' },
  { id: 'from-sketch', label: 'From Sketch' },
];

export function matchesFilter(piece: Pick<Piece, 'fromSketch' | 'category'>, filter: Filter): boolean {
  if (filter === 'all') return true;
  if (filter === 'from-sketch') return piece.fromSketch;
  return piece.category === filter;
}

export function parseFilter(value: string | null | undefined): Filter {
  return FILTERS.some((f) => f.id === value) ? (value as Filter) : 'all';
}
