'use client'

import { useMemo, useState } from 'react'

const TEXT = 'I have had a dry cough and a mild fever for three days, and my chest feels tight when I climb the stairs.'

/** Shows what the character noise in the experiment does to a sentence. */
export function TypoToy() {
  const [rate, setRate] = useState(8)
  const out = useMemo(() => {
    let s = 77
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
    const abc = 'etaoinshrdlu'
    return TEXT.split('').map((ch) => {
      const hit = rnd() * 100 < rate
      const sub = abc[Math.floor(rnd() * abc.length)]
      return hit && /[a-z]/i.test(ch) && sub !== ch ? { c: sub, hit: true } : { c: ch, hit: false }
    })
  }, [rate])
  return (
    <div>
      <p className="t-2 min-h-[8.5em] sm:min-h-[4.6em]">
        {out.map((o, i) => (o.hit ? <mark key={i} className="bg-transparent text-copper">{o.c}</mark> : <span key={i}>{o.c}</span>))}
      </p>
      <label className="mt-6 grid gap-2 sm:grid-cols-[14rem_1fr] sm:items-center">
        <span>
          Characters replaced <span className="t-mono ml-1">{rate}%</span>
        </span>
        <input type="range" className="range" min={0} max={35} value={rate} onChange={(e) => setRate(Number(e.target.value))} />
      </label>
    </div>
  )
}
