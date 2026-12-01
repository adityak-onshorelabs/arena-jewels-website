import type { Metadata } from 'next';
import { PageIntro } from '@/components/layout/PageIntro';
import { Reveal } from '@/components/media/Reveal';
import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { EnquiryForm } from '@/components/visit/EnquiryForm';
import { siteConfig } from '@/config/site.config';
import { links, mapsEmbedUrl, mapsSearchUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Visit Us',
  description: 'Arena Jewels, The Jewels Building, next to Roxy Theatre, Charni Road, Mumbai.',
};

export default function VisitPage() {
  const { address, hours } = siteConfig;
  return (
    <>
      <PageIntro eyebrow="Visit us" title="Come and see us at Charni Road" />
      <section className="gutter container-luxe grid gap-12 pb-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:pb-32">
        <Reveal className="flex flex-col gap-10">
          <div>
            <h2 className="eyebrow text-grey">Address</h2>
            <address className="mt-4 font-serif text-h3 not-italic">
              {address.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <div className="mt-3">
              <TextLink href={mapsSearchUrl} external arrow size="body">
                Open in Google Maps
              </TextLink>
            </div>
          </div>
          <div>
            <h2 className="eyebrow text-grey">Opening hours</h2>
            {hours ? (
              <dl className="mt-4">
                {hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-6 border-b border-gold/35 py-3">
                    <dt>{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-4 text-lead">Message us on WhatsApp to plan your visit.</p>
            )}
          </div>
          <div>
            <Button href={links.general()} whatsapp>
              Message us on WhatsApp
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="relative min-h-[360px] bg-ivory-soft md:min-h-[480px]">
          <iframe
            src={mapsEmbedUrl}
            title="Map showing Arena Jewels, Charni Road, Mumbai"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 grayscale-[0.4]"
          />
        </Reveal>
      </section>
      <section aria-labelledby="enquiry" className="bg-ivory-soft py-24 lg:py-32">
        <div className="gutter container-luxe grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 id="enquiry" className="text-h2">
              Tell us about your piece
            </h2>
            <p className="mt-5 max-w-[30em] text-lead text-grey">
              A few words are enough. We will reply on WhatsApp and, if you like, draw it for you.
            </p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
