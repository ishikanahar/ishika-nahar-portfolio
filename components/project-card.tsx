'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Project } from '@/content/projects'
import { cn } from '@/lib/utils'

const PREVIEWS: Record<string, { src: string; alt: string }> = {
  'sternson-behavioral-ml': {
    src: '/projects/sternson/pyqt-orientation-editor.png',
    alt: 'Sternson PyQt orientation editor',
  },
  'owkin-foundation-model-evaluation': {
    src: '/projects/owkin/FIG4_spatial_decomposition.png',
    alt: 'Owkin spatial decomposition',
  },
  'neural-decoder-steinmetz': {
    src: '/projects/neural-decoder/decoder_results.png',
    alt: 'Neural decoder results',
  },
  'health-text-robustness': {
    src: '/projects/health-text/performance_comparison.png',
    alt: 'Health text robustness comparison',
  },
  'adwave-aaf': {
    src: '/about/aaf-adwave-team.png',
    alt: 'Adwave AAF team',
  },
  'skillsoft-product-analytics': {
    src: '/projects/skillsoft/slide-01.png',
    alt: 'Skillsoft presentation slide',
  },
  'complaint-review-dashboard': {
    src: '/projects/complaint-review/figures/03_line_supplier_heatmap.png',
    alt: 'Line–supplier complaint concentration heatmap',
  },
}

const BLURBS: Record<string, string> = {
  'health-text-robustness':
    'TF-IDF vs LSTM vs DistilBERT under synonym, typo, and word-drop noise.',
  'neural-decoder-steinmetz':
    'Decode left vs right choice from Neuropixels population activity.',
  'adwave-aaf': 'AAF District 15 campaign — strategy, creative, and delivery.',
  'skillsoft-product-analytics':
    'CAISY beta conversation analytics → prompt & targeting recommendations.',
  momentum:
    'Tasks + location + device state → proactive nudges, not only chat.',
  'style-adaptive-extraction':
    'Classify physician writing style, then extract with an adapted prompt.',
  'luveo-compliance-copilot':
    'Event → rules → explanation for healthcare compliance.',
  'sternson-behavioral-ml':
    'Pose → features → behavior labels for two interacting mice.',
  'owkin-foundation-model-evaluation':
    'certify(prediction) evidence cards for pathology FM claims.',
  'complaint-review-dashboard':
    'Product analytics on 10k events — mapping audit + concentration signals.',
}

/** Deep-link to the interactive section when a case study has one. */
const CASE_STUDY_HASH: Record<string, string> = {
  'sternson-behavioral-ml': '#demo',
  'luveo-compliance-copilot': '#walkthrough',
  'owkin-foundation-model-evaluation': '#certify',
  momentum: '#demo',
  'complaint-review-dashboard': '#dashboard',
}

const METRICS: Record<string, string> = {
  'sternson-behavioral-ml': '0.85 ROC-AUC · 8.2k frames',
  'owkin-foundation-model-evaluation': '1st place · Owkin hackathon',
  'health-text-robustness': 'Macro F1 0.86',
  'neural-decoder-steinmetz': 'ROC-AUC 0.884',
  momentum: 'RAG + /nudge MVP',
  'style-adaptive-extraction': '3 writing styles',
  'luveo-compliance-copilot': 'Langfuse tracing',
  'skillsoft-product-analytics': 'CAISY beta insights',
  'complaint-review-dashboard': '2.64× firmware · 6.49× line–supplier',
}

