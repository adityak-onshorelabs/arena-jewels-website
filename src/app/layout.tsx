import type { Metadata, Viewport } from 'next';
import { siteConfig } from '@/config/site.config';
import { sans, serif } from '@/lib/fonts';
import { links } from '@/lib/whatsapp';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { SmoothScroll } from '@/components/media/SmoothScroll';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: 'Arena Jewels · Bespoke fine jewellery, Mumbai',
    template: '%s · Arena Jewels',
  },
  description: 'Bespoke fine jewellery, made only for you. Every Arena piece begins as a drawing on paper.',
  openGraph: {
    type: 'website',
    siteName: 'Arena Jewels',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#F5EFE6',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  const general = links.general();
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-black focus:px-4 focus:py-3 focus:text-ivory"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Header enquireHref={general} address={siteConfig.address.oneLine} />
        <main id="main">{children}</main>
        <Footer whatsappHref={general} />
        <FloatingWhatsApp href={general} />
      </body>
    </html>
  );
}
