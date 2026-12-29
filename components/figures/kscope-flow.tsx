'use client'

import { useState } from 'react'
import { ScaledFrame } from '@/components/figures/scaled-frame'
import { cn } from '@/lib/utils'

export const KSCOPE_SRC = '/projects/owkin/demo/index.html'

/** The K-Scope evidence-card dashboard, replaying a recorded run. */
export function KScopeDashboard({ tall }: { tall?: boolean }) {
  return (
    <ScaledFrame
      title="K-Scope evidence-card dashboard"
      src={KSCOPE_SRC}
      width={1300}
      className={cn('border border-border bg-[#f3efe7]', tall ? 'h-[min(88vh,880px)] min-h-[34rem]' : 'h-[min(80vh,760px)] min-h-[30rem]')}
    />
  )
}

/** Tumor epithelium values from the team's recorded evidence card. */
const TESTS = [
  {
    name: 'Probe', q: 'Is the idea in there?', value: '1.00', unit: 'held-out AUROC',
    d: 'A regularized logistic regression on the 1,024-dimensional embedding separates tumor from normal tissue: 600 tiles of each, 720 to fit and 480 held out.',
  },
  {
    name: 'Necessity', q: 'Does removing it hurt?', value: '7.78', unit: 'margin drop, ≈0 for random',
    d: 'The tumor direction is projected out inside the network at layers 7, 15 and 23 and the forward pass is rerun. Twelve random directions of the same size serve as the control.',
  },
  {
    name: 'Sufficiency', q: 'Does adding it flip?', value: '100%', unit: 'flipped, 0% for random',
    d: 'The tumor direction is added to normal-tissue embeddings until they cross into “tumor.” Random pushes of the same size cross none. On its own this test is close to circular, so it can’t ground a claim alone.',
  },
  {
    name: 'Specificity', q: 'Is only this affected?', value: '0.06', unit: 'overlap with an unrelated idea',
    d: 'Removing a different axis, stroma versus muscle, leaves the tumor probe at 1.00 accuracy. The two directions are nearly perpendicular.',
  },
]

export function KScopeBattery() {
  const [i, setI] = useState(1)
  const t = TESTS[i]
  return (
    <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
      <ol className="lg:col-span-4" role="tablist" aria-label="Tests in the K-Scope battery">
        {TESTS.map((x, k) => (
          <li key={x.name} className="border-t border-border">
            <button type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)} className={cn('grid w-full cursor-pointer grid-cols-[2rem_1fr] py-3.5 text-left', k !== i && 'text-muted-foreground hover:text-foreground')}>
              <span className="t-mono pt-1 text-[color:var(--signal-ink)]">0{k + 1}</span>
              <span><span className="block font-display text-[1.45rem] leading-tight">{x.name}</span><span className="t-small text-muted-foreground">{x.q}</span></span>
            </button>
          </li>
        ))}
      </ol>
      <div className="lg:col-span-8" role="tabpanel" aria-live="polite">
        <p className="t-mono text-primary">Tumor epithelium · recorded run</p>
        <p className="mt-3 flex flex-wrap items-baseline gap-x-5">
          <span className="font-display text-[clamp(3.4rem,7vw,6rem)] font-light leading-none tracking-[-0.04em]">{t.value}</span>
          <span className="t-body text-muted-foreground">{t.unit}</span>
        </p>
        <p className="t-lead mt-5 max-w-[38rem] text-muted-foreground">{t.d}</p>
        {i === 1 && (
          <div className="mt-8 grid max-w-[34rem] grid-cols-3 items-end gap-4" aria-label="Margin drop by layer">
            {([['Layer 7', 0.55], ['Layer 15', 3.56], ['Layer 23', 7.78]] as const).map(([l, v]) => (
              <div key={l}>
                <p className="font-display text-xl">{v}</p>
                <div className="mt-1 bg-[color:var(--signal)]" style={{ height: `${v * 12}px` }} />
                <p className="t-mono mt-1.5 text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>
        )}
        {i === 1 && <p className="t-small mt-4 max-w-[34rem] text-muted-foreground">Removed early, the signal is mostly rebuilt by later layers. The dependence shows up deeper in the network.</p>}
      </div>
    </div>
  )
}
