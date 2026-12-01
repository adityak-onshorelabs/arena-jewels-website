'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SwitchLogo } from '@/components/brand/SwitchLogo';
import { Button } from '@/components/ui/Button';
import { MenuIcon } from '@/components/ui/Icons';
import { NAV } from './nav';
import { PhoneMenu } from './PhoneMenu';

interface HeaderProps {
  enquireHref: string;
  address: string;
}

export function Header({ enquireHref, address }: HeaderProps) {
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
        className={`site-header fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] duration-[600ms] ease-(--ease-luxe) ${
          solid
            ? 'border-b border-gold/35 bg-ivory/96 text-black backdrop-blur-[8px]'
            : 'border-b border-transparent bg-transparent text-ivory'
        }`}
      >
        {!solid && (
          <div
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-30 bg-linear-to-b from-black/35 to-transparent"
            aria-hidden="true"
          />
        )}
        <div
          className={`container-luxe grid grid-cols-[48px_1fr_48px] items-center gutter pr-[max(1.5rem,env(safe-area-inset-right))] pl-[max(1.5rem,env(safe-area-inset-left))] transition-[height] duration-[600ms] ease-(--ease-luxe) md:pr-[max(2rem,env(safe-area-inset-right))] md:pl-[max(2rem,env(safe-area-inset-left))] lg:flex lg:justify-between lg:pr-[max(4rem,env(safe-area-inset-right))] lg:pl-[max(4rem,env(safe-area-inset-left))] 3xl:px-24 ${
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
            <SwitchLogo
              solid={solid}
              className={`block transition-[width] duration-[600ms] ${solid ? 'w-[112px] lg:w-[140px]' : 'w-[128px] lg:w-[176px]'}`}
            />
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
      <PhoneMenu open={open} onClose={closeMenu} enquireHref={enquireHref} address={address} pathname={pathname} />
    </>
  );
}
