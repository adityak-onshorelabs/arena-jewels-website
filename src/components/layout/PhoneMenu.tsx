'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Button } from '@/components/ui/Button';
import { CloseIcon } from '@/components/ui/Icons';
import { lockScroll } from '@/lib/scroll-lock';
import { duration, ease, stagger } from '@/lib/motion';
import { NAV } from './nav';

interface PhoneMenuProps {
  open: boolean;
  onClose: () => void;
  enquireHref: string;
  address: string;
  pathname: string;
}

/** Full-screen phone menu (docs/02-design.md §7.6). Locks scroll and restores the position on close. */
export function PhoneMenu({ open, onClose, enquireHref, address, pathname }: PhoneMenuProps) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const unlock = lockScroll();
    document.documentElement.dataset.overlay = 'menu';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      delete document.documentElement.dataset.overlay;
      unlock();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="phone-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col bg-ivory-soft pt-[env(safe-area-inset-top)] pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.15 : duration.d1, ease: ease.luxe }}
        >
          <div className="grid h-[60px] grid-cols-[48px_1fr_48px] items-center gutter">
            <button
              ref={closeRef}
              type="button"
              className="-ml-2.5 flex h-11 w-11 items-center justify-center"
              aria-label="Close menu"
              onClick={onClose}
            >
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="Phone" className="flex flex-1 flex-col justify-center gap-4 gutter">
            {[{ href: '/', label: 'Home' }, ...NAV].map((item, i) => (
              <motion.div
                key={item.href}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: duration.d1, delay: 0.1 + i * stagger.children, ease: ease.luxe }}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  className="font-serif text-[2.25rem] leading-tight aria-[current=page]:text-gold"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </nav>
          <div className="flex flex-col gap-5 gutter">
            <Button href={enquireHref} whatsapp className="w-full">
              Enquire on WhatsApp
            </Button>
            <p className="text-small text-grey">{address}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
