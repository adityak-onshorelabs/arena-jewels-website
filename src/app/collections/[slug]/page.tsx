import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Words } from "@/components/site/Words";
import { ButterPaperReveal } from "@/components/site/ButterPaperReveal";
import { Frame, PieceCard } from "@/components/site/Plate";
import { Arrow, Eyebrow, Sparkle, Tick, WhatsAppIcon } from "@/components/site/marks";
import { coverOf, getPiece, getRelated, getWebsitePieces, typeLabel } from "@/lib/pieces";
import { messages, waLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return getWebsitePieces().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPiece(slug);
  if (!p) return {};
  const img = coverOf(p);
  return {
    title: `${p.name} (${p.code})`,
    description: p.line,
    alternates: { canonical: `/collections/${p.slug}` },
    openGraph: { images: [{ url: img.src, width: img.width, height: img.height, alt: img.alt }] },
  };
}

export default async function PiecePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPiece(slug);
  if (!p) notFound();
  const related = getRelated(p.slug, 3);
  const photo = p.images[0];

  const details = [
    "Can be crafted in 9K, 14K or 18K gold",
    "Natural or certified lab-grown diamonds",
    "Made to order, to your measurements",
    "Can be changed in size, metal or stones",
  ];

  return (
    <>
      <section className="sheet in" style={{ paddingTop: "calc(var(--header-h) + clamp(32px, 5vw, 64px))" }}>
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="t-label soft hero-in mb-10 flex items-center gap-3">
            <Link href="/collections" className="inline-flex min-h-11 items-center gap-2 text-inherit no-underline transition-colors hover:text-graphite">
              <span className="rotate-180"><Arrow size={14} /></span> Collections
            </Link>
            <span aria-hidden="true">/</span>
            <span>{typeLabel[p.type]}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:sticky lg:col-span-6 lg:self-start" style={{ top: "calc(var(--header-h) + 24px)" }}>
              {photo ? (
                <div className="hero-frame">
                  <Frame src={photo.src} alt={photo.alt} aspect={`${photo.width}/${photo.height}`} reveal={false} priority sizes="(min-width: 1024px) 50vw, 100vw" />
                </div>
              ) : (
                <ButterPaperReveal items={[p]} showTabs={false} cta={false} frameOnly />
              )}
            </div>

            <div className="lg:col-span-5 lg:col-start-8 lg:pt-10">
              <div className="hero-in"><Eyebrow>{p.fromSketch ? "Drawn from sketch" : typeLabel[p.type]}</Eyebrow></div>
              <Words as="h1" className="t-h1 hero-words mt-6" text={p.name} />
              <p className="t-label soft hero-in mt-4" style={{ "--d": "0.3s" } as React.CSSProperties}>{p.code}</p>
              <p className="t-lead hero-in mt-10 measure" style={{ "--d": "0.4s" } as React.CSSProperties}>{p.story}</p>
              <ul className="hero-in mt-10 grid border-t border-rule" style={{ "--d": "0.55s" } as React.CSSProperties}>
                {details.map((d) => (
                  <li key={d} className="flex items-center gap-4 border-b border-rule py-4 text-[0.9375rem]"><Tick />{d}</li>
                ))}
              </ul>
              <div className="hero-in mt-10 grid gap-4 sm:justify-items-start" style={{ "--d": "0.7s" } as React.CSSProperties}>
                <a className="btn btn-primary" href={waLink(messages.piece(p.name, p.code, p.slug))} target="_blank" rel="noopener"><WhatsAppIcon size={17} />Enquire on WhatsApp</a>
                <p className="t-small soft flex items-center gap-2"><Sparkle size={9} className="text-ochre" />Every piece can be personalised.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sheet" style={{ background: "var(--color-sheet-tint)" }} aria-labelledby="related">
        <div className="wrap">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow className="rise">More from the house</Eyebrow>
              <h2 id="related" className="t-h1 rise mt-6">You may also <em>like</em></h2>
            </div>
            <Link className="link rise" href="/collections">All pieces <Arrow /></Link>
          </div>
          <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
            {related.map((r, i) => (
              <li key={r.slug}><PieceCard piece={r} aspect="1/1" arch i={i} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" /></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