export function ProjectCard({
  project,
  className,
  index = 0,
  compact = false,
}: {
  project: Project
  className?: string
  index?: number
  compact?: boolean
}) {
  const accent = `var(--chart-${project.accent})`
  const preview = PREVIEWS[project.slug]
  const blurb = BLURBS[project.slug] ?? project.summary
  const metric = METRICS[project.slug]
  const github = project.links?.find((l) => l.href.includes('github.com'))

  return (
    <article
      className={cn(
        'work-card-enter group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10',
        className,
      )}
      style={{ '--work-delay': `${Math.min(index, 8) * 45}ms` } as CSSProperties}
    >
      <Link
        href={`/work/${project.slug}${CASE_STUDY_HASH[project.slug] ?? ''}`}
        className="flex flex-1 flex-col"
      >
        <div
          className={cn(
            'relative overflow-hidden bg-secondary/40',
            compact ? 'aspect-[2/1]' : 'aspect-[16/10]',
          )}
        >
          <LivePreview
            slug={project.slug}
            title={project.title}
            accent={accent}
            preview={preview}
          />
          <div className="absolute inset-x-0 top-0 z-10 flex flex-wrap gap-1 p-2">
            <span className="rounded bg-background/90 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-foreground backdrop-blur">
              {project.context}
            </span>
            {project.statusBadge && (
              <span className="rounded bg-primary/90 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-primary-foreground">
                {project.statusBadge}
              </span>
            )}
          </div>
        </div>

        <div className={cn('flex flex-1 flex-col', compact ? 'px-3 pb-3 pt-2.5' : 'px-5 pb-5 pt-4')}>
          <h3
            className={cn(
              'font-display font-semibold leading-snug tracking-tight text-balance',
              compact ? 'line-clamp-2 text-[15px]' : 'text-lg sm:text-xl',
            )}
          >
            {project.title}
          </h3>
          <p
            className={cn(
              'mt-1 text-muted-foreground',
              compact ? 'line-clamp-1 text-xs' : 'line-clamp-3 text-sm',
            )}
          >
            {blurb}
          </p>

          {!compact && (
            <div className="mt-2.5 flex flex-wrap gap-1">
              {project.coreTech.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded bg-secondary/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {metric && (
            <p
              className={cn(
                'font-medium text-primary',
                compact ? 'mt-1.5 text-[10px]' : 'mt-2 text-[11px]',
              )}
            >
              {metric}
            </p>
          )}

          <span
            className={cn(
              'work-cta-shimmer mt-auto inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-primary font-medium text-primary-foreground',
              compact ? 'mt-2.5 px-2.5 py-1.5 text-[11px]' : 'mt-5 px-3.5 py-2.5 text-sm',
            )}
          >
            View Case Study
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>

      {github && !compact && (
        <div className="border-t border-border/60 px-5 py-2.5">
          <a
            href={github.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
            onClick={(e) => e.stopPropagation()}
          >
            GitHub
            <ArrowUpRight className="size-3" />
          </a>
        </div>
      )}
    </article>
  )
}

function LivePreview({
  slug,
  title,
  accent,
  preview,
}: {
  slug: string
  title: string
  accent: string
  preview?: { src: string; alt: string }
}) {
  if (slug === 'luveo-compliance-copilot') return <LuveoLive />
  if (slug === 'momentum') return <MomentumLive />
  if (slug === 'style-adaptive-extraction') return <StyleLive />
  if (slug === 'sternson-behavioral-ml') return <SternsonLive />
  if (slug === 'owkin-foundation-model-evaluation') return <OwkinLive />
  if (slug === 'health-text-robustness') return <RobustnessLive />
  if (slug === 'neural-decoder-steinmetz') return <NeuralLive />
  if (slug === 'complaint-review-dashboard') return <AnalyticsLive />

  if (preview) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={preview.src}
        alt={preview.alt}
        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
      />
    )
  }

  return (
    <div
      className="flex h-full w-full items-center justify-center"
      style={{
        background: `linear-gradient(145deg, color-mix(in oklch, ${accent} 28%, transparent), transparent)`,
      }}
    >
      <span className="font-display text-2xl font-semibold text-primary/40">
        {title.slice(0, 2)}
      </span>
    </div>
  )
}

function LuveoLive() {
  const statuses = [
    { label: 'BLOCKED', color: 'border-rose-500/40 text-rose-400 bg-rose-500/10', step: 2 },
    { label: 'REVIEW', color: 'border-amber-500/40 text-amber-300 bg-amber-500/10', step: 4 },
    { label: 'PASS', color: 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10', step: 6 },
  ] as const
  const pipeline = ['Event', 'Normalize', 'Rules', 'CaseView', 'Explain', 'Trace']
  const [i, setI] = useState(0)
  const [pipe, setPipe] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setI((v) => (v + 1) % statuses.length)
      setPipe(0)
    }, 2200)
    return () => window.clearInterval(id)
  }, [statuses.length])

  useEffect(() => {
    const id = window.setInterval(() => {
      setPipe((p) => (p >= statuses[i].step ? p : p + 1))
    }, 280)
    return () => window.clearInterval(id)
  }, [i, statuses])

  const active = statuses[i]

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#07111d] p-3 text-[#eef6ff]">
      <div className="flex flex-wrap gap-1">
        {pipeline.map((label, idx) => (
          <span
            key={label}
            className={cn(
              'rounded border px-1.5 py-0.5 text-[8px] font-medium transition-all duration-300',
              idx < pipe
                ? 'border-[#48d7ce]/50 bg-[#15314a] text-[#48d7ce]'
                : 'border-[#263b52] text-[#9eb1c5]/70',
            )}
          >
            {idx < pipe ? '✓ ' : ''}
            {label}
          </span>
        ))}
      </div>
      <div className="space-y-1">
        {statuses.map((s, idx) => (
          <div
            key={s.label}
            className={cn(
              'rounded-md border px-2 py-1 text-[10px] font-medium transition-all duration-500',
              idx === i
                ? `${s.color} scale-[1.02]`
                : 'border-[#263b52] bg-[#0e1b2b] text-[#9eb1c5] opacity-45',
            )}
          >
            {s.label} · event → rules → explain
          </div>
        ))}
      </div>
      <p className="text-[10px] text-[#48d7ce]">
        Now: <span className="font-semibold">{active.label}</span>
      </p>
    </div>
  )
}

