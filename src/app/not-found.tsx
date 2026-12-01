import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';

export default function NotFound() {
  return (
    <section className="container-luxe flex min-h-[80svh] flex-col items-start justify-center gutter pt-[calc(60px+env(safe-area-inset-top))] pb-24">
      <p className="eyebrow text-grey">Page not found</p>
      <h1 className="mt-4 max-w-[16ch] text-h1">This page has not been drawn yet.</h1>
      <p className="mt-6 max-w-[34em] text-lead text-grey">
        The piece or page you were looking for is not here. Perhaps one of these will do.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Button href="/collections">Explore the collection</Button>
        <TextLink href="/" arrow>
          Return home
        </TextLink>
      </div>
    </section>
  );
}
