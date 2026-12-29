'use client'

import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'
import { ExplorerLazy } from '@/components/projects/sternson/ExplorerLazy'
import { CopilotTrace } from '@/components/figures/copilot-trace'
import { DteDemo } from '@/components/figures/dte-demo'
import { KSCOPE_SRC, KScopeDashboard } from '@/components/figures/kscope-flow'
import { RangelDemo } from '@/components/figures/rangel-methods'
import { ShuffleTest } from '@/components/figures/shuffle-test'
import { OPEN_HOME_DEMO_EVENT, type HomeDemoId } from '@/lib/open-home-demo'
import { cn } from '@/lib/utils'

const TABS: { id: HomeDemoId; label: string }[] = [
  { id: 'rangel', label: 'Rangel Lab' },
  { id: 'sternson', label: 'Sternson Lab' },
  { id: 'luveo', label: 'Luveo Health' },
  { id: 'decoder', label: 'Neural Decoding' },
  { id: 'momentum', label: 'MOMentum' },
  { id: 'owkin', label: 'K-Scope' },
  { id: 'dte', label: 'Designed to Expire' },
]

/** Homepage interactive band: one working demo per major project. */
export function LandingDemos() {
  const [tab, setTab] = useState<HomeDemoId>('sternson')

  useEffect(() => {
    const applyHash = () => {
      const h = window.location.hash.toLowerCase()
      if (!h.startsWith('#demos')) return
      const hit = TABS.find((t) => h === `#demos-${t.id}`)
      if (hit) setTab(hit.id)
      document.getElementById('demos')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    const onOpenDemo = (e: Event) => {
      const demo = (e as CustomEvent<{ demo: HomeDemoId }>).detail?.demo
      if (demo) setTab(demo)
    }
    applyHash()
    window.addEventListener('hashchange', applyHash)
    window.addEventListener(OPEN_HOME_DEMO_EVENT, onOpenDemo)
    return () => {
      window.removeEventListener('hashchange', applyHash)
      window.removeEventListener(OPEN_HOME_DEMO_EVENT, onOpenDemo)
    }
  }, [])

  return (
    <section id="demos" className="scroll-mt-16 bg-secondary">
      <div className="wrap py-20 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="t-1 lg:col-span-7">Working demonstrations</h2>
          <div className="lg:col-span-5">
            <p className="t-body text-muted-foreground">Seven projects you can operate right here. Examples use synthetic, sample or public material.</p>
            <Link href="/work#glance" className="link mt-3">See all my projects on one screen</Link>
          </div>
        </div>

        <div className="mt-9 grid gap-8 lg:grid-cols-[12.5rem_minmax(0,1fr)] lg:gap-10">
          <div className="no-bar -mx-5 flex overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0" role="tablist" aria-label="Demonstrations">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => {
                  setTab(t.id)
                  window.history.replaceState(null, '', `#demos-${t.id}`)
                }}
                className={cn(
                  'mr-6 min-h-12 shrink-0 cursor-pointer whitespace-nowrap border-b py-2.5 text-left font-display text-xl transition-colors lg:mr-0 lg:border-b-border',
                  tab === t.id ? 'border-b-copper text-foreground lg:border-b-copper' : 'border-b-transparent text-muted-foreground hover:text-foreground',
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="min-w-0 bg-card">
            {tab === 'sternson' && (
              <DemoShell flush blurb="Mark an observation interval on the timeline, then compare it with the lab labels." href="/work/sternson-behavioral-ml#demo" label="Sternson case study">
                <ExplorerLazy />
              </DemoShell>
            )}
            {tab === 'luveo' && (
              <DemoShell blurb="Trace a fictional medication event from hospital message to Pip’s answer and its evaluation." href="/work/luveo-compliance-copilot" label="Luveo case study">
                <CopilotTrace />
              </DemoShell>
            )}
            {tab === 'rangel' && (
              <DemoShell blurb="Walk through the helping task I study and the analysis I’ll run on it this coming quarter." href="/work/rangel-prosocial-aid" label="Rangel case study">
                <RangelDemo />
              </DemoShell>
            )}
            {tab === 'decoder' && (
              <DemoShell blurb="A small decoder runs in your browser on simulated neurons. Scramble the labels and watch accuracy fall to chance." href="/work/neural-decoder-steinmetz" label="Decoding study">
                <div data-tone="dark" className="bg-background p-5 text-foreground sm:p-8"><ShuffleTest /></div>
              </DemoShell>
            )}
            {tab === 'momentum' && (
              <DemoShell blurb="A personal AI that uses tasks, place and device context to nudge you at the right moment." href="/work/momentum" label="MOMentum case study" full="/projects/momentum/index.html">
                <iframe title="MOMentum prototype" src="/projects/momentum/index.html?embed=1" className="mx-auto block h-[min(78vh,780px)] w-full max-w-[400px] border-0" loading="lazy" />
              </DemoShell>
            )}
            {tab === 'owkin' && (
              <DemoShell flush blurb="The K-Scope evidence cockpit from our first-place Owkin hackathon team, replaying a recorded run." href="/work/owkin-foundation-model-evaluation" label="K-Scope case study" full={KSCOPE_SRC}>
                <KScopeDashboard />
              </DemoShell>
            )}
            {tab === 'dte' && (
              <DemoShell blurb="Designed to Expire: smart glasses that show how long a product will last before you buy it." href="/work/designed-to-expire" label="Designed to Expire case study" full="https://dte8.netlify.app/">
                <DteDemo />
              </DemoShell>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function DemoShell({ blurb, href, label, full, flush, children }: { blurb: string; href: string; label: string; full?: string; flush?: boolean; children: ReactNode }) {
  return (
    <div className={flush ? 'p-3 sm:p-4' : 'p-5 sm:p-8'}>
      <div className={cn('flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2', flush ? 'mb-3 px-1' : 'mb-7 border-b border-border pb-4')}>
        <p className="t-small max-w-[40rem] text-muted-foreground">{blurb}</p>
        <span className="flex gap-5 text-[0.9rem]">
          {full && <a href={full} target="_blank" rel="noreferrer" className="py-1 text-muted-foreground hover:text-foreground">Open full demo ↗</a>}
          <Link href={href} className="link">{label}</Link>
        </span>
      </div>
      {children}
    </div>
  )
}
