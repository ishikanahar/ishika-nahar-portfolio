import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/page-shell'
import { SignalSpine } from '@/components/signal-spine'
import { experienceRoles } from '@/content/experience'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Research and experience',
  description:
    'Rangel Lab honors research, Luveo Health, the Sternson Lab, Owkin and Skillsoft, with two degrees in progress at UC San Diego.',
}

export default function ExperiencePage() {
  return (
    <PageShell>
      <header className="wrap pb-16 pt-14 lg:pb-24 lg:pt-24">
        <h1 className="t-hero rise max-w-[9em]">Research and experience</h1>
      </header>

      <section id="education" data-tone="dark" className="bg-background text-foreground">
        <div className="wrap py-16 lg:py-24">
          <p className="t-body text-[color:var(--signal-ink)]">Education, expected June 2027</p>
          <h2 className="t-1 mt-2">University of California, San Diego</h2>
          <div className="mt-12 grid gap-x-16 gap-y-10 lg:grid-cols-2">
            <div className="border-t border-foreground/60 pt-5">
              <h3 className="t-2">B.S. Cognitive Science</h3>
              <p className="t-lead mt-2 text-muted-foreground">Specialization in Machine Learning and Neural Computation</p>
            </div>
            <div className="border-t border-foreground/60 pt-5">
              <h3 className="t-2">B.S. Neurobiology</h3>
              <p className="t-lead mt-2 text-muted-foreground">A second full degree, in progress alongside the first</p>
            </div>
          </div>
          <dl className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-3">
            {[
              ['3.8 / 4.0', 'Cognitive Science major GPA'],
              ['Honors', 'Cognitive Science Honors and Provost Honors'],
              ['FREEMIND 2026', 'Selected for the program. My proposal asks whether retinal images can improve predictions of glucose variability beyond HbA1c.'],
            ].map(([v, k]) => (
              <div key={v} className="flex flex-col-reverse justify-end">
                <dt className="t-small mt-1.5 max-w-[24rem] text-muted-foreground">{k}</dt>
                <dd className="t-2">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap py-20 lg:py-32" aria-label="Roles">
        <div className="relative pl-14 lg:pl-[calc(33.333%+4.5rem)]">
          <SignalSpine className="lg:left-1/3" />
          {experienceRoles.map((r) => (
            <article key={r.id} data-beat className="relative pb-20 last:pb-0 lg:pb-28">
              <div className="mb-3 lg:absolute lg:right-full lg:top-1 lg:mb-0 lg:mr-[7rem] lg:w-[17rem] lg:text-right">
                <p className="font-medium">{r.timeline}</p>
                <p className="t-small text-muted-foreground">{r.location}</p>
              </div>
              <h2 className="t-2">{r.organization}</h2>
              <p className="mt-1.5 text-copper-deep">{r.title}</p>
              <p className="t-lead mt-5 max-w-[42rem]">{r.bullets[0]}</p>
              {r.bullets.slice(1, 3).map((b) => (
                <p key={b} className="t-body mt-3 max-w-[42rem] text-muted-foreground">
                  {b}
                </p>
              ))}
              <p className="t-mono mt-4 text-muted-foreground">{r.skills.join(' · ')}</p>
              {r.caseStudySlug && (
                <Link href={`/work/${r.caseStudySlug}`} className="link mt-5" aria-label={`${r.organization} case study`}>
                  See the work
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="border-t border-border bg-ivory">
        <div className="wrap py-16 lg:py-20">
          <h2 className="t-1 !text-[clamp(2.1rem,3.4vw,3.4rem)]">Tools I work with</h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Neuroscience', 'SLEAP, ELAN, CinePlex, NeuroExplorer, LFP spectral analysis, neural decoding'],
              ['Machine learning', 'Python, XGBoost, scikit-learn, PCA, permutation testing, LLM evaluation'],
              ['Data and systems', 'SQL, PostgreSQL, Supabase, FastAPI, Langfuse, HL7 v2.5, FHIR R4'],
              ['Interfaces', 'React, PyQt, JavaScript, Three.js, Tableau, Power BI'],
            ].map(([t, d]) => (
              <div key={t} className="border-t border-foreground/50 pt-3">
                <h3 className="t-3">{t}</h3>
                <p className="t-body mt-2 text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <h2 className="t-1 lg:col-span-5">Open to research and industry roles from June 2027</h2>
          <div className="flex flex-wrap items-end gap-4 lg:col-span-6 lg:col-start-7">
            <a href={site.links.resume} target="_blank" rel="noreferrer" className="btn btn-solid">Open resume (PDF)</a>
            <a href={`mailto:${site.email}`} className="btn btn-line">{site.email}</a>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
