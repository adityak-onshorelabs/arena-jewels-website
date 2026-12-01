import { Reveal } from '@/components/media/Reveal';
import { Button } from '@/components/ui/Button';
import { closingCopy } from '@/content/copy';
import { siteConfig } from '@/config/site.config';

interface ClosingCtaProps {
  href: string;
}

export function ClosingCta({ href }: ClosingCtaProps) {
  return (
    <section aria-labelledby="closing-heading" className="on-dark bg-black text-ivory">
      <div className="container-luxe flex flex-col items-center gutter py-28 text-center lg:py-40">
        <Reveal>
          <h2 id="closing-heading" className="text-h1">
            {closingCopy.heading}
            <span className="block text-gold-light italic">{closingCopy.line}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12} className="mt-10 flex flex-col items-center gap-6">
          <Button href={href} whatsapp>
            Enquire on WhatsApp
          </Button>
          <p className="max-w-[30ch] text-small text-ivory/70">{siteConfig.address.oneLine}</p>
        </Reveal>
      </div>
    </section>
  );
}
