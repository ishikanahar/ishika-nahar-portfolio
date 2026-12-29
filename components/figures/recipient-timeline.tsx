'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * A simulated session: partner events, a field potential and annotated
 * behavior on one clock. Every number here is invented to show the method.
 */
const FS = 100
const DUR = 40
const N = FS * DUR
const STATES = [
  { name: 'Grooming', from: 0, to: 9, f: 6, a: 0.5, c: '#9bbfae' },
  { name: 'Immobility', from: 9, to: 18, f: 4, a: 0.75, c: '#72867e' },
  { name: 'Social sniffing', from: 18, to: 27, f: 9, a: 0.95, c: '#267960' },
  { name: 'Struggling', from: 27, to: 32, f: 12, a: 0.6, c: '#b86b48' },
  { name: 'After release', from: 32, to: 40, f: 7, a: 0.7, c: '#103c32' },
]
const EVENTS = [
  { t: 16.5, name: 'approach' },
  { t: 20, name: 'contact' },
  { t: 32, name: 'release' },
]

function build() {
  let s = 7
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647) * 2 - 1
  const out = new Float32Array(N)
  let slow = 0
  let mid = 0
  let ph = 0
  for (let i = 0; i < N; i++) {
    const t = i / FS
    const st = STATES.find((q) => t < q.to)!
    ph += (2 * Math.PI * st.f) / FS
    slow = slow * 0.985 + rnd() * 0.09
    mid = mid * 0.7 + rnd() * 0.22
    out[i] = Math.sin(ph) * st.a * (0.75 + 0.25 * Math.sin(t * 1.7)) + slow + mid
  }
  return out
}

const WIN = 2

export function RecipientTimeline({ compact = false }: { compact?: boolean }) {
  const x = useMemo(build, [])
  const [t, setT] = useState(21)
  const [playing, setPlaying] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!playing) return
    let raf = 0
    let last = performance.now()
    const run = (now: number) => {
      const d = (now - last) / 1000
      last = now
      setT((v) => (v + d * 1.6) % DUR)
      raf = requestAnimationFrame(run)
    }
    raf = requestAnimationFrame(run)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  const whole = useMemo(() => {
    let p = ''
    for (let i = 0; i < N; i += 3) p += `${((i / N) * 1000).toFixed(1)},${(50 - x[i] * 19).toFixed(1)} `
    return p
  }, [x])

  const i0 = Math.max(0, Math.min(N - WIN * FS, Math.round((t - WIN / 2) * FS)))
  const zoom = useMemo(() => {
    let p = ''
    const n = WIN * FS
    for (let i = 0; i < n; i++) p += `${((i / (n - 1)) * 400).toFixed(1)},${(60 - x[i0 + i] * 24).toFixed(1)} `
    return p
  }, [x, i0])
  const spec = useMemo(() => {
    const n = WIN * FS
    const pts: string[] = []
    for (let f = 1; f <= 30; f += 0.5) {
      let re = 0
      let im = 0
      for (let i = 0; i < n; i++) {
        const w = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / n)
        const a = (2 * Math.PI * f * i) / FS
        re += x[i0 + i] * w * Math.cos(a)
        im += x[i0 + i] * w * Math.sin(a)
      }
      pts.push(`${((f - 1) / 29) * 300},${(112 - Math.min(1, Math.hypot(re, im) / 48) * 100).toFixed(1)}`)
    }
    return pts.join(' ')
  }, [x, i0])

  const state = STATES.find((s) => t < s.to) ?? STATES[4]
  const pct = (v: number) => `${(v / DUR) * 100}%`

  const move = (clientX: number) => {
    const r = box.current!.getBoundingClientRect()
    setPlaying(false)
    setT(Math.max(0, Math.min(DUR - 0.01, ((clientX - r.left) / r.width) * DUR)))
  }

  return (
    <div>
      <div
        ref={box}
        className="relative cursor-ew-resize touch-pan-y select-none pt-7"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          move(e.clientX)
        }}
        onPointerMove={(e) => {
          if (e.buttons || (compact && e.pointerType === 'mouse')) move(e.clientX)
        }}
      >
        {EVENTS.map((e, i) => (
          <span
            key={e.name}
            className={cn('t-mono absolute inset-y-0 border-l border-[color:var(--signal)] pl-1.5 text-copper-deep', i === 0 && 'max-sm:-translate-x-full max-sm:border-l-0 max-sm:border-r max-sm:pr-1.5')}
            style={{ left: pct(e.t) }}
          >
            {e.name}
          </span>
        ))}
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className={cn('block w-full', compact ? 'h-28' : 'h-32 lg:h-44')} aria-hidden="true">
          <polyline points={whole} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="flex h-2.5">
          {STATES.map((s) => (
            <span key={s.name} style={{ width: pct(s.to - s.from), background: s.c }} className={cn('transition-opacity', s === state ? '' : 'opacity-45')} />
          ))}
        </div>
        <span className="pointer-events-none absolute inset-y-0 w-px bg-foreground" style={{ left: pct(t) }} aria-hidden="true">
          <span className="absolute -left-[4px] bottom-0 size-[9px] rounded-full bg-foreground" />
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="font-display text-xl" aria-live={playing ? 'off' : 'polite'}>
          {state.name}
          <span className="t-mono ml-3 text-muted-foreground">{t.toFixed(1)} s</span>
        </p>
        {!compact && (
          <button type="button" className="link text-[0.95rem]" onClick={() => setPlaying((p) => !p)}>
            {playing ? 'Pause' : 'Play the session'}
          </button>
        )}
      </div>

      {!compact && (
        <>
          <input
            type="range"
            className="range mt-2"
            min={0}
            max={DUR - 0.1}
            step={0.1}
            value={t}
            aria-label="Position in the simulated session"
            aria-valuetext={`${t.toFixed(1)} seconds, ${state.name}`}
            onChange={(e) => {
              setPlaying(false)
              setT(Number(e.target.value))
            }}
          />
          <div className="mt-8 grid gap-10 md:grid-cols-[1.35fr_1fr]">
            <div>
              <p className="t-small text-muted-foreground">Two seconds around the playhead</p>
              <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="mt-2 h-36 w-full border-b border-border" aria-hidden="true">
                <polyline points={zoom} fill="none" stroke={state.c} strokeWidth="1.7" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <div>
              <p className="t-small text-muted-foreground">Amplitude spectrum of those two seconds</p>
              <svg viewBox="0 0 300 120" preserveAspectRatio="none" className="mt-2 h-36 w-full border-b border-l border-border" aria-hidden="true">
                <rect x={(7 / 29) * 300} width={(4 / 29) * 300} y="0" height="120" fill="var(--signal)" opacity="0.12" />
                <polyline points={spec} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="t-mono mt-1.5 flex justify-between text-muted-foreground">
                <span>1</span>
                <span className="-translate-x-[62%] text-copper-deep">8 to 12</span>
                <span>30 Hz</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
