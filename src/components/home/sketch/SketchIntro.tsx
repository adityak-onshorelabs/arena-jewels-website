interface SketchIntroProps {
  eyebrow: string;
  heading: string;
}

export function SketchIntro({ eyebrow, heading }: SketchIntroProps) {
  return (
    <>
      <p className="eyebrow text-grey">{eyebrow}</p>
      <h2 id="sketch-heading" className="mt-4 text-h2">
        {heading}
      </h2>
    </>
  );
}