const MOMENTUM_SCENES = [
  {
    push: 'Smart Nudge · CS 301 due tonight',
    pushTone: 'bg-[#fde8d8] text-[#b84420]',
    now: "You're eating. Use this time wisely.",
    nowTone: 'bg-[#c8f0e0] text-[#1a7a52]',
    place: '📍 Chipotle',
  },
  {
    push: 'Battery 18% · charge before 7 PM',
    pushTone: 'bg-[#fde8d8] text-[#b84420]',
    now: 'Party in 4h. Protect your battery.',
    nowTone: 'bg-[#fff3d0] text-[#8a5a00]',
    place: '🚌 Bus to campus',
  },
  {
    push: "Jake's party · day reshuffled",
    pushTone: 'bg-[#e8e0f8] text-[#5a3fa8]',
    now: 'CS 301 moved to 4–6 PM.',
    nowTone: 'bg-[#c8f0e0] text-[#1a7a52]',
    place: '📚 Geisel Library',
  },
]

function MomentumLive() {
  const [i, setI] = useState(0)
  const [bpm, setBpm] = useState(72)

  useEffect(() => {
    const sceneId = window.setInterval(
      () => setI((v) => (v + 1) % MOMENTUM_SCENES.length),
      1800,
    )
    const bpmId = window.setInterval(
      () => setBpm(68 + Math.floor(Math.random() * 10)),
      1400,
    )
    return () => {
      window.clearInterval(sceneId)
      window.clearInterval(bpmId)
    }
  }, [])

  const scene = MOMENTUM_SCENES[i]

  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#d8d3cc] to-[#f0ede8] p-3 dark:from-[#1c1a22] dark:to-[#141218]">
      <div className="animate-nudge-float w-[48%] max-w-[118px] overflow-hidden rounded-[1rem] border-[3px] border-[#1a1a1a] bg-[#faf8f5] shadow-md dark:bg-[#1c1a22]">
        <div className="mx-auto mt-1 h-1 w-7 rounded-full bg-[#1a1a1a]/80" />
        <div className="space-y-1 p-2">
          <div className="flex items-center justify-between text-[6px] font-semibold text-[#6b6058]">
            <span className="transition-all duration-500">{scene.place}</span>
            <span className="tabular-nums text-[#e85080]">❤️ {bpm}</span>
          </div>
          <div
            key={`push-${i}`}
            className={cn(
              'rounded-md p-1.5 text-[6.5px] leading-tight transition-all duration-500',
              scene.pushTone,
            )}
          >
            {scene.push}
          </div>
          <div
            key={`now-${i}`}
            className={cn(
              'rounded-md p-1.5 text-[6.5px] leading-tight transition-all duration-500',
              scene.nowTone,
            )}
          >
            {scene.now}
          </div>
        </div>
      </div>
    </div>
  )
}

