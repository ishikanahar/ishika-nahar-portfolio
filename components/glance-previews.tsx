'use client'

import { AidTask } from '@/components/figures/aid-task'
import { CabinetDrawing } from '@/components/figures/cabinet'
import { RUN_CASES } from '@/content/run-cases'
import { useCycle } from '@/lib/use-cycle'
import { cn } from '@/lib/utils'

/** Small moving views of each project's actual task. Decorative: the card carries the text. */
export function Preview({ slug }: { slug: string }) {
  switch (slug) {
    case 'sternson-behavioral-ml': return <Mice />
    case 'luveo-compliance-copilot': return <Luveo />
    case 'rangel-prosocial-aid': return <Rats />
    case 'neural-decoder-steinmetz': return <Spikes />
    case 'momentum': return <Nudge />
    case 'owkin-foundation-model-evaluation': return <Tile />
    case 'designed-to-expire': return <Lens />
    case 'skillsoft-product-analytics': return <Chat />
    case 'style-adaptive-extraction': return <Note />
    default:
      // eslint-disable-next-line @next/next/no-img-element
      return <img src="/about/aaf-adwave-team.png" alt="" loading="lazy" className="size-full object-cover" />
  }
}

const W = 300
const H = 150
function Frame({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div data-tone={dark ? 'dark' : undefined} className={cn('relative size-full overflow-hidden text-foreground', dark ? 'bg-background' : 'bg-secondary')}>
      {children}
    </div>
  )
}
const Tag = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={cn('absolute font-mono text-[10px] leading-tight', className)}>{children}</span>
)

function path(k: number, n = 40) {
  return Array.from({ length: n }, (_, i) => {
    const u = (i / (n - 1)) * 2.2 + k
    return [0.5 + 0.28 * Math.sin(u * 3.1 + k) + 0.1 * Math.sin(u * 5.3), 0.5 + 0.28 * Math.cos(u * 2.7 + k * 1.4) + 0.08 * Math.sin(u * 6)]
  })
}
const d = (pts: number[][]) => 'M' + pts.map(([x, y]) => `${(x * W).toFixed(1)} ${(y * H).toFixed(1)}`).join(' L')
const OBS = d(path(0.4))
const DEM = d(path(2.3))

