import Link from "next/link";
import { Arrow, Eyebrow } from "@/components/site/marks";
import { DiamondTop } from "@/components/site/illustrations";

export default function NotFound() {
  return (
    <section className="sheet in" style={{ paddingTop: "calc(var(--header-h) + 96px)", minHeight: "80svh" }}>
      <div className="wrap grid justify-items-center text-center">
        <DiamondTop className="w-28 text-ochre" />
        <Eyebrow className="mt-10">404 · A blank sheet</Eyebrow>
        <h1 className="t-h1 mt-6 max-w-[12em]">This page has not been <em>drawn</em> yet.</h1>
        <p className="soft mt-6 measure">The piece or page you were looking for is not here. The collection is a good place to start again.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-x-8">
          <Link className="link" href="/collections">Explore the collection <Arrow /></Link>
          <Link className="link" href="/">Home <Arrow /></Link>
        </div>
      </div>
    </section>
  );
}
