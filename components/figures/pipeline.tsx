'use client'

import { useId, useState } from 'react'
import { cn } from '@/lib/utils'

export interface PipeStep {
  title: string
  tool?: string
  body: string
  /** short facts shown beside the explanation */
  spec?: [string, string][]
  /** monospaced example */
  code?: string
}

/** A clickable pipeline. One step is explained at a time, like slides in a walkthrough. */
export function Pipeline({ steps, label, note }: { steps: PipeStep[]; label: string; note?: string }) {
  const [i, setI] = useState(0)
  const id = useId()
  const s = steps[i]
  return (
    <div>
      <ol
        role="tablist"
        aria-label={label}
        className="grid grid-cols-2 gap-x-3 sm:grid-cols-3 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))]"
        style={{ '--n': steps.length } as React.CSSProperties}
      >
        {steps.map((x, k) => (
          <li key={x.title}>
            <button
              type="button"
              role="tab"
              id={`${id}-${k}`}
              aria-selected={k === i}
              aria-controls={`${id}-p`}
              onClick={() => setI(k)}
              className={cn('relative w-full cursor-pointer border-t-2 pb-5 pt-3 text-left transition-colors', k === i ? 'border-[color:var(--signal)]' : k < i ? 'border-primary/50' : 'border-border hover:border-foreground/50')}
            >
              <span className="t-mono block text-[color:var(--signal-ink)]">{String(k + 1).padStart(2, '0')}</span>
              <span className={cn('mt-1 block font-display text-[1.25rem] leading-tight', k !== i && 'text-muted-foreground')}>{x.title}</span>
            </button>
          </li>
        ))}
      </ol>
      <div id={`${id}-p`} role="tabpanel" aria-labelledby={`${id}-${i}`} className="border-t border-border pt-7 lg:min-h-[15rem]">
        <div key={i} className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
          <div className={s.spec || s.code ? 'lg:col-span-6' : 'lg:col-span-9'}>
            {s.tool && <p className="t-mono text-primary">{s.tool}</p>}
            <h3 className="t-2 mt-1 !text-[clamp(1.6rem,2.2vw,2.2rem)]">{s.title}</h3>
            <p className="t-lead mt-3 max-w-[38rem] text-muted-foreground">{s.body}</p>
            <div className="mt-6 flex items-center gap-6">
              {i > 0 && <button type="button" className="cursor-pointer py-1 text-muted-foreground hover:text-foreground" onClick={() => setI(i - 1)}>← Back</button>}
              <button type="button" className="link" onClick={() => setI((i + 1) % steps.length)}>
                {i < steps.length - 1 ? `Next: ${steps[i + 1].title}` : 'Start over'}
              </button>
            </div>
          </div>
          {(s.spec || s.code) && (
            <div className="min-w-0 space-y-5 lg:col-span-6">
              {s.spec && (
                <dl className="border-b border-border">
                  {s.spec.map(([k, v]) => (
                    <div key={k} className="grid gap-x-5 gap-y-0.5 border-t border-border py-2.5 sm:grid-cols-[9.5rem_1fr]">
                      <dt className="t-small text-muted-foreground">{k}</dt>
                      <dd className="text-[0.95rem] leading-snug">{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {s.code && <pre className="overflow-x-auto border-l-2 border-[color:var(--signal)] bg-card px-4 py-3 font-mono text-[0.76rem] leading-relaxed">{s.code}</pre>}
            </div>
          )}
        </div>
      </div>
      {note && <p className="t-small mt-8 text-muted-foreground">{note}</p>}
    </div>
  )
}
