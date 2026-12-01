import { Reveal } from '@/components/media/Reveal';
import { BackgroundVideo } from '@/components/media/BackgroundVideo';
import { media } from '@/content/media';
import { videoBreakLine } from '@/content/copy';

export function VideoBreak() {
  return (
    <section
      className="on-dark relative h-[80svh] min-h-[480px] w-full overflow-hidden bg-black text-ivory lg:h-svh"
      aria-label="Craft"
    >
      <BackgroundVideo {...media.craft} />
      <div
        className="absolute inset-0 bg-linear-to-t from-black/72 via-black/35 via-45% to-transparent to-60%"
        aria-hidden="true"
      />
      <div className="relative container-luxe flex h-full items-end gutter pb-16 lg:pb-24">
        <Reveal>
          <p className="max-w-[18ch] font-serif text-h1">{videoBreakLine}</p>
        </Reveal>
      </div>
    </section>
  );
}
