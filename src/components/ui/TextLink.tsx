import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowIcon } from './Icons';

interface TextLinkProps {
  href: string;
  children: ReactNode;
  tone?: 'dark' | 'light';
  arrow?: boolean;
  external?: boolean;
  className?: string;
  size?: 'body' | 'button';
}

/** Text link with a gold underline that grows on hover (docs/02-design.md §7.2). */
export function TextLink({
  href,
  children,
  tone = 'dark',
  arrow,
  external,
  className = '',
  size = 'button',
}: TextLinkProps) {
  const cls = `group inline-flex items-center gap-2 py-2 ${size === 'button' ? 'text-button font-medium uppercase' : 'text-body'} ${
    tone === 'light' ? 'text-ivory' : 'text-black'
  } ${className}`;
  const inner = (
    <>
      <span className="relative pb-1.5">
        {children}
        <span className="absolute inset-x-0 bottom-0 h-px bg-gold-light" aria-hidden="true" />
        <span
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-[400ms] ease-(--ease-luxe) group-hover:scale-x-100"
          aria-hidden="true"
        />
      </span>
      {arrow && (
        <ArrowIcon className="transition-transform duration-[400ms] ease-(--ease-luxe) group-hover:translate-x-1" />
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
