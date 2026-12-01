'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SwitchLogo } from '@/components/brand/Logo';
import { Button } from '@/components/ui/Button';
import { CloseIcon, MenuIcon } from '@/components/ui/Icons';
import { lockScroll } from '@/components/media/SmoothScroll';
import { NAV } from './nav';

type Props = { enquireHref: string; address: string };

export function Header({ enquireHref, address }: Props) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const closeMenu = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => burgerRef.current?.focus());
  }, []);

  const solid = !isHome || scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-[background-color,height,border-color,color] duration-[600ms] ease-(--ease-luxe) ${
          solid
            ? 'border-b border-gold/35 bg-ivory/96 text-black backdrop-blur-[8px]'
            : 'border-b border-transparent bg-transparent text-ivory'
        }`}
      >
        {!solid && (
          <div
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[120px] bg-[linear-gradient(to_bottom,rgb(14_14_14/0.35),transparent)]"
            aria-hidden="true"
          />
        )}
        <div
          className={`gutter container-luxe grid grid-cols-[48px_1fr_48px] items-center pr-[max(1.5rem,env(safe-area-inset-right))] pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(2rem,env(safe-area-inset-right))] md:pl-[max(2rem,env(safe-area-inset-left))] lg:pr-[max(4rem,env(safe-area-inset-right))] lg:pl-[max(4rem,env(safe-area-inset-left))] 3xl:px-24 transition-[height] duration-[600ms] ease-(--ease-luxe) lg:flex lg:justify-between ${
            solid ? 'h-[60px] lg:h-[72px]' : 'h-[72px] lg:h-[88px]'
          }`}
        >
          <button
            ref={burgerRef}
            type="button"
            className="-ml-2.5 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="phone-menu"
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </button>
          <Link href="/" aria-label="Arena Jewels, home" className="justify-self-center lg:justify-self-start">
            <SwitchLogo solid={solid} className={`block transition-[width] duration-[600ms] ${solid ? 'w-[112px] lg:w-[140px]' : 'w-[128px] lg:w-[176px]'}`} />
          </Link>
          <span aria-hidden="true" className="lg:hidden" />
          <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
            {NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 text-[0.9375rem] tracking-[0.04em] transition-colors duration-300 ${
                    solid ? 'hover:text-gold' : 'hover:text-gold-light'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 bottom-0.5 h-px bg-gold transition-transform duration-500 ease-(--ease-luxe) ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
            <Button href={enquireHref} whatsapp className="min-h-11 px-5 py-3">
              Enquire
            </Button>
          </nav>
        </div>
      </header>
      <PhoneMenu
        open={open}
        onClose={closeMenu}
        enquireHref={enquireHref}
        address={address}
        pathname={pathname}
      />
    </>
  );
}

function PhoneMenu({
  open,
  onClose,
  enquireHref,
  address,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  enquireHref: string;
  address: string;
  pathname: string;
}) {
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
          transition={{ duration: reduce ? 0.15 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="gutter grid h-[60px] grid-cols-[48px_1fr_48px] items-center">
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
          <nav aria-label="Phone" className="gutter flex flex-1 flex-col justify-center gap-4">
            {[{ href: '/', label: 'Home' }, ...NAV].map((item, i) => (
              <motion.div
                key={item.href}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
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
          <div className="gutter flex flex-col gap-5">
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
