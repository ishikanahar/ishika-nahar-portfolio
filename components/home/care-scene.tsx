'use client'

import Link from 'next/link'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { DemoLink } from './demo-link'
import { CabinetStory } from '@/components/figures/cabinet-story'
import { RUN_CASES as CASES, RUN_STEPS as STEPS } from '@/content/run-cases'

const LUVEO_WORK = [
  ['Evaluation pipeline', 'Every Pip test run is linked in PostgreSQL to its scenario and reply, so a failure can be traced.'],
  ['43 knowledge cards', 'Automated checks, Langfuse tracing and regression tests for when clinical context is missing.'],
  ['HL7 v2.5 + FHIR R4', 'A React and FastAPI demo that runs eight medication scenarios through each check.'],
]

const WORK = [
  { title: 'MOMentum', meta: 'UC San Diego × Y Combinator hackathon', body: 'A personal assistant that reads your tasks and context and decides when to speak first. FastAPI, retrieval and Claude.', href: '/work/momentum' },
  { title: 'K-Scope', meta: 'First place, Owkin hackathon, San Francisco', body: 'Tests whether a pathology model relies on the tissue it claims to. I built the evidence-card interface.', href: '/work/owkin-foundation-model-evaluation' },
  { title: 'Designed to Expire', meta: 'SYN 100, Group 8', body: 'Rules-based shopping cues for smart glasses. I built the interactive site, 3D demo and recommendation engine.', href: '/work/designed-to-expire' },
]

export function CareScene() {
  const [ci, setCi] = useState(0)
  const [step, setStep] = useState(2)
  const c = CASES[ci]

  return (
    <section data-scene="care" className="wrap relative pb-24 pt-[max(6rem,14vh)] lg:pb-36">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="t-mono uppercase text-muted-foreground">
            <span className="text-copper-deep">03</span> / Building · Luveo Health
          </p>
          <h2 className="t-1 mt-4">Where did the dose go, and can you prove it?</h2>
        </div>
        <p className="t-body text-muted-foreground lg:col-span-4">
          Hospital pharmacies track controlled medications through dispensing cabinets. Luveo turns those events into an audit trail, and I evaluated Pip, the assistant that explains them.
        </p>
      </div>

      <div className="mt-12">
        <CabinetStory />
      </div>

      {/* interactive pipeline; the lines are drawn by the stage */}
      <h3 className="t-2 mt-20">Here is how it gets caught</h3>
      <div className="mt-5">
        <div className="flex flex-wrap items-center gap-x-2">
          <span className="t-mono mr-3 text-muted-foreground">Fictional example</span>
          {CASES.map((k, i) => (
            <button key={k.id} type="button" className="seg" aria-pressed={ci === i} onClick={() => setCi(i)}>
              {k.label}
            </button>
          ))}
        </div>

        <div className="relative mt-4 grid grid-cols-[4.5rem_1fr] lg:block">
          <div data-anchor="workflow" className="col-start-1 row-span-5 row-start-1 mr-3 h-full lg:mr-0 lg:h-40" />
          <ol className="col-start-2 row-start-1 grid gap-1 lg:absolute lg:inset-0 lg:grid-cols-5">
            {STEPS.map((s, i) => (
              <li key={s} className="contents">
                <button
                  type="button"
                  aria-pressed={step === i}
                  onClick={() => setStep(i)}
                  className="group flex min-h-20 cursor-pointer items-center gap-4 text-left lg:h-40 lg:flex-col lg:justify-center lg:gap-3 lg:text-center"
                >
                  <span
                    className={cn(
                      'hidden size-4 rounded-full border-2 bg-porcelain transition-transform lg:mt-9 lg:block',
                      step === i ? 'scale-150 border-copper' : 'border-emerald group-hover:scale-125',
                      i === 2 && !c.pass && 'bg-copper',
                    )}
                  />
                  <span className="lg:bg-porcelain/85 lg:px-2">
                    <span className={cn('block font-display text-2xl', step === i ? 'text-foreground' : 'text-muted-foreground')}>
                      {s}
                    </span>
                    <span className="t-small block text-muted-foreground lg:hidden">{c.text[s]}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <p aria-live="polite" className="t-3 mx-auto mt-8 hidden min-h-[5.5rem] max-w-[44rem] text-center lg:block">
          {c.text[STEPS[step]]}
        </p>
      </div>

      <div className="mt-12 grid gap-x-10 gap-y-8 border-t border-foreground/70 pt-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h3 className="t-2">What I built at Luveo</h3>
          <p className="t-small mt-2 text-copper-deep">Machine Learning Intern, June to September 2026</p>
          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-2">
            <Link href="/work/luveo-compliance-copilot" className="link">Luveo case study</Link>
            <DemoLink demo="luveo">Try the trace demo</DemoLink>
          </div>
        </div>
        <div className="grid gap-7 sm:grid-cols-3 lg:col-span-8">
          {LUVEO_WORK.map(([t, d]) => (
            <div key={t}>
              <h4 className="font-display text-[1.45rem] leading-tight">{t}</h4>
              <p className="t-body mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>

      <ul className="mt-16 grid gap-10 md:grid-cols-3 lg:mt-20">
        {WORK.map((w) => (
          <li key={w.title} className="border-t border-border pt-4">
            <h3 className="t-3">{w.title}</h3>
            <p className="t-small mt-1 text-copper-deep">{w.meta}</p>
            <p className="t-body mt-2.5 text-muted-foreground">{w.body}</p>
            <Link href={w.href} className="link mt-3" aria-label={`${w.title} case study`}>Case study</Link>
          </li>
        ))}
      </ul>
      <p className="t-small mt-10 max-w-[46rem] border-t border-border pt-4 text-muted-foreground">
        <span className="font-medium text-foreground">FREEMIND 2026.</span> Selected for the program. My proposal asks whether retinal images
        improve predictions of glucose variability beyond HbA1c and basic clinical measures.
      </p>
    </section>
  )
}
