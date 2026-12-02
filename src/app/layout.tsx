import type { Metadata, Viewport } from "next";
import "./globals.css";
import { serif, sans, logoFace } from "@/lib/fonts";
import { Header } from "@/components/site/Header";
import { Footer, FloatingWhatsApp } from "@/components/site/Footer";
import { SheetObserver } from "@/components/site/SheetObserver";
import { ScrollProgress, SmoothScroll } from "@/components/site/motion-bits";
import { PageLoader } from "@/components/site/PageLoader";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: "Arena Jewels · Bespoke fine jewellery, Mumbai", template: "%s · Arena Jewels" },
  description: "Every Arena piece begins as a drawing on paper. Bespoke fine jewellery, drawn by hand and made to order at Charni Road, Mumbai.",
  robots: { index: false, follow: false }, // Q9: hidden until the client agrees
};

export const viewport: Viewport = {
  themeColor: "#F6F1EA",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable} ${logoFace.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){var h=document.documentElement;h.classList.add('js');var play=false;try{play=location.pathname==='/'&&!sessionStorage.getItem('aj-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;if(play)sessionStorage.setItem('aj-intro','1')}catch(e){}h.dataset.intro=play?'play':'done'})()` }} />
        <style>{"html[data-menu=open] .wa-float{opacity:0;pointer-events:none}"}</style>
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <SheetObserver />
        <SmoothScroll />
        <ScrollProgress />
        <PageLoader />
      </body>
    </html>
  );
}
