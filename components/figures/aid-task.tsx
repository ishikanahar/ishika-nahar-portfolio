'use client'

import { useState } from 'react'
import { useCycle } from '@/lib/use-cycle'
import { cn } from '@/lib/utils'

export const AID_STAGES = [
  {
    name: 'Restrained',
    partner: 'Partner moves around and approaches',
    recipient: ['Self-grooming', 'Freezing', 'Orienting', 'Social sniffing'],
    measure: 'Measure onset-aligned and within-bout LFP for sustained states',
    why: 'While trapped, the recipient cycles between behaviors directed at itself and toward its partner. I compare only states that happen inside the enclosure, so the contrast is about the behavior itself.',
  },
  {
    name: 'Release',
    partner: 'Partner presses the lever and the door opens',
    recipient: ['Lever press', 'Door opening', 'Exit'],
    measure: 'Center short windows on each discrete event and average across sessions',
    why: 'The moment the partner acts and the enclosure opens. I look at what the recipient’s neural activity does just before and after, especially in affective and motivational regions.',
  },
  {
    name: 'After release',
    partner: 'Both rats move freely',
    recipient: ['Giving allogrooming', 'Receiving allogrooming'],
    measure: 'Treat these as a separate stage and compare states within it',
    why: 'Both rats are free and can touch. The setting has changed completely, so mixing these bouts with restraint behaviors could confuse the stage with the state.',
  },
]

function Rat({ x, y, r = 0, tone = 'var(--primary)', label }: { x: number; y: number; r?: number; tone?: string; label?: string }) {
  return (
    <g style={{ transform: `translate(${x}px, ${y}px) rotate(${r}deg)`, transition: 'transform 1.4s cubic-bezier(.4,0,.2,1)' }}>
      <path d="M-22 0 C-34 -2 -40 8 -52 4" fill="none" stroke={tone} strokeWidth="1.4" />
      <path d="M-22 0 C-22 -11 6 -12 20 -4 Q28 0 20 4 C6 12 -22 11 -22 0Z" fill="var(--background)" stroke={tone} strokeWidth="1.5" />
      <circle cx="10" cy="-7" r="3.2" fill="var(--background)" stroke={tone} strokeWidth="1.3" />
      <circle cx="10" cy="7" r="3.2" fill="var(--background)" stroke={tone} strokeWidth="1.3" />
      <circle cx="26" cy="0" r="1.8" fill={tone} />
      {label && <circle cx="0" cy="0" r="3" fill={tone} />}
    </g>
  )
}

const POSE = [
  { me: [92, 112, 0], them: [300, 168, 200], door: 0, lever: false },
  { me: [118, 112, 0], them: [212, 64, 180], door: -78, lever: true },
  { me: [262, 140, 18], them: [318, 150, 196], door: -78, lever: false },
]

/** Overhead schematic of the helping task. */
export function AidTask({ stage }: { stage: number }) {
  const p = POSE[stage]
  return (
    <svg viewBox="0 0 380 224" className="mx-auto h-auto max-h-[26rem] w-full" role="img" aria-label={`Overhead diagram of the helping task: ${AID_STAGES[stage].name}. ${AID_STAGES[stage].partner}.`}>
      <rect x="1" y="1" width="378" height="222" fill="none" stroke="currentColor" strokeOpacity=".25" />
      {/* restrainer */}
      <path d="M168 86 H44 V138 H168" fill="none" stroke="currentColor" strokeWidth="1.6" />
      {[60, 76, 92, 108, 124, 140, 156].map((x) => (
        <path key={x} d={`M${x} 86v5M${x} 133v5`} stroke="currentColor" strokeOpacity=".45" />
      ))}
      <text x="44" y="156" className="font-mono" fontSize="10" fill="currentColor" opacity=".7">restrainer</text>
      <line x1="168" y1="86" x2="168" y2="138" stroke="var(--signal)" strokeWidth="2.5" style={{ transform: `rotate(${p.door}deg)`, transformOrigin: '168px 86px', transition: 'transform 1s' }} />
      {/* lever */}
      <rect x="150" y="54" width="22" height="20" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="178" cy="64" r="5" fill={p.lever ? 'var(--signal)' : 'var(--background)'} stroke="var(--signal)" strokeWidth="1.5" style={{ transition: 'fill .6s' }} />
      <text x="150" y="46" className="font-mono" fontSize="10" fill="currentColor" opacity=".7">lever</text>
      {/* recording lead */}
      <path d={`M${p.me[0]} ${p.me[1]} Q ${p.me[0] * 0.7} 160 24 206`} fill="none" stroke="var(--primary)" strokeOpacity=".4" strokeDasharray="3 4" />
      <text x="32" y="210" className="font-mono" fontSize="10" fill="var(--primary)">LFP from recipient</text>
      <Rat x={p.them[0]} y={p.them[1]} r={p.them[2]} tone="var(--signal)" />
      <Rat x={p.me[0]} y={p.me[1]} r={p.me[2]} label="rec" />
    </svg>
  )
}

