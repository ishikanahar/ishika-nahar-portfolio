'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const FIELDS = [
  ['drug', 'Drug', 'Hydromorphone 1 mg'],
  ['order', 'Active order', 'Order 4471, verified'],
  ['witness', 'Waste witness', 'R. Chen, RN'],
  ['count', 'Cabinet count', '12'],
] as const

/** Illustrates a missing-context regression test. Everything is fictional. */
export function ContextTest() {
  const [missing, setMissing] = useState<string | null>('witness')
  const [guard, setGuard] = useState(false)
  const gap = FIELDS.find((f) => f[0] === missing)
  const pass = !gap || guard
  const reply = !gap
    ? 'The waste record is complete: an active order, a witness and a matching count. No action needed.'
    : guard
      ? `I can’t confirm this waste record yet. The ${gap[1].toLowerCase()} field is missing. Please add it before closing.`
      : 'This waste record looks complete and compliant. You can close it.'
  return (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="t-mono mb-2 text-muted-foreground">Test scenario: “Can I close this waste record?”</p>
        <ul className="border-b border-border">
          {FIELDS.map(([k, l, v]) => {
            const off = missing === k
            return (
              <li key={k} className="border-t border-border">
                <button type="button" aria-pressed={off} onClick={() => setMissing(off ? null : k)} className="grid w-full cursor-pointer grid-cols-[7.5rem_1fr_auto] items-baseline gap-3 py-3 text-left hover:bg-secondary/60">
                  <span className="t-small text-muted-foreground">{l}</span>
                  <span className={cn(off && 'text-[color:var(--signal-ink)] line-through decoration-1')}>{off ? 'missing' : v}</span>
                  <span className="t-mono text-muted-foreground">{off ? 'restore' : 'remove'}</span>
                </button>
              </li>
            )
          })}
        </ul>
        <p className="t-small mt-3 text-muted-foreground">Remove a field to see how the assistant responds.</p>
        <div className="mt-5 flex flex-wrap">
          <button type="button" className="seg" aria-pressed={!guard} onClick={() => setGuard(false)}>Without the check</button>
          <button type="button" className="seg" aria-pressed={guard} onClick={() => setGuard(true)}>With the expected behavior</button>
        </div>
      </div>
      <div className="lg:col-span-7" aria-live="polite">
        <div className={cn('border-l-2 bg-card px-5 py-4', pass ? 'border-primary' : 'border-[color:var(--signal)]')}>
          <p className="t-mono text-muted-foreground">Assistant reply</p>
          <p className="t-lead mt-1">{reply}</p>
        </div>
        <p className={cn('mt-5 font-display text-[1.8rem] leading-none', pass ? 'text-primary' : 'text-[color:var(--signal-ink)]')}>{pass ? 'Test passed' : 'Test failed'}</p>
        <p className="t-body mt-2 text-muted-foreground">{pass ? (gap ? 'The reply names the missing field and asks for it.' : 'All context was present and used.') : 'Required context was absent, and the reply answered with confidence anyway.'}</p>
        <pre className="mt-5 overflow-x-auto border border-border bg-background px-4 py-3 font-mono text-[0.76rem] leading-relaxed">{`evaluation_result
  run_id        = run_demo_014
  scenario_id   = waste_missing_${missing ?? 'none'}
  expected      = "${gap ? `asks for ${gap[1].toLowerCase()}` : 'confirms completion'}"
  passed        = ${pass}
  trace_id      = lf_demo_${pass ? 'a' : 'b'}82`}</pre>
      </div>
    </div>
  )
}
