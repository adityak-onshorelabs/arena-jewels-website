import type { Metadata } from "next";
import { Suspense } from "react";
import { Collection } from "@/components/site/Collection";
import { Words } from "@/components/site/Words";
import { Eyebrow } from "@/components/site/marks";
import { NecklaceDrawing } from "@/components/site/illustrations";
import { getWebsitePieces } from "@/lib/pieces";

export const metadata: Metadata = {
  title: "Collections",
  description: "Every Arena piece, each made to order. Necklaces, sets, earrings, bangles and pieces drawn from sketch.",
};

export default function CollectionsPage() {
  const pieces = getWebsitePieces();
  return (
    <>
      <section className="sheet in relative overflow-hidden" style={{ paddingTop: "calc(var(--header-h) + clamp(56px, 8vw, 120px))", paddingBottom: "clamp(40px, 5vw, 64px)" }}>
        <div className="wrap grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="hero-in"><Eyebrow>The collection · {pieces.length} pieces</Eyebrow></div>
            <Words as="h1" className="t-display hero-words mt-8" accent="made" text="Pieces we have made" />
            <p className="t-lead soft hero-in mt-8 max-w-[30em]" style={{ "--d": "0.6s" } as React.CSSProperties}>
              Every piece is made to order, and every piece can be changed in size, metal or stones to suit you.
            </p>
          </div>
          <div className="hidden justify-end lg:col-span-4 lg:flex">
            <NecklaceDrawing className="w-72 text-ochre" delay={0.5} />
          </div>
        </div>
      </section>
      <Suspense fallback={<div style={{ minHeight: "100svh" }} />}>
        <Collection pieces={pieces} />
      </Suspense>
    </>
  );
}
