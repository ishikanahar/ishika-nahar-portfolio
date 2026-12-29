'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { FILTERS, workIndex, type Filter, type WorkEntry } from '@/content/work-index'
import { Preview } from '@/components/glance-previews'
import { AidExplorer } from '@/components/figures/aid-task'
import { CabinetAudit } from '@/components/figures/cabinet'
import { PosePair } from '@/components/figures/pose-pair'
import { cn } from '@/lib/utils'

const VISUAL: Record<string, { node: React.ReactNode; note: string }> = {
  'sternson-behavioral-ml': { node: <PosePair compact />, note: 'Synthetic trajectories. Move across to scrub.' },
  'luveo-compliance-copilot': { node: <CabinetAudit />, note: 'Fictional dispensing events. Choose one to follow it.' },
  'rangel-prosocial-aid': { node: <AidExplorer stacked />, note: 'Schematic of the lab’s helping task and my planned measurements.' },
}

/** visual column / text column for each entry, so no two neighbours match */
const LAYOUT = [
  ['lg:col-span-7', 'lg:col-span-4 lg:col-start-9'],
  ['lg:col-span-8 lg:col-start-5 lg:row-start-1', 'lg:col-span-4 lg:col-start-1 lg:row-start-1'],
  ['lg:col-span-8', 'lg:col-span-4'],
]

function Links({ e }: { e: WorkEntry }) {
  return (
    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
      <Link href={`/work/${e.slug}`} className="link" aria-label={`Read the ${e.name} case study`}>Read the case study</Link>
      {e.code && <a href={e.code} target="_blank" rel="noreferrer" className="py-[0.3em] text-muted-foreground hover:text-foreground">GitHub ↗</a>}
      {e.live && <a href={e.live} target="_blank" rel="noreferrer" className="py-[0.3em] text-muted-foreground hover:text-foreground">Live demo ↗</a>}
    </div>
  )
}

