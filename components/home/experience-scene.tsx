import Link from 'next/link'
import { experienceRoles } from '@/content/experience'
import { capabilityGroups } from '@/content/capabilities'

export function ExperienceScene() {
  return (
    <section id="experience" data-scene="experience" className="relative">
      <div className="wrap grid gap-12 py-24 lg:grid-cols-12 lg:py-36">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28 lg:h-[70vh]">
            <p className="t-mono uppercase text-muted-foreground">
              <span className="text-copper-deep">04</span> / Experience
            </p>
            <h2 className="t-1 mt-4">Where the work happened</h2>
          </div>
        </div>

        <div className="relative pl-9 lg:col-span-7 lg:col-start-6 lg:pl-14">
          <div data-anchor="timeline" className="absolute bottom-0 left-0 top-2 w-2" aria-hidden="true" />

          <Entry when="Class of 2027" title="UC San Diego" big>
            <p className="t-lead">
              B.S. Cognitive Science, Machine Learning &amp; Neural Computation
              <br />
              B.S. Neurobiology
            </p>
            <p className="t-body mt-2 text-muted-foreground">
              3.8/4.0 Cognitive Science major GPA. Cognitive Science Honors, Provost Honors, selected for FREEMIND 2026.
            </p>
          </Entry>

          {experienceRoles.map((r) => (
            <Entry key={r.id} when={r.timeline} title={r.organization}>
              <p className="font-medium">{r.title}</p>
              <p className="t-body mt-1.5 text-muted-foreground">{r.bullets[0]}</p>
              {r.caseStudySlug && (
                <Link href={`/work/${r.caseStudySlug}`} className="link mt-2.5 text-[0.95rem]" aria-label={`${r.organization} case study`}>
                  Case study
                </Link>
              )}
            </Entry>
          ))}

          <div className="mt-20">
            <h3 className="t-2">What I can do for a team</h3>
            <dl className="mt-6">
              {capabilityGroups.map((g) => (
                <div key={g.title} className="grid gap-x-8 gap-y-1 border-t border-border py-4 sm:grid-cols-[13rem_1fr]">
                  <dt className="font-medium">{g.title}</dt>
                  <dd className="t-body text-muted-foreground">{g.skills.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

function Entry({
  when,
  title,
  big,
  children,
}: {
  when: string
  title: string
  big?: boolean
  children: React.ReactNode
}) {
  return (
    <article className="relative pb-12">
      <span
        className="absolute -left-[calc(2.25rem-1px)] top-[0.55rem] size-1.5 rounded-full bg-copper ring-4 ring-porcelain lg:-left-[calc(3.5rem-1px)]"
        aria-hidden="true"
      />
      <p className="t-mono text-copper-deep">{when}</p>
      <h3 className={big ? 't-2 mb-2 mt-1.5' : 't-3 mb-1.5 mt-1'}>{title}</h3>
      {children}
    </article>
  )
}
