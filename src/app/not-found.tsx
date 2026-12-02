import Link from "next/link";
import { Arrow, CentreLines, SheetLabel } from "@/components/site/marks";

export default function NotFound() {
  return (
    <section className="sheet in" style={{ paddingTop: "calc(var(--header-h) + 96px)", minHeight: "80svh" }}>
      <CentreLines x={null} y="calc(var(--header-h) + 48px)" />
      <div className="wrap grid justify-items-center text-center">
        <SheetLabel n="404" title="A blank sheet" />
        <h1 className="t-h1 max-w-[14em]">This page has not been drawn yet.</h1>
        <p className="soft mt-6 measure">The piece or page you were looking for is not here. The collection is a good place to start again.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-x-7">
          <Link className="link" href="/collections">Explore the collection <Arrow /></Link>
          <Link className="link" href="/">Home <Arrow /></Link>
        </div>
      </div>
    </section>
  );
}