export function WorkIndex() {
  const [f, setF] = useState<Filter>('All')
  const shown = workIndex.filter((e) => f === 'All' || e.fields.includes(f))
  const by = (t: WorkEntry['tier']) => shown.filter((e) => e.tier === t)
  const glance = shown.filter((e) => e.tier !== 'minor')
  const main = by('main')
  const projects = by('project')
  const rest = by('archive')
  const minor = by('minor')

  useEffect(() => {
    window.dispatchEvent(new Event('tonechange'))
  }, [f])

  return (
    <>
      <div className="sticky top-16 z-30 bg-porcelain lg:top-[4.5rem]">
        <div className="wrap">
          <div role="group" aria-label="Filter projects" className="no-bar flex overflow-x-auto border-b border-border">
            {FILTERS.map((k) => (
              <button key={k} type="button" className="seg shrink-0 whitespace-nowrap py-3.5 text-[0.95rem]" aria-pressed={f === k} onClick={() => setF(k)}>{k}</button>
            ))}
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} projects shown</p>

      {glance.length > 0 && (
        <section id="glance" aria-labelledby="glance-h" className="wrap scroll-mt-36 pb-10 pt-6">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 id="glance-h" className="t-mono uppercase text-muted-foreground"><span className="text-[color:var(--signal-ink)]">●</span> At a glance</h2>
            <p className="t-mono text-muted-foreground max-sm:hidden">Select a project to open it</p>
          </div>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-4">
            {glance.map((e) => (
              <li key={e.slug}>
                <Link href={`/work/${e.slug}`} className="group block">
                  <div className="aspect-[2/1] overflow-hidden border border-border transition-colors duration-300 group-hover:border-[color:var(--signal)]" aria-hidden="true">
                    <div className="size-full max-sm:h-[133.34%] max-sm:w-[133.34%] max-sm:origin-top-left max-sm:scale-75"><Preview slug={e.slug} /></div>
                  </div>
                  <p className={cn('t-mono mt-2 truncate', e.tier === 'main' ? 'text-[color:var(--signal-ink)]' : 'text-muted-foreground')}>{e.short}</p>
                  <h3 className="font-display sm:truncate text-[1.08rem] leading-snug group-hover:text-primary">{e.name}</h3>
                  <p className="sm:truncate text-[0.75rem] text-muted-foreground">{e.metric}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {main.map((e) => {
        const i = main.indexOf(e)
        return (
          <article key={e.slug} className="border-t border-border">
            <div className="wrap grid items-center gap-x-10 gap-y-9 py-16 lg:grid-cols-12 lg:py-24">
              <figure className={LAYOUT[i][0]}>
                {VISUAL[e.slug].node}
                <figcaption className="t-small mt-4 text-muted-foreground">{VISUAL[e.slug].note}</figcaption>
              </figure>
              <div className={LAYOUT[i][1]}>
                <p className="t-mono text-[color:var(--signal-ink)]">{String(workIndex.indexOf(e) + 1).padStart(2, '0')} / {e.short} · {e.maturity}</p>
                <h2 className="mt-2 text-[1.02rem] font-medium">{e.name}</h2>
                <p className="t-1 mt-3 !text-[clamp(1.9rem,2.7vw,2.9rem)]">
                  <Link href={`/work/${e.slug}`} className="underline-offset-[0.14em] hover:underline hover:decoration-1">{e.question}</Link>
                </p>
                <p className="t-body mt-4">{e.why}</p>
                <p className="t-small mt-4 text-muted-foreground">{e.place}, {e.when}</p>
                <p className="t-body mt-4 border-l-2 border-[color:var(--signal)] pl-4">{e.status}</p>
                {e.stack && <p className="t-mono mt-4 text-muted-foreground">{e.stack.join(' · ')}</p>}
                <details className="disclosure mt-5 border-y border-border">
                  <summary className="text-[0.98rem] font-medium">What I did, and how</summary>
                  <div className="t-body space-y-3 pb-5 text-muted-foreground">
                    <p>{e.did}</p>
                    <p>{e.approach}</p>
                  </div>
                </details>
                <Links e={e} />
              </div>
            </div>
          </article>
        )
      })}

      {projects.length > 0 && (
        <section id="projects" className="scroll-mt-28 border-t border-border bg-ivory">
          <div className="wrap py-16 lg:py-24">
            <h2 className="t-1">Selected projects</h2>
            <p className="t-body mt-3 max-w-[40rem] text-muted-foreground">Each entry is labeled by the kind of work it was, from coursework and hackathons to lab research and an industry internship.</p>
            <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
              {projects.map((e) => (
                <article key={e.slug}>
                  <Link href={`/work/${e.slug}`} tabIndex={-1} aria-hidden="true" className="block h-44 overflow-hidden border border-border sm:h-52">
                    <div className="h-[calc(100%/1.3)] w-[calc(100%/1.3)] origin-top-left scale-[1.3]"><Preview slug={e.slug} /></div>
                  </Link>
                  <p className="t-mono mt-5 text-[color:var(--signal-ink)]">{e.short} · {e.maturity}</p>
                  <h3 className="t-2 mt-1 !text-[clamp(1.7rem,2.4vw,2.4rem)]">{e.name}</h3>
                  <p className="font-display mt-1 text-[1.2rem] leading-snug text-primary">{e.question}</p>
                  <p className="t-body mt-3 text-muted-foreground">{e.did}</p>
                  <p className="t-small mt-3 border-l-2 border-[color:var(--signal)] pl-3">{e.status}</p>
                  {e.stack && <p className="t-mono mt-3 text-muted-foreground">{e.stack.join(' · ')}</p>}
                  <Links e={e} />
                </article>
              ))}
            </div>
            <div className="mt-16 grid gap-x-10 gap-y-2 border-t border-foreground/50 pt-5 md:grid-cols-12">
              <div className="md:col-span-4">
                <h3 className="t-3">FREEMIND 2026</h3>
                <p className="t-small mt-1 text-[color:var(--signal-ink)]">Selected for the program · proposal stage</p>
              </div>
              <p className="t-body text-muted-foreground md:col-span-8">
                My proposal asks whether retinal fundus images improve predictions of glucose variability beyond HbA1c and basic clinical
                measures on the public AI-READI dataset, and whether any gain holds up across image quality.
              </p>
            </div>
          </div>
        </section>
      )}

      {(rest.length > 0 || minor.length > 0) && (
        <section id="archive" className="wrap scroll-mt-32 pb-24 pt-16 lg:pt-20">
          {rest.length > 0 && (
            <>
              <h2 className="t-2">Also on the desk</h2>
              <ul className="mt-8 border-b border-border">
                {rest.map((e) => (
                  <li key={e.slug} className="border-t border-border">
                    <Link href={`/work/${e.slug}`} className="group grid gap-x-8 gap-y-1.5 py-5 lg:grid-cols-12 lg:items-baseline">
                      <span className="font-medium lg:col-span-3">{e.name}</span>
                      <span className="t-3 transition-transform duration-500 group-hover:translate-x-2 lg:col-span-6">{e.question}</span>
                      <span className="t-small text-muted-foreground lg:col-span-3">{e.place} · {e.maturity}<br />{e.when}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          {minor.length > 0 && (
            <p className="t-small mt-8 flex flex-wrap gap-x-5 gap-y-1 text-muted-foreground">
              <span>Other experiments</span>
              {minor.map((e) => <Link key={e.slug} href={`/work/${e.slug}`} className="underline underline-offset-4 hover:text-foreground">{e.name}</Link>)}
            </p>
          )}
        </section>
      )}
    </>
  )
}
