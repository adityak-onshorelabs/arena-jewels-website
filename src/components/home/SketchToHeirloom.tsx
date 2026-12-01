import { PhoneSlider } from './sketch/PhoneSlider';
import { PinnedReveal } from './sketch/PinnedReveal';
import type { SketchCopy, SketchPair } from './sketch/types';

export type { SketchPair } from './sketch/types';

interface SketchToHeirloomProps extends SketchCopy {
  pairs: SketchPair[];
}

/** Home H3: the hand sketches turning into finished pieces (docs/01-prd.md §7). */
export function SketchToHeirloom(props: SketchToHeirloomProps) {
  return (
    <section aria-labelledby="sketch-heading" className="bg-ivory-soft">
      <PinnedReveal {...props} />
      <PhoneSlider {...props} />
    </section>
  );
}