function StyleLive() {
  const styles = ['Terse', 'Narrative', 'Hedged']
  const [i, setI] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setI((v) => (v + 1) % styles.length), 1400)
    return () => window.clearInterval(id)
  }, [styles.length])

  return (
    <div className="flex h-full w-full flex-col justify-end bg-[#0f1720] p-3 text-[#e8eef7]">
      <p className="text-[9px] font-semibold uppercase tracking-wider text-[#5eead4]">
        Clinical NLP
      </p>
      <p className="mt-0.5 font-display text-xs font-semibold">Style → adapted extract</p>
      <div className="mt-2 grid grid-cols-3 gap-1 text-center text-[9px]">
        {styles.map((s, idx) => (
          <span
            key={s}
            className={cn(
              'rounded border px-1 py-1.5 transition-all duration-500',
              idx === i
                ? 'border-[#5eead4]/50 bg-[#5eead4]/15 text-[#5eead4]'
                : 'border-white/10 bg-white/5 text-white/40',
            )}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}

function SternsonLive() {
  const labels = ['DEM', 'OBS', 'approach', 'contact']
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setActive((v) => (v + 1) % labels.length), 1200)
    return () => window.clearInterval(id)
  }, [labels.length])

  return (
    <div className="relative h-full w-full bg-black">
      <video
        className="h-full w-full object-cover opacity-90"
        src="/projects/sternson/sternson-demo.mp4"
        poster="/projects/sternson/pyqt-orientation-editor.png"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-x-2 bottom-2 rounded-md border border-white/15 bg-black/70 p-2 backdrop-blur">
        <div className="mb-1 flex gap-1">
          {labels.map((label, idx) => (
            <span
              key={label}
              className={cn(
                'rounded px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wide transition-all duration-300',
                idx === active
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-white/10 text-white/55',
              )}
            >
              {label}
            </span>
          ))}
        </div>
        <div className="relative h-1.5 overflow-hidden rounded-full bg-white/15">
          <span className="absolute top-0 h-full w-[18%] rounded-full bg-orange-400 animate-timeline-scan" />
          <span className="absolute left-[42%] top-0 h-full w-[14%] rounded-full bg-violet-400/90" />
        </div>
        <p className="mt-1 text-[9px] font-medium text-white/70">
          Live arena · labeling {labels[active]}
        </p>
      </div>
    </div>
  )
}

const OWKIN_CLAIMS = [
  {
    label: 'Tumor',
    img: '/projects/owkin/tumor_epithelium.png',
    scores: [
      ['Nec', 0.46],
      ['Suf', 0.51],
      ['Spec', 0.8],
    ] as const,
    verdict: 'SUPPORTED',
  },
  {
    label: 'Stroma',
    img: '/projects/owkin/stroma.png',
    scores: [
      ['Nec', 0.62],
      ['Suf', 0.44],
      ['Spec', 0.71],
    ] as const,
    verdict: 'MIXED',
  },
  {
    label: 'Immune',
    img: '/projects/owkin/immune_infiltrate.png',
    scores: [
      ['Nec', 0.38],
      ['Suf', 0.67],
      ['Spec', 0.74],
    ] as const,
    verdict: 'SUPPORTED',
  },
]

