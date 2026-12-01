import Link from 'next/link';
import { ArrowIcon } from '@/components/ui/Icons';
import type { SketchPair } from './types';

interface SketchPairNameProps {
  pair: SketchPair;
  index?: number;
  total?: number;
}

export function SketchPairName({ pair, index, total }: SketchPairNameProps) {
  return (
    <div className="pt-4">
      {index !== undefined && total !== undefined && (
        <p className="text-small text-grey">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </p>
      )}
      <Link href={`/collections/${pair.slug}`} className="group mt-1 inline-flex items-center gap-3">
        <span className="font-serif text-[1.75rem] leading-tight lg:text-h3">{pair.name}</span>
        <ArrowIcon className="text-gold transition-transform group-hover:translate-x-1" />
      </Link>
      <p className="text-code font-medium tracking-[0.12em] text-grey uppercase">{pair.code}</p>
    </div>
  );
}
