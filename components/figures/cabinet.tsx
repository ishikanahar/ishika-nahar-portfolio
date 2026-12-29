'use client'

import { useEffect, useState } from 'react'
import { RUN_CASES, RUN_STEPS } from '@/content/run-cases'
import { useMind } from '@/lib/mind/store'
import { cn } from '@/lib/utils'

/** Schematic of an automated dispensing cabinet. */
export function CabinetDrawing({ open, flag }: { open: number; flag: boolean }) {
  return (
    <svg viewBox="0 0 220 300" className="h-auto w-full" aria-hidden="true">
      <rect x="20" y="8" width="170" height="280" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <rect x="36" y="22" width="96" height="62" fill="var(--secondary)" stroke="currentColor" strokeOpacity=".5" />
      <path d="M46 38h50M46 50h70M46 62h36" stroke="currentColor" strokeOpacity=".45" />
      <circle cx="160" cy="40" r="9" fill={flag ? 'var(--signal)' : 'var(--primary)'} style={{ transition: 'fill .4s' }} />
      <rect x="146" y="62" width="28" height="22" fill="none" stroke="currentColor" strokeOpacity=".5" />
      {Array.from({ length: 6 }, (_, i) => {
        const on = i === open
        return (
          <g key={i} style={{ transform: on ? 'translateX(18px)' : 'none', transition: 'transform .7s cubic-bezier(.3,0,.2,1)' }}>
            <rect x="32" y={100 + i * 30} width="146" height="25" fill={on ? (flag ? 'var(--signal)' : 'var(--primary)') : 'none'} fillOpacity={0.18} stroke={on ? (flag ? 'var(--signal)' : 'var(--primary)') : 'currentColor'} strokeOpacity={on ? 1 : 0.4} />
            <text x="42" y={117 + i * 30} fontSize="11" className="font-mono" fill="currentColor" opacity=".7">{i + 1}</text>
            <path d={`M92 ${112 + i * 30}h26`} stroke="currentColor" strokeOpacity=".6" />
          </g>
        )
      })}
    </svg>
  )
}

/** Pick a fictional cabinet event and follow it through to Pip. */
export function CabinetAudit({ autoplay = true }: { autoplay?: boolean }) {
  const [ci, setCi] = useState(0)
  const [step, setStep] = useState(4)
  const [run, setRun] = useState(0)
  const paused = useMind((s) => s.paused)
  const c = RUN_CASES[ci]

  useEffect(() => {
    if (!run || !autoplay) return
    if (step >= 4) return
    const id = window.setTimeout(() => setStep((s) => s + 1), paused ? 0 : 750)
    return () => window.clearTimeout(id)
  }, [run, step, autoplay, paused])

  const pick = (i: number) => {
    setCi(i)
    setStep(0)
    setRun((r) => r + 1)
  }

  return (
    <div>
      <div className="flex flex-wrap items-center">
        {RUN_CASES.map((k, i) => (
          <button key={k.id} type="button" className="seg" aria-pressed={i === ci} onClick={() => pick(i)}>{k.label}</button>
        ))}
      </div>
      <div className="mt-6 grid items-start gap-x-10 gap-y-8 sm:grid-cols-[minmax(9rem,13rem)_minmax(0,1fr)]">
        <div className="mx-auto w-full max-w-[13rem]">
          <CabinetDrawing open={c.drawer} flag={!c.pass && step >= 2} />
          <p className="t-mono mt-3 text-center text-muted-foreground">Dispensing cabinet</p>
        </div>
        <ol aria-live="polite" className="border-b border-border">
          {RUN_STEPS.map((s, i) => {
            const on = i <= step
            const hot = !c.pass && i === 2 && on
            return (
              <li key={s} className={cn('grid gap-x-5 gap-y-1 border-t border-border py-3.5 transition-opacity duration-500 sm:grid-cols-[6.5rem_1fr]', on ? 'opacity-100' : 'opacity-25')}>
                <span className={cn('font-display text-xl leading-tight', hot && 'text-[color:var(--signal-ink)]')}>{s}</span>
                <span className="text-[0.97rem] leading-relaxed">{c.text[s]}</span>
                {i === 2 && on && <span className={cn('t-mono w-fit border px-2 py-0.5 sm:col-start-2', c.pass ? 'border-primary text-primary' : 'border-[color:var(--signal)] text-[color:var(--signal-ink)]')}>{c.verdict}</span>}
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