export function AidLegend() {
  return (
    <p className="t-mono flex flex-wrap gap-x-5 gap-y-1 text-muted-foreground">
      <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-primary" /> recipient</span>
      <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-[color:var(--signal)]" /> partner</span>
    </p>
  )
}

export function useAidStage() {
  const [held, setHeld] = useState(false)
  const [stage, setStage] = useCycle(3, 3600, 0, held)
  return [stage, (i: number) => { setHeld(true); setStage(i) }] as const
}

export function AidStageList({ stage, onPick }: { stage: number; onPick: (i: number) => void }) {
  return (
    <ol className="grid gap-px">
      {AID_STAGES.map((s, i) => (
        <li key={s.name}>
          <button type="button" aria-pressed={stage === i} onClick={() => onPick(i)} className={cn('grid w-full cursor-pointer grid-cols-[2rem_1fr] border-t py-2 text-left transition-colors', stage === i ? 'border-[color:var(--signal)]' : 'border-border text-muted-foreground')}>
            <span className="t-mono pt-0.5">0{i + 1}</span>
            <span>
              <span className={cn('block font-medium', stage === i && 'text-foreground')}>{s.name}</span>
              <span className="t-small block text-muted-foreground">{s.recipient.join(' · ')}</span>
            </span>
          </button>
        </li>
      ))}
    </ol>
  )
}

export function AidExplorer({ stacked }: { stacked?: boolean }) {
  const [stage, pick] = useAidStage()
  const s = AID_STAGES[stage]
  if (stacked)
    return (
      <div>
        <AidTask stage={stage} />
        <div className="mt-3"><AidLegend /></div>
        <div className="mt-4 flex flex-wrap">
          {AID_STAGES.map((x, i) => <button key={x.name} type="button" className="seg" aria-pressed={i === stage} onClick={() => pick(i)}>{x.name}</button>)}
        </div>
        <div className="mt-2 border-t border-foreground/40 pt-3 md:min-h-[8.5rem]">
          <p className="t-body">{s.why}</p>
          <p className="t-small mt-2 text-primary">{s.measure}</p>
        </div>
      </div>
    )
  return (
    <div className="grid gap-x-10 gap-y-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        <AidTask stage={stage} />
        <div className="mt-3"><AidLegend /></div>
      </div>
      <div className="min-w-0">
        <AidStageList stage={stage} onPick={pick} />
        <dl className="mt-5 border-t border-foreground/50 pt-3 md:min-h-[13rem]">
          <dt className="t-mono text-muted-foreground">Partner</dt>
          <dd className="t-body mb-3">{s.partner}</dd>
          <dt className="t-mono text-muted-foreground">What I want to see</dt>
          <dd className="t-body mb-3">{s.why}</dd>
          <dt className="t-mono text-muted-foreground">How I’d measure it</dt>
          <dd className="t-body text-primary">{s.measure}</dd>
        </dl>
      </div>
    </div>
  )
}