function OwkinLive() {
  const [i, setI] = useState(0)
  const claim = OWKIN_CLAIMS[i]

  useEffect(() => {
    const id = window.setInterval(() => setI((v) => (v + 1) % OWKIN_CLAIMS.length), 2000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="relative h-full w-full bg-[#0a0f18]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={claim.img}
        src={claim.img}
        alt=""
        className="h-full w-full object-cover opacity-80 transition-opacity duration-500"
      />
      <div className="absolute inset-x-2 top-7 flex gap-1">
        {OWKIN_CLAIMS.map((c, idx) => (
          <span
            key={c.label}
            className={cn(
              'rounded px-1.5 py-0.5 text-[8px] font-semibold transition-all duration-300',
              idx === i
                ? 'bg-[#5eead4] text-[#0a0f18]'
                : 'bg-black/50 text-white/60 backdrop-blur',
            )}
          >
            {c.label}
          </span>
        ))}
      </div>
      <div className="absolute inset-x-2 bottom-2 space-y-1">
        <div className="flex items-center justify-between rounded border border-white/15 bg-[#0a0f18]/85 px-2 py-1 backdrop-blur">
          <span className="text-[9px] font-semibold text-[#5eead4]">certify({claim.label})</span>
          <span className="text-[8px] font-bold text-emerald-300">{claim.verdict}</span>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {claim.scores.map(([label, val], idx) => (
            <div
              key={`${claim.label}-${label}`}
              className="rounded border border-white/15 bg-[#0a0f18]/85 px-1.5 py-1 text-center backdrop-blur"
            >
              <p className="text-[8px] uppercase text-white/50">{label}</p>
              <p className="font-display text-[11px] font-semibold text-[#5eead4]">
                {val.toFixed(2)}
              </p>
              <div className="mx-auto mt-0.5 h-0.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#5eead4] transition-all duration-700"
                  style={{
                    width: `${val * 100}%`,
                    transitionDelay: `${idx * 80}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const ROBUST_SCENES = [
  {
    name: 'Clean',
    bars: [
      { model: 'TF-IDF', h: 72, color: 'bg-orange-400' },
      { model: 'LSTM', h: 78, color: 'bg-sky-400' },
      { model: 'DistilBERT', h: 92, color: 'bg-emerald-400' },
    ],
  },
  {
    name: 'Typo',
    bars: [
      { model: 'TF-IDF', h: 68, color: 'bg-orange-400' },
      { model: 'LSTM', h: 55, color: 'bg-sky-400' },
      { model: 'DistilBERT', h: 74, color: 'bg-emerald-400' },
    ],
  },
  {
    name: 'Synonym',
    bars: [
      { model: 'TF-IDF', h: 48, color: 'bg-orange-400' },
      { model: 'LSTM', h: 61, color: 'bg-sky-400' },
      { model: 'DistilBERT', h: 81, color: 'bg-emerald-400' },
    ],
  },
  {
    name: 'Drop',
    bars: [
      { model: 'TF-IDF', h: 40, color: 'bg-orange-400' },
      { model: 'LSTM', h: 52, color: 'bg-sky-400' },
      { model: 'DistilBERT', h: 70, color: 'bg-emerald-400' },
    ],
  },
]

function RobustnessLive() {
  const [i, setI] = useState(0)
  const scene = ROBUST_SCENES[i]

  useEffect(() => {
    const id = window.setInterval(() => setI((v) => (v + 1) % ROBUST_SCENES.length), 1600)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0f1720] p-3 text-[#e8eef7]">
      <div className="flex items-center justify-between">
        <p className="text-[9px] font-semibold uppercase tracking-wider text-[#5eead4]">
          Stress test
        </p>
        <div className="flex gap-1">
          {ROBUST_SCENES.map((s, idx) => (
            <span
              key={s.name}
              className={cn(
                'rounded px-1.5 py-0.5 text-[8px] font-semibold transition-all duration-300',
                idx === i ? 'bg-[#5eead4] text-[#0f1720]' : 'bg-white/10 text-white/50',
              )}
            >
              {s.name}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-2 flex h-[58%] items-end justify-around gap-2 px-1">
        {scene.bars.map((b) => (
          <div key={b.model} className="flex h-full w-1/4 flex-col items-center justify-end gap-1">
            <div
              className={cn('w-full rounded-t-sm transition-all duration-700', b.color)}
              style={{ height: `${b.h}%` }}
            />
            <span className="text-[8px] font-medium text-white/60">{b.model}</span>
          </div>
        ))}
      </div>
      <p className="text-[9px] text-white/55">
        Macro F1 shifts under <span className="font-semibold text-[#5eead4]">{scene.name}</span>
      </p>
    </div>
  )
}

function NeuralLive() {
  const [choice, setChoice] = useState<'L' | 'R'>('L')
  const [auc, setAuc] = useState(0.72)

  useEffect(() => {
    const id = window.setInterval(() => {
      setChoice((c) => (c === 'L' ? 'R' : 'L'))
      setAuc(0.78 + Math.random() * 0.12)
    }, 1500)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#101820] p-3 text-[#e8eef7]">
      <div className="flex items-center justify-between">
        <p className="text-[9px] font-semibold uppercase tracking-wider text-[#7dd3fc]">
          Neuropixels decode
        </p>
        <span className="rounded bg-[#7dd3fc]/15 px-1.5 py-0.5 font-mono text-[9px] text-[#7dd3fc]">
          AUC {auc.toFixed(3)}
        </span>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2">
        {(['L', 'R'] as const).map((side) => (
          <div
            key={side}
            className={cn(
              'rounded-lg border px-2 py-3 text-center transition-all duration-500',
              choice === side
                ? 'scale-[1.03] border-[#7dd3fc] bg-[#7dd3fc]/15 shadow-[0_0_18px_rgba(125,211,252,0.25)]'
                : 'border-white/10 bg-white/5 opacity-50',
            )}
          >
            <p className="font-display text-lg font-semibold">{side === 'L' ? '← Left' : 'Right →'}</p>
            <p className="mt-0.5 text-[9px] text-white/55">
              {choice === side ? 'decoded now' : 'waiting'}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-[#7dd3fc] transition-all duration-700"
          style={{ width: `${auc * 100}%` }}
        />
      </div>
      <p className="text-[9px] text-white/55">Population activity → choice</p>
    </div>
  )
}

const ANALYTICS_ROWS = ['A', 'B', 'C', 'D'] as const
const ANALYTICS_BASE = [
  [6.2, 5.9, 7.1, 41.2],
  [5.8, 6.4, 5.5, 7.8],
  [6.9, 5.2, 6.1, 5.8],
  [5.4, 7.0, 6.6, 5.9],
]
const ANALYTICS_SCENES = [
  { label: 'Line×supplier', hot: [0, 3] as const, callout: 'Line A · Supplier Beta 41.2%' },
  { label: 'Firmware', hot: [1, 1] as const, callout: 'v2.0.1 Software Freeze 2.64×' },
  { label: 'Mapping', hot: [2, 2] as const, callout: '50% product-map mismatch' },
]

function AnalyticsLive() {
  const [scene, setScene] = useState(0)
  const [pulse, setPulse] = useState(0)

  useEffect(() => {
    const sceneId = window.setInterval(
      () => setScene((v) => (v + 1) % ANALYTICS_SCENES.length),
      1800,
    )
    const pulseId = window.setInterval(() => setPulse((v) => v + 1), 400)
    return () => {
      window.clearInterval(sceneId)
      window.clearInterval(pulseId)
    }
  }, [])

  const active = ANALYTICS_SCENES[scene]
  const [hotR, hotC] = active.hot

  const cellColor = (v: number, isHot: boolean) => {
    if (isHot) return 'bg-[#c45c4a] text-white shadow-sm scale-[1.04]'
    if (v >= 8) return 'bg-[#d9e3e8] text-[#17324d]'
    return 'bg-[#eef3f5] text-[#61727d]'
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#f5f8fa] p-2.5 text-[#17324d]">
      <div className="flex items-center justify-between gap-1">
        <span className="rounded-full bg-white px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-[#2f7f83] shadow-sm">
          Analytics
        </span>
        <div className="flex gap-0.5">
          {ANALYTICS_SCENES.map((s, idx) => (
            <span
              key={s.label}
              className={cn(
                'rounded px-1 py-0.5 text-[7px] font-semibold transition-all duration-300',
                idx === scene
                  ? 'bg-[#17324d] text-white'
                  : 'bg-white/80 text-[#61727d]',
              )}
            >
              {s.label}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-1.5 grid flex-1 grid-cols-[auto_1fr_1fr_1fr_1fr] gap-0.5">
        {ANALYTICS_ROWS.map((row, r) => (
          <div key={row} className="contents">
            <span className="flex items-center pr-1 text-[7px] font-medium text-[#61727d]">
              L{row}
            </span>
            {ANALYTICS_BASE[r].map((v, c) => {
              const highlight = r === hotR && c === hotC
              return (
                <div
                  key={`${row}-${c}`}
                  className={cn(
                    'flex items-center justify-center rounded-[3px] text-[7px] font-semibold tabular-nums transition-all duration-500',
                    cellColor(v, highlight),
                    highlight && pulse % 2 === 0 ? 'ring-1 ring-[#17324d]/25' : '',
                  )}
                >
                  {v.toFixed(1)}%
                </div>
              )
            })}
          </div>
        ))}
      </div>

      <p
        key={active.label}
        className="mt-1 truncate text-[8px] font-medium text-[#2f7f83] transition-opacity duration-500"
      >
        {active.callout}
      </p>
    </div>
  )
}
