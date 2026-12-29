'use client'

import { AID_STAGES, AidLegend, AidStageList, AidTask, useAidStage } from '@/components/figures/aid-task'
import { useCycle } from '@/lib/use-cycle'
import { cn } from '@/lib/utils'

const REGIONS = ['ACC', 'BLA', 'NAc shell', 'Insula']
const STEPS = ['Annotate in CinePlex', 'Align LFP in NeuroExplorer', 'Compare spectra', 'Decode held-out sessions']

export function RangelFigure() {
  const [stage, pick] = useAidStage()
  return (
    <figure className="mt-5">
      <div className="grid gap-x-7 gap-y-4 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:grid-cols-[min(52%,44vh)_minmax(0,1fr)]">
        <div>
          <AidTask stage={stage} />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <AidLegend />
          </div>
        </div>
        <div className="min-w-0">
          <AidStageList stage={stage} onPick={pick} />
        </div>
      </div>
      <div className="relative mt-3 grid grid-cols-[4.6rem_1fr] gap-x-3">
        <div className="grid h-24 grid-rows-4 lg:h-[10vh]">
          {REGIONS.map((r, i) => (
            <span key={r} className={cn('t-mono self-center whitespace-nowrap', i === 1 ? 'text-[color:var(--signal-ink)]' : 'text-muted-foreground')}>{r}</span>
          ))}
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 w-1/3 bg-primary/[0.07] transition-[left] duration-700" style={{ left: `${(stage * 100) / 3}%` }} aria-hidden="true" />
          <div data-anchor="lfp" className="h-24 lg:h-[10vh]" />
        </div>
        <span />
        <div className="grid grid-cols-3 pt-1">
          {AID_STAGES.map((s, i) => (
            <span key={s.name} className={cn('t-mono pl-1.5', i === stage ? 'text-foreground' : 'text-muted-foreground')}>{s.name}</span>
          ))}
        </div>
      </div>
      <ol className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-[0.8rem] text-muted-foreground" aria-label="Analysis plan">
        {STEPS.map((s, i) => (
          <li key={s} className="flex gap-2">
            {i > 0 && <span className="text-[color:var(--signal)]" aria-hidden="true">→</span>}
            {s}
          </li>
        ))}
      </ol>
      <figcaption className="t-small mt-2 text-muted-foreground">Fig. 1. The lab’s helping task and my planned analysis. Schematic and illustrative signals.</figcaption>
    </figure>
  )
}

/** Pixel grid standing in for a trials × neurons matrix. */
function Matrix({ rows = 7, cols = 24 }: { rows?: number; cols?: number }) {
  return (
    <div className="grid max-w-md gap-[2px]" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }} aria-hidden="true">
      {Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols)
        const c = i % cols
        const v = ((Math.sin(r * 12.9 + c * 78.2) * 43758.5) % 1 + 1) % 1
        return <span key={i} className="aspect-square" style={{ background: r % 2 ? 'var(--signal)' : 'var(--primary)', opacity: Number((0.12 + v * 0.75).toFixed(2)) }} />
      })}
    </div>
  )
}

function Step({ n, title, on, children }: { n: number; title: string; on: boolean; children: React.ReactNode }) {
  return (
    <div className={cn('border-t-2 pt-2.5 transition-colors duration-700', on ? 'border-[color:var(--signal)]' : 'border-border')}>
      <p className="t-mono text-[color:var(--signal-ink)]">0{n}</p>
      <p className="mb-2.5 mt-0.5 font-display text-[1.2rem] leading-tight">{title}</p>
      {children}
    </div>
  )
}

export function DecoderFlow({ home = false }: { home?: boolean }) {
  const [k] = useCycle(4, 1800)
  const left = k % 2 === 0
  return (
    <div className={cn(!home && 'grid gap-8 lg:grid-cols-2 lg:gap-10')}>
      <div className="grid items-start gap-6 sm:grid-cols-[1fr_1fr]">
        <Step n={1} title="The mouse chooses" on={k === 0}>
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 150 112" className="w-32 shrink-0" role="img" aria-label="A mouse turns a wheel left or right toward a visual stimulus">
              <rect x="8" y="2" width="134" height="34" fill="none" stroke="currentColor" strokeOpacity=".3" />
              <g style={{ transform: `translateX(${left ? 0 : 66}px)`, transition: 'transform .9s' }}>
                {[0, 7, 14, 21].map((x) => <rect key={x} x={28 + x} y="9" width="4" height="20" fill="var(--primary)" />)}
              </g>
              <g style={{ transform: `rotate(${left ? -50 : 50}deg)`, transformOrigin: '75px 64px', transition: 'transform .9s' }}>
                <circle cx="75" cy="64" r="20" fill="none" stroke="var(--signal)" strokeWidth="1.5" />
                <path d="M75 44v40M55 64h40" stroke="var(--signal)" />
              </g>
              <text x="22" y="70" fontSize="12" textAnchor="middle" fill="var(--signal)" opacity={left ? 1 : 0.3}>←</text>
              <text x="128" y="70" fontSize="12" textAnchor="middle" fill="var(--signal)" opacity={left ? 0.3 : 1}>→</text>
              <ellipse cx="75" cy="98" rx="11" ry="10" fill="var(--background)" stroke="currentColor" />
              <circle cx="66" cy="92" r="3" fill="var(--background)" stroke="currentColor" />
              <circle cx="84" cy="92" r="3" fill="var(--background)" stroke="currentColor" />
              <text x="46" y="104" fontSize="8" textAnchor="end" fill="currentColor" opacity=".6">mouse</text>
            </svg>
            <p className="t-small text-muted-foreground">A stimulus appears on a screen. The mouse turns a wheel to choose.</p>
          </div>
        </Step>
        <Step n={2} title="Build the spike matrix" on={k === 1}>
          <Matrix />
          <p className="t-small mt-2 text-muted-foreground"><strong className="font-medium text-foreground">569 trials × 1,557 neurons</strong>, one spike count per cell</p>
        </Step>
      </div>
      {home && (
        <div className="mt-4">
          <p className="t-mono mb-1 text-muted-foreground">Spikes around the moment of choice</p>
          <div className="relative">
            <div data-anchor="raster" className="h-[18vh] min-h-28 w-full" />
            <span className="absolute inset-y-0 left-[42%] border-l border-dashed border-foreground/40" aria-hidden="true" />
          </div>
        </div>
      )}
      <div className={cn('grid items-start gap-6 sm:grid-cols-[1fr_1fr]', home && 'mt-5')}>
        <Step n={3} title="Predict from the spikes" on={k === 2}>
          <p className="t-small text-muted-foreground">Logistic regression, trained on 70% of trials and tested on the other 30%.</p>
        </Step>
        <Step n={4} title="Check against shuffled labels" on={k === 3}>
          <p className="t-small text-muted-foreground">
            {home ? 'Retrain 200 times with scrambled choices to see what pure chance looks like.' : <><strong className="font-medium text-foreground">71.3%</strong> on held-out trials vs <strong className="font-medium text-foreground">47.2%</strong> when the labels were scrambled.</>}
          </p>
        </Step>
      </div>
    </div>
  )
}
