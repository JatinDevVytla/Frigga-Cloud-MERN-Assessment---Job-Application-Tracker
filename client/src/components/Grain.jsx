// Fixed full-viewport fractal-noise grain overlay (decorative).
export default function Grain() {
  return (
    <svg className="fixed inset-0 w-full h-full pointer-events-none z-50 opacity-[0.035]" aria-hidden="true">
      <filter id="gauntlet-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#gauntlet-noise)" />
    </svg>
  );
}
