// Rebuilt wordmark (DESIGN 02 §10) from source/logo-photo.jpeg. Interim until the
// original vector arrives (Q2): letterforms use Bodoni Moda as a tracing aid.
const star = (x: number, y: number, r: number) =>
  `M${x} ${y - r} Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y} Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r} Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y} Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r}Z`;

export function Logo({ className, title = "Arena Jewels" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 600 232" className={className} role="img" aria-label={title} fill="currentColor">
      <text x="300" y="150" textAnchor="middle" textLength="520" lengthAdjust="spacingAndGlyphs"
        style={{ fontFamily: "var(--font-logo), 'Bodoni Moda', Didot, serif", fontWeight: 500, fontSize: 158 }}>
        ARENA
      </text>
      {/* swash: tail left of the first A, up through it and under the R */}
      <path d="M18 168 C 70 160, 120 112, 205 98 C 262 89, 300 104, 312 140 C 318 158, 336 170, 368 172"
        fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="58" cy="154" r="7.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="58" cy="154" r="3" />
      {/* sparkle with stone on the last A crossbar */}
      <path d={star(512, 112, 22)} />
      <circle cx="512" cy="112" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
      <text x="300" y="214" textAnchor="middle" textLength="236" lengthAdjust="spacing"
        style={{ fontFamily: "var(--font-logo), 'Bodoni Moda', Didot, serif", fontWeight: 500, fontSize: 40 }}>
        JEWELS
      </text>
      <rect x="108" y="200" width="54" height="1.6" />
      <rect x="438" y="200" width="54" height="1.6" />
      <path d={star(100, 200.8, 6)} />
      <path d={star(500, 200.8, 6)} />
    </svg>
  );
}
