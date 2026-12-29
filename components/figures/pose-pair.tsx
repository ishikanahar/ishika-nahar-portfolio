'use client'

import { useEffect, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'

const T = 240
type P = [number, number]
type Mouse = { nose: P; earL: P; earR: P; tail: P; dir: number }

const demo = (i: number): Mouse => {
  const u = i / T
  return body(560 + 70 * Math.sin(u * 7), 190 + 60 * Math.cos(u * 9), 0.4 + Math.sin(u * 8) * 0.7)
}
const obs = (i: number): Mouse => {
  const u = i / T
  const x = 190 + 130 * Math.min(1, Math.max(0, (u - 0.25) * 2.4)) + 26 * Math.sin(u * 14)
  const y = 270 - 60 * Math.min(1, u * 1.6) + 18 * Math.cos(u * 11)
  const d = demo(i)
  const toward = Math.atan2(d.nose[1] - y, d.nose[0] - x)
  const look = Math.min(1, Math.max(0, (u - 0.28) * 5)) * (1 - Math.min(1, Math.max(0, (u - 0.72) * 6)))
  return body(x, y, toward * look + (1 - look) * (2.3 + Math.sin(u * 20) * 0.35))
}
const round = (v: number) => Math.round(v * 10) / 10
function body(x: number, y: number, dir: number): Mouse {
  const c = Math.cos(dir)
  const s = Math.sin(dir)
  const at = (f: number, r: number): P => [round(x + c * f - s * r), round(y + s * f + c * r)]
  return { nose: at(48, 0), earL: at(16, -17), earR: at(16, 17), tail: at(-52, 0), dir }
}
const dist = (i: number) => Math.hypot(demo(i).nose[0] - obs(i).nose[0], demo(i).nose[1] - obs(i).nose[1])
const facing = (i: number) => {
  const a = obs(i)
  const b = demo(i)
  let d = Math.atan2(b.nose[1] - a.nose[1], b.nose[0] - a.nose[0]) - a.dir
  d = Math.atan2(Math.sin(d), Math.cos(d))
  return Math.abs((d * 180) / Math.PI)
}

/** Two synthetic animals; scrub to see video become coordinates and features. */
export function PosePair({ compact = false }: { compact?: boolean }) {
  const [i, setI] = useState(118)
  const [auto, setAuto] = useState(false)
  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => setI((v) => (v + 1) % T), 45)
    return () => clearInterval(id)
  }, [auto])
  const curves = useMemo(() => {
    const line = (f: (k: number) => number, max: number) =>
      Array.from({ length: T }, (_, k) => `${(k / (T - 1)) * 1000},${(56 - (f(k) / max) * 52).toFixed(1)}`).join(' ')
    return { d: line(dist, 460), f: line(facing, 180) }
  }, [])
  const a = demo(i)
  const b = obs(i)
  const trail = (f: (k: number) => Mouse) =>
    Array.from({ length: 46 }, (_, k) => f(Math.max(0, i - k)).nose.map((v) => v.toFixed(1)).join(',')).join(' ')

  const draw = (m: Mouse, color: string) => {
    const mid = (p: P, q: P, w: number): P => [round(p[0] + (q[0] - p[0]) * w), round(p[1] + (q[1] - p[1]) * w)]
    const hip = mid(m.tail, m.nose, 0.22)
    return (
      <g stroke={color} fill={color}>
        <ellipse
          cx={mid(m.tail, m.nose, 0.44)[0]}
          cy={mid(m.tail, m.nose, 0.44)[1]}
          rx="47"
          ry="22"
          fillOpacity="0.1"
          stroke="none"
          transform={`rotate(${Math.round((m.dir * 180) / Math.PI)} ${mid(m.tail, m.nose, 0.44).join(' ')})`}
        />
        <path d={`M${m.nose}L${m.earL}L${hip}L${m.earR}ZM${hip}L${m.tail}`} fill="none" strokeWidth="1.4" />
        {[m.nose, m.earL, m.earR, m.tail].map((p, k) => (
          <circle key={k} cx={p[0]} cy={p[1]} r={k === 0 ? 5.5 : 4} stroke="none" />
        ))}
      </g>
    )
  }

  return (
    <div
      onPointerMove={(e) => {
        if (!compact || e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        setI(Math.max(0, Math.min(T - 1, Math.round(((e.clientX - r.left) / r.width) * T))))
      }}
    >
      <div className="relative">
        <svg viewBox="110 70 600 300" className="block w-full bg-[color-mix(in_oklab,var(--background)_93%,var(--foreground))]" role="img" aria-label="Two synthetic mice drawn from four landmarks each, with the distance between their noses">
          <polyline points={trail(demo)} fill="none" stroke="var(--signal)" strokeOpacity="0.35" strokeWidth="1.2" />
          <polyline points={trail(obs)} fill="none" stroke="var(--primary)" strokeOpacity="0.4" strokeWidth="1.2" />
          <line x1={a.nose[0]} y1={a.nose[1]} x2={b.nose[0]} y2={b.nose[1]} stroke="currentColor" strokeDasharray="3 5" strokeOpacity="0.55" />
          {draw(a, 'var(--signal)')}
          {draw(b, 'var(--primary)')}
          <text x={a.tail[0]} y={a.tail[1] - 24} textAnchor="middle" className="fill-current font-mono text-[13px]">demonstrator</text>
          <text x={b.tail[0]} y={b.tail[1] - 24} textAnchor="middle" className="fill-current font-mono text-[13px]">observer</text>
        </svg>
      </div>
      <div className="relative mt-4 grid gap-3">
        {(
          [
            ['Nose distance', curves.d, `${Math.round(dist(i))} px`],
            ['Facing angle', curves.f, `${Math.round(facing(i))}°`],
          ] as const
        ).map(([l, pts, v]) => (
          <div key={l} className="grid grid-cols-[7rem_1fr_3.6rem] items-center gap-3">
            <span className="t-small text-muted-foreground">{l}</span>
            <span className="relative block">
              <svg viewBox="0 0 1000 60" preserveAspectRatio="none" className={cn('block w-full', compact ? 'h-7' : 'h-12')} aria-hidden="true">
                <polyline points={pts} fill="none" stroke="currentColor" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
              </svg>
              <span className="absolute inset-y-0 w-px bg-[color:var(--signal)]" style={{ left: `${(i / (T - 1)) * 100}%` }} />
            </span>
            <span className="t-mono text-right">{v}</span>
          </div>
        ))}
      </div>
      {!compact && (
        <div className="mt-4 flex items-center gap-6">
          <input type="range" className="range" min={0} max={T - 1} value={i} aria-label="Frame" onChange={(e) => { setAuto(false); setI(Number(e.target.value)) }} />
          <button type="button" className="link shrink-0 text-[0.95rem]" onClick={() => setAuto((v) => !v)}>
            {auto ? 'Pause' : 'Play'}
          </button>
        </div>
      )}
    </div>
  )
}
