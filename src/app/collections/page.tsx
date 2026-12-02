import type { Metadata } from "next";
import { Suspense } from "react";
import { CollectionGrid } from "@/components/site/CollectionGrid";
import { getWebsitePieces } from "@/lib/pieces";

export const metadata: Metadata = {
  title: "Collections",
  description: "Every Arena piece, each made to order. Necklaces, sets, earrings, bangles and pieces drawn from sketch.",
};

export default function CollectionsPage() {
  const pieces = getWebsitePieces();
  return (
    <Suspense fallback={<div className="on-velvet" style={{ minHeight: "100svh" }} />}>
      <CollectionGrid pieces={pieces} />
    </Suspense>
  );
}
