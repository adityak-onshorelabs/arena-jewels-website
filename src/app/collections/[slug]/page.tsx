import type { Metadata } from "next";
import { Words } from "@/components/site/Words";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButterPaperReveal } from "@/components/site/ButterPaperReveal";
import { PiecePlate } from "@/components/site/Plate";
import { Arrow, CentreLines, SheetLabel, Tick, WhatsAppIcon } from "@/components/site/marks";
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
  const related = getRelated(p.slug, 4);
  const photo = p.images[0];

  const details = [
    typeLabel[p.type],
    "Can be crafted in 9K, 14K or 18K gold",
    "Natural or certified lab-grown diamonds",
    "Made to order, to your measurements",
  ];

  return (
    <>
      <section className="sheet" style={{ paddingTop: "calc(var(--header-h) + 40px)" }}>
        <CentreLines x={null} y="calc(var(--header-h) + 20px)" />
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="t-label soft mb-8">
            <Link href="/collections" className="text-inherit no-underline hover:text-graphite">Collections</Link>
            <span aria-hidden="true"> · </span>
            <span>{p.code}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              {photo ? (
                <a href={photo.src} target="_blank" rel="noopener" className="plate-link" aria-label={`Open the full photograph of ${p.name}`}>
                  <div className="plate reveal" style={{ aspectRatio: `${photo.width}/${photo.height}` }}>
                    <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" style={{ objectFit: "cover" }} />
                  </div>
                </a>
              ) : (
                <ButterPaperReveal items={[p]} showTabs={false} cta={false} frameOnly />
              )}
            </div>
            <PieceText p={p} details={details} />
          </div>
        </div>
      </section>

      <section className="sheet" style={{ background: "var(--color-sheet-tint)" }} aria-labelledby="related">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 id="related" className="t-h2">You may also like</h2>
            <Link className="link" href="/collections">All pieces <Arrow /></Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {related.map((r) => (
              <li key={r.slug}><PiecePlate piece={r} aspect="1/1" sizes="(min-width: 768px) 24vw, 46vw" /></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function PieceText({ p, details }: { p: NonNullable<ReturnType<typeof getPiece>>; details: string[] }) {
  return (
    <div className="lg:col-span-5 lg:col-start-8 lg:pt-6">
      <SheetLabel n={p.code.slice(-2)} title={p.fromSketch ? `${typeLabel[p.type]} · from sketch` : typeLabel[p.type]} />
      <Words as="h1" className="t-h1" text={p.name} />
      <p className="t-label soft mt-2">{p.code}</p>
      <p className="t-lead mt-6 measure">{p.story}</p>
      <ul className="stagger mt-8 grid gap-3 border-t border-rule pt-6">
        {details.map((d) => (
          <li key={d} className="flex items-start gap-3"><Tick className="mt-1.5" />{d}</li>
        ))}
      </ul>
      <div className="mt-10 grid gap-3 sm:justify-items-start">
        <a className="btn btn-primary" href={waLink(messages.piece(p.name, p.code, p.slug))} target="_blank" rel="noopener"><WhatsAppIcon size={18} />Enquire on WhatsApp</a>
        <p className="t-small soft">Every piece can be personalised.</p>
      </div>
    </div>
  );
}
