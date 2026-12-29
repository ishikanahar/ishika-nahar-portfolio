import { Crumb, Facts, Lines, NextCase, Points, Prose, Row, Section, Stack } from '@/components/case/kit'
import { ChatMatch } from '@/components/figures/chat-match'
import { getEntry } from '@/content/work-index'

const SLUG = 'skillsoft-product-analytics'

export function SkillsoftStudy() {
  const e = getEntry(SLUG)
  return (
    <article>
      <header className="wrap grid gap-8 pb-14 pt-8 lg:grid-cols-12 lg:pt-14">
        <div className="lg:col-span-7">
          <Crumb slug={SLUG} />
          <h1 className="t-1 rise mt-8">{e.question}</h1>
        </div>
        <p className="t-lead self-end lg:col-span-5">
          As a Product and Content Strategy Intern at Skillsoft, I analyzed beta conversations with CAISY, its AI practice
          partner, and found why some technical learners were sent to the wrong course.
        </p>
        <Stack slug={SLUG} className="lg:col-span-12" />
      </header>

      <Section id="demo" kicker="The finding" title="Same learner, different words" className="border-y border-border bg-ivory" lead="Learners often describe a skill without naming it. When the course metadata only carries the exact term, the assistant can’t make the connection.">
        <ChatMatch />
        <p className="t-small mt-8 text-muted-foreground">An illustrative example written for this page. No Skillsoft conversation data is shown.</p>
      </Section>

      <Section kicker="From logs to action" title="What this kind of finding means for each team" lead="I presented poor-match examples to product, content and engineering to guide prompt revisions. These are the kinds of fixes such examples point to.">
        <Points
          items={[
            ['Product', 'Review how requests phrased in everyday language are handled for each learner audience.'],
            ['Content', 'Fill in missing technical keywords in course metadata so more requests reach the right match.'],
            ['Engineering', 'Use concrete failure cases when revising the assistant’s prompts.'],
          ]}
        />
      </Section>

      <div className="border-t border-border">
        <Row title="What else I worked on">
          <Lines
            items={[
              'Analyzed CAISY conversation logs in Tableau and Power BI to see how learners engaged during the beta.',
              'Grouped repeated requests to inform better prompts and audience targeting.',
              'Curated Percipio metadata and learning paths, and wrote a Systems Engineering benchmark planbook for Instructional Design.',
            ]}
          />
        </Row>
      </div>
      <Row title="The details">
        <Facts
          className="lg:!grid-cols-2"
          rows={[['Role', 'Product and Content Strategy Intern'], ['When', 'July to September 2024, remote'], ['Tools', 'Tableau, Power BI, Excel'], ['Status', 'Completed']]}
        />
        <div className="mt-8">
          <Prose><p>These were recommendations drawn from a beta period. I don’t have data on what changed after they were made.</p></Prose>
        </div>
      </Row>
      <NextCase slug={SLUG} />
    </article>
  )
}
