'use client'

import { useState } from 'react'

const PANELS = [
  ['D', 'Shuffled labels', 'The gray histogram is performance on shuffled labels. The real decoder, in red, sits far to the right of all of them.', 0, 1],
  ['C', 'How many components', 'Performance climbs quickly and levels off near 11 principal components, so a compact summary of the population is enough.', 2, 0],
  ['A', 'Shared variance', 'No single component dominates. The first 20 together explain under 30% of the variance.', 0, 0],
  ['B', 'Population geometry', 'Each dot is a trial. Left and right choices overlap in the first two components alone.', 1, 0],
  ['E', 'Fold scores', 'ROC-AUC stays between about 0.83 and 0.90 across the five cross-validation folds.', 1, 1],
  ['F', 'Confusion matrix', 'Counts of left and right predictions on the full-dataset fit.', 2, 1],
] as const

/** Shows one panel of the results figure at a time. */
export function DecoderPanels() {
  const [i, setI] = useState(0)
  const [letter, title, text, c, r] = PANELS[i]
  // crop box in fractions of the 1969 × 1668 figure
  const x = [0, 0.34, 0.675][c]
  const w = [0.33, 0.33, 0.325][c]
  const y = r ? 0.56 : 0.07
  const h = 0.44
  return (
    <div>
      <div className="flex flex-wrap">
        {PANELS.map(([l, t], k) => <button key={l} type="button" className="seg" aria-pressed={i === k} onClick={() => setI(k)}>{t}</button>)}
      </div>
      <div className="mt-5 grid gap-8 sm:grid-cols-[minmax(0,22rem)_1fr] sm:items-center">
        <div role="img" aria-label={`Panel ${letter}: ${title}`} className="overflow-hidden bg-white" style={{ aspectRatio: `${(w * 1969) / (h * 1668)}`, backgroundImage: 'url(/projects/neural-decoder/decoder_results.png)', backgroundSize: `${100 / w}% auto`, backgroundPosition: `${(x / (1 - w)) * 100}% ${(y / (1 - h)) * 100}%` }} />
        <div>
          <p className="t-mono text-[color:var(--signal-ink)]">Panel {letter}</p>
          <h3 className="t-3 mt-1">{title}</h3>
          <p className="t-body mt-2 text-muted-foreground">{text}</p>
          <a href="/projects/neural-decoder/decoder_results.png" target="_blank" rel="noreferrer" className="link mt-4">Full figure</a>
        </div>
      </div>
    </div>
  )
}

const FOLDS = [75.4, 69.3, 81.6, 74.6, 75.2]

export function FoldChart() {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="t-3">Five-fold cross-validation</h3>
        <span className="t-mono text-[color:var(--signal-ink)]">dashed line: shuffled labels, 47.2%</span>
      </div>
      <div className="relative mt-6 flex h-56 items-end gap-3 border-b border-border sm:gap-6">
        <div className="absolute inset-x-0 z-10 border-t border-dashed border-[color:var(--signal)]" style={{ bottom: '47.2%' }} />
        {FOLDS.map((f, i) => (
          <div key={i} className="relative h-full flex-1 text-center">
            <span className="t-mono absolute inset-x-0" style={{ bottom: `calc(${f}% + 4px)` }}>{f}%</span>
            <span className="absolute inset-x-0 bottom-0 bg-primary/60" style={{ height: `${f}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-3 sm:gap-6">{FOLDS.map((_, i) => <span key={i} className="t-mono flex-1 text-center text-muted-foreground">Fold {i + 1}</span>)}</div>
      <p className="t-small mt-4 text-muted-foreground">Accuracy per fold from my BIPN 162 notebook. Every fold clears the shuffled baseline.</p>
    </div>
  )
}
