import { Crumb, Facts, NextCase, Prose, Row } from '@/components/case/kit'
import { getEntry } from '@/content/work-index'

const SLUG = 'adwave-aaf'

export function AdwaveStudy() {
  const e = getEntry(SLUG)
  return (
    <article>
      <header className="wrap pb-14 pt-8 lg:pt-14">
        <Crumb slug={SLUG} />
        <h1 className="t-hero rise mt-10 max-w-[8.5em] !text-[clamp(2.7rem,6.6vw,7rem)]">{e.question}</h1>
      </header>
      <div className="wrap pb-6">
        <Facts
          rows={[
            ['Competition', 'American Advertising Federation, District 15'],
            ['Team', 'Adwave'],
            ['When', '2024 to 2025'],
            ['Role', 'Campaign planning and materials'],
          ]}
        />
      </div>
      <Row title="One brief, one book, one pitch">
        <Prose lead>
          <p>
            Research becomes a position. The position becomes an idea. The idea has to survive the book and the room. I worked on the planning and the materials with the team.
          </p>
        </Prose>
        <a href="/projects/adwave/plansbook.pdf" target="_blank" rel="noreferrer" className="btn btn-solid mt-8">Read the plansbook (PDF)</a>
      </Row>
      <Row title="Why it’s here">
        <Prose>
          <p>It isn’t a research project. It’s where I practiced explaining an idea to people who didn’t have to listen, which I use every time I present a model.</p>
        </Prose>
      </Row>
      <NextCase slug={SLUG} />
    </article>
  )
}
