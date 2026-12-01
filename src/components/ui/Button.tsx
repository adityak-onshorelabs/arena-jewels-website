import Link from 'next/link';
import type { ReactNode } from 'react';
import { WhatsAppIcon } from './Icons';

interface ButtonProps {
  href: string;
  children: ReactNode;
  /** Opens in a new tab (WhatsApp, external links) */
  external?: boolean;
  whatsapp?: boolean;
  className?: string;
  'aria-label'?: string;
}

const base =
  'inline-flex min-h-12 items-center justify-center gap-2.5 bg-gold px-7 py-4 font-sans text-button font-medium uppercase text-black transition-[background-color,transform] duration-300 ease-(--ease-luxe) hover:bg-gold-light active:scale-[0.98] select-none';

/** Primary gold button (docs/02-design.md §7.1). Black label on gold, 5.1 : 1. */
export function Button({ href, children, external, whatsapp, className = '', ...rest }: ButtonProps) {
  const content = (
    <>
      {whatsapp && <WhatsAppIcon size={18} />}
      <span>{children}</span>
    </>
  );
  if (external || whatsapp) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${className}`} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${className}`} {...rest}>
      {content}
    </Link>
  );
}