function Mouse({ p, c }: { p: string; c: string }) {
  return (
    <>
      <path d={p} fill="none" stroke={c} strokeOpacity=".35" />
      <g fill="none" stroke={c} strokeWidth="1.4" className="preview-mouse" style={{ offsetPath: `path('${p}')`, offsetRotate: 'auto' }}>
        <path d="M12 0 L2 -6 L-16 0 L2 6 Z" fill="var(--secondary)" />
        {[[12, 0], [2, -6], [2, 6], [-16, 0]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2.2" fill={c} />)}
      </g>
    </>
  )
}

function Mice() {
  return (
    <Frame>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="size-full">
        <Mouse p={DEM} c="var(--signal)" />
        <Mouse p={OBS} c="var(--primary)" />
      </svg>
      <Tag className="bottom-2 left-2.5 text-foreground/70">SLEAP keypoints → social observation</Tag>
    </Frame>
  )
}

function Luveo() {
  const [i] = useCycle(RUN_CASES.length, 2600)
  const c = RUN_CASES[i]
  return (
    <div className="flex size-full items-center gap-3 bg-ivory px-4 text-foreground">
      <div className="w-[30%] [--background:#fbfaf6]"><CabinetDrawing open={c.drawer} flag={!c.pass} /></div>
      <div className="min-w-0 flex-1">
        <p className={cn('font-mono text-[10px]', c.pass ? 'text-primary' : 'text-[color:var(--signal-ink)]')}>{c.pass ? '✓ Clean record' : '! Exception'}</p>
        <p className="mt-1 font-display text-[15px] leading-tight">{c.label}</p>
        <div className="mt-2 flex gap-1">{[0, 1, 2, 3, 4].map((k) => <span key={k} className={cn('h-1 flex-1', !c.pass && k === 2 ? 'bg-[color:var(--signal)]' : 'bg-primary/60')} />)}</div>
      </div>
    </div>
  )
}

function Rats() {
  const [i] = useCycle(3, 2200)
  return (
    <div className="flex size-full items-center justify-center bg-ivory px-3 py-2 text-foreground [--background:#fbfaf6]">
      <div className="flex size-full justify-center [&_svg]:h-full [&_svg]:w-full [&_svg>rect]:hidden [&_text]:hidden"><AidTask stage={i} /></div>
    </div>
  )
}

const TICKS = Array.from({ length: 16 }, (_, r) =>
  Array.from({ length: 40 }, (_, c) => {
    const h = ((Math.sin(r * 91.1 + c * 17.3) * 9371.7) % 1 + 1) % 1
    const rate = c > 20 && r < 8 ? 0.6 : 0.16
    return h < rate ? c : -1
  }).filter((c) => c >= 0),
)

function Spikes() {
  const [i] = useCycle(2, 2400)
  return (
    <Frame dark>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="size-full">
        {TICKS.map((row, r) => row.map((c) => <rect key={`${r}-${c}`} x={c * 7.5 + 4} y={10 + r * 7} width="2" height="5" fill={r < 8 ? 'var(--signal)' : 'var(--primary)'} opacity=".8" />))}
        <rect x="0" y="8" width="60" height="114" fill="var(--background)" opacity=".55" className="preview-sweep" />
      </svg>
      <Tag className="bottom-2 left-2.5 text-foreground">{i ? 'Shuffled → 47.2%' : 'Decoded choice → 71.3%'}</Tag>
    </Frame>
  )
}

const NUDGES = [
  ['🚌 On the bus · 25 min', 'Email your professor before campus. It’s been waiting two days.'],
  ['🔋 Battery 18%', 'Charge up now. You have the CS 301 block at 4 PM.'],
  ['📚 Geisel Library', 'Focus is good. Start the COGS draft due tonight.'],
]
function Nudge() {
  const [i] = useCycle(NUDGES.length, 2600)
  const [where, what] = NUDGES[i]
  return (
    <Frame dark>
      <div className="absolute inset-x-0 bottom-[-30%] top-3 mx-auto w-[58%] rounded-t-2xl border border-foreground/30 bg-card px-2.5 pt-3">
        <p className="truncate text-[9px] text-muted-foreground">{where}</p>
        <p key={i} className="rise mt-1.5 bg-[color:var(--signal)]/20 p-1.5 text-[10px] leading-snug" style={{ animationDuration: '.5s' }}>{what}</p>
      </div>
    </Frame>
  )
}

function Tile() {
  const [i] = useCycle(3, 2000)
  return (
    <Frame dark>
      <div className="flex size-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/projects/owkin/tumor_epithelium.png" alt="" loading="lazy" className={cn('h-full w-[45%] object-cover transition-opacity duration-700', i === 1 && 'opacity-60')} />
        <div className="flex flex-1 flex-col justify-center gap-2 px-3 text-[10px]">
          <p className="font-display text-[15px] leading-tight text-foreground">{['Predicts tumor', 'Feature removed', 'Random control'][i]}</p>
          <span className="h-1.5 bg-foreground/15"><span className="block h-full bg-[color:var(--signal)] transition-all duration-700" style={{ width: i === 1 ? '92%' : '3%' }} /></span>
          <span className="text-muted-foreground">margin drop</span>
        </div>
      </div>
    </Frame>
  )
}

function Lens() {
  const [i] = useCycle(2, 2200)
  const good = i === 0
  return (
    <Frame>
      <svg viewBox={`0 0 ${W} ${H}`} className="size-full">
        <g fill="none" stroke="currentColor" strokeWidth="4">
          <rect x="38" y="40" width="96" height="66" rx="22" />
          <rect x="166" y="40" width="96" height="66" rx="22" fill={good ? 'var(--primary)' : 'var(--signal)'} fillOpacity=".2" style={{ transition: 'fill .5s' }} />
          <path d="M134 62q16-12 32 0M38 58 18 52M262 58l20-6" />
        </g>
        <text x="214" y="84" textAnchor="middle" fontSize="30" fontWeight="600" fill={good ? 'var(--primary)' : 'var(--signal-ink)'}>{good ? '+1' : '−1'}</text>
      </svg>
      <Tag className="bottom-2 left-2.5 text-muted-foreground">{good ? 'Longest-lasting in budget' : 'A better option fits your budget'}</Tag>
    </Frame>
  )
}

function Chat() {
  const [i] = useCycle(2, 2600)
  return (
    <Frame>
      <div className="flex size-full flex-col justify-center gap-1.5 px-3 text-[10px] leading-snug">
        <p className="ml-auto max-w-[85%] bg-foreground px-2 py-1 text-background">How does ChatGPT predict the next token?</p>
        <p className={cn('max-w-[80%] border-l-2 bg-ivory px-2 py-1', i ? 'border-primary' : 'border-[color:var(--signal)]')}>{i ? '→ Intro to Machine Learning' : '→ Chat etiquette course'}</p>
      </div>
    </Frame>
  )
}

const NOTES = [
  ['Terse', 'Pt c/o CP x2d. No SOB.'],
  ['Narrative', 'She tells me the chest pain began two days ago…'],
  ['Hedged', 'Possibly cardiac, unclear duration.'],
]
function Note() {
  const [i] = useCycle(3, 2000)
  return (
    <Frame>
      <div className="flex size-full flex-col justify-center px-4">
        <p className="font-mono text-[10px] text-[color:var(--signal-ink)]">{NOTES[i][0]} style</p>
        <p className="mt-1 font-display text-[15px] leading-tight">{NOTES[i][1]}</p>
        <p className="mt-2 font-mono text-[10px] text-primary">→ adapted prompt</p>
      </div>
    </Frame>
  )
}
