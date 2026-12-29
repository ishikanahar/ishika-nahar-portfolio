/** Simulated spikes around a choice. Deterministic, so it renders on the server. */
const ROWS = 34
const lines = (() => {
  let s = 41
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  const a: string[] = []
  const b: string[] = []
  for (let r = 0; r < ROWS; r++) {
    const tuned = r % 3 === 0
    const base = 0.05 + rnd() * 0.05
    for (let k = 0; k < 150; k++) {
      const u = k / 150
      const post = u > 0.44 && u < 0.72 ? 1 : 0
      const rate = base * (tuned ? 1 + post * 5.5 : 1 - post * 0.45)
      if (rnd() < rate) (tuned ? a : b).push(`M${(u * 1000 + rnd() * 5).toFixed(1)} ${r * 10 + 1.5}v7`)
    }
  }
  return { a: a.join(''), b: b.join('') }
})()

export function RasterFigure({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 1000 ${ROWS * 10}`} preserveAspectRatio="none" className={className} role="img" aria-label="Simulated spike raster. A third of the neurons fire more after the choice.">
      <path d={lines.b} stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      <path d={lines.a} stroke="var(--signal)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <line x1="440" x2="440" y1="0" y2={ROWS * 10} stroke="currentColor" strokeOpacity="0.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
