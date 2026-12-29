import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/page-shell'
import { resumeSections, resumeSkills } from '@/content/resume'
import { site } from '@/content/site'

export const metadata: Metadata = { title: 'Resume', description: `Resume of ${site.fullName}. ${site.availability}.` }

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-5 border-t border-foreground/60 py-10 lg:grid-cols-12">
      <h2 className="t-3 lg:col-span-3">{title}</h2>
      <div className="lg:col-span-9">{children}</div>
    </section>
  )
}

export default function ResumePage() {
  return (
    <PageShell>
      <div className="wrap max-w-[1100px] pb-24 pt-14 lg:pt-20">
        <header className="flex flex-wrap items-end justify-between gap-8 pb-12">
          <div>
            <h1 className="t-1">{site.fullName}</h1>
            <p className="t-lead mt-3 max-w-[34rem] text-muted-foreground">{site.availability}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={site.links.resume} target="_blank" rel="noreferrer" className="btn btn-solid">Open the PDF</a>
            <a href={`mailto:${site.email}`} className="btn btn-line">Email me</a>
          </div>
        </header>

        <Part title="Education">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6">
            <p className="t-3">University of California, San Diego</p>
            <p className="t-small text-muted-foreground">June 2027 · San Diego, CA</p>
          </div>
          <p className="t-body mt-2">B.S. Cognitive Science (Machine Learning &amp; Neural Computation)</p>
          <p className="t-body">B.S. Neurobiology</p>
          <p className="t-body mt-2 text-muted-foreground">Awards: Provost Honors, FREEMIND Program 2026 Recipient</p>
        </Part>

        {resumeSections.map((sec) => (
          <Part key={sec.title} title={sec.title}>
            <ul className="space-y-10">
              {sec.items.map((r) => (
                <li key={r.org}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                    <h3 className="t-3">{r.org}</h3>
                    <p className="t-small text-muted-foreground">{r.meta}</p>
                  </div>
                  <p className="text-copper-deep">{r.role}</p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-copper-deep">
                    {r.bullets.map((x) => <li key={x} className="t-body">{x}</li>)}
                  </ul>
                  {r.slug && <Link href={`/work/${r.slug}`} className="link mt-2 text-[0.95rem]" aria-label={`${r.org} case study`}>Case study</Link>}
                </li>
              ))}
            </ul>
          </Part>
        ))}

        <Part title="Technical skills">
          <dl>
            {resumeSkills.map(([k, v]) => (
              <div key={k} className="grid gap-x-8 gap-y-1 pb-4 sm:grid-cols-[13rem_1fr]">
                <dt className="font-medium">{k}</dt>
                <dd className="t-body text-muted-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </Part>
      </div>
    </PageShell>
  )
}
