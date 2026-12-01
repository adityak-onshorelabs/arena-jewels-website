import Link from 'next/link';
import { siteConfig } from '@/config/site.config';
import { Logo } from '@/components/brand/Logo';
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/Icons';
import { NAV } from './nav';

interface FooterProps {
  whatsappHref: string;
}

export function Footer({ whatsappHref }: FooterProps) {
  return (
    <footer className="on-dark bg-black text-ivory">
      <div className="container-luxe gutter pt-16 pb-[calc(72px+env(safe-area-inset-bottom))] lg:pt-24 lg:pb-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-6">
            <Link href="/" aria-label="Arena Jewels, home">
              <Logo colour="gold" className="w-[160px] lg:w-[200px]" />
            </Link>
            <address className="text-small text-ivory/80 not-italic">
              {siteConfig.address.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-1">
            {[{ href: '/', label: 'Home' }, ...NAV].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-1 transition-colors duration-300 hover:text-gold-light"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Arena Jewels"
              className="-ml-2.5 flex h-11 w-11 items-center justify-center text-gold-light transition-colors hover:text-ivory"
            >
              <WhatsAppIcon size={24} />
            </a>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Arena Jewels on Instagram"
              className="flex h-11 w-11 items-center justify-center text-gold-light transition-colors hover:text-ivory"
            >
              <InstagramIcon size={24} />
            </a>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-ivory/15 pt-6 text-small text-ivory/60 md:flex-row md:justify-between">
          <span>{siteConfig.copyright}</span>
          <a
            href={siteConfig.credit.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-gold-light"
          >
            {siteConfig.credit.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
