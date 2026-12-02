// Gives unknown or withheld piece URLs a real 404 status (Cache Components streams
// the [slug] page, so notFound() inside it renders the 404 page with status 200).
import { NextResponse, type NextRequest } from "next/server";
import { getWebsitePieces } from "@/lib/pieces";

const slugs = new Set(getWebsitePieces().map((p) => p.slug));

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !slugs.has(slug)) {
    return NextResponse.rewrite(new URL("/_piece-not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/collections/:slug",
};
