'use client'

import { useMemo, useState } from 'react'

const TRIALS = 200
const TRAIN = 140
const CELLS = 14

function rng(seed: number) {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}
/** Simulated trials: a few cells carry a weak choice signal, the rest are noise. */
function makeData() {
  const r = rng(90)
  const gauss = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.28318 * r())
  const y: number[] = Array.from({ length: TRIALS }, () => (r() < 0.5 ? 0 : 1))
  const x = y.map((c) => Array.from({ length: CELLS }, (_, k) => gauss() + (k < 4 ? (c ? 0.34 : -0.34) : 0)))
  return { x, y }
}
/** Class-mean decoder: fit on the first trials, scored on the held-out rest. */
function score(x: number[][], y: number[]) {
  const m = [new Array(CELLS).fill(0), new Array(CELLS).fill(0)]
  const n = [0, 0]
  for (let i = 0; i < TRAIN; i++) {
    n[y[i]]++
    x[i].forEach((v, k) => (m[y[i]][k] += v))
  }
  const w = m[1].map((v, k) => v / n[1] - m[0][k] / n[0])
  const mid = w.reduce((s, v, k) => s + (v * (m[1][k] / n[1] + m[0][k] / n[0])) / 2, 0)
  let ok = 0
  for (let i = TRAIN; i < TRIALS; i++) ok += Number((x[i].reduce((s, v, k) => s + v * w[k], 0) > mid ? 1 : 0) === y[i])
  return ok / (TRIALS - TRAIN)
}

/** The reader runs a permutation test in the browser, on simulated neurons. */
export function ShuffleTest() {
  const { x, y } = useMemo(makeData, [])
  const real = useMemo(() => score(x, y), [x, y])
  const [null_, setNull] = useState<number[]>([])

  const run = (k: number) =>
    setNull((prev) => {
      const out = [...prev]
      for (let j = 0; j < k; j++) {
        const r = rng(1000 + out.length * 7919)
        r()
        const z = [...y]
        for (let i = z.length - 1; i > 0; i--) {
          const q = Math.floor(r() * (i + 1))
          ;[z[i], z[q]] = [z[q], z[i]]
        }
        out.push(score(x, z))
      }
      return out
    })

  const bins = new Array(33).fill(0)
  null_.forEach((v) => bins[Math.min(32, Math.max(0, Math.round((v - 0.2) / 0.02)))]++)
  const top = Math.max(6, ...bins)
  const X = (v: number) => ((v - 0.2) / 0.64) * 100
  const beat = null_.filter((v) => v >= real).length
  const mean = null_.length ? null_.reduce((a, b) => a + b, 0) / null_.length : 0

  return (
    <div>
      <div className="relative h-56 border-b border-border sm:h-72" role="img" aria-label={`Histogram of ${null_.length} shuffled scores. The real score is ${Math.round(real * 100)} percent.`}>
        {bins.map((b, i) => (
          <span
            key={i}
            className="absolute bottom-0 bg-primary transition-[height] duration-300"
            style={{ left: `${X(0.2 + i * 0.02) - 1.35}%`, width: '2.7%', height: `${(b / top) * 82}%` }}
          />
        ))}
        <span className="absolute inset-y-0 border-l border-[color:var(--signal)]" style={{ left: `${X(real)}%` }}>
          <span className="t-small absolute -left-2 top-0 w-28 -translate-x-full text-right text-[color:var(--signal-ink)] sm:left-2 sm:translate-x-0 sm:text-left">
            Real labels {Math.round(real * 100)}%
          </span>
        </span>
        {!null_.length && (
          <p className="t-body absolute left-0 top-1/3 max-w-[15rem] text-muted-foreground sm:left-[8%]">
            Nothing to compare against yet. Shuffle the labels.
          </p>
        )}
      </div>
      <div className="t-mono relative mt-2 h-5 text-muted-foreground">
        {[0.3, 0.5, 0.7].map((v) => (
          <span key={v} className="absolute -translate-x-1/2" style={{ left: `${X(v)}%` }}>
            {v * 100}%
          </span>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" className="btn btn-solid" onClick={() => run(1)}>Shuffle once</button>
        <button type="button" className="btn btn-line" onClick={() => run(50)}>Shuffle 50 times</button>
        {null_.length > 0 && (
          <button type="button" className="link ml-2 text-[0.95rem]" onClick={() => setNull([])}>Start over</button>
        )}
      </div>
      <p className="t-body mt-5 min-h-[3.4rem] max-w-[36rem]" aria-live="polite">
        {null_.length
          ? `${null_.length} ${null_.length === 1 ? 'shuffle' : 'shuffles'}, averaging ${(mean * 100).toFixed(1)}%. ${beat === 0 ? 'None' : beat} reached the real score.`
          : ''}
      </p>
    </div>
  )
}
