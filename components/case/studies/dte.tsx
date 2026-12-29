import { Band, Crumb, Facts, Metrics, NextCase, Outline, Points, Prose, Section, Stack } from '@/components/case/kit'
import { LeafEngine } from '@/components/figures/leaf-engine'
import { Pipeline } from '@/components/figures/pipeline'
import { getEntry } from '@/content/work-index'
import { photos } from '@/content/photos'

const SLUG = 'designed-to-expire'
const SITE = 'https://dte8.netlify.app/'

export function DteStudy() {
  const e = getEntry(SLUG)
  return (
    <article>
      <div className="wrap grid gap-x-12 gap-y-10 pb-16 pt-8 lg:grid-cols-12 lg:pb-20 lg:pt-14">
        <figure className="lg:col-span-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photos.designedToExpire.src} alt={photos.designedToExpire.alt} width={1536} height={2048} className="w-full" />
          <figcaption className="t-small mt-3 text-muted-foreground">{photos.designedToExpire.caption}</figcaption>
        </figure>
        <div className="flex flex-col lg:col-span-8 lg:pl-6">
          <Crumb slug={SLUG} />
          <h1 className="t-1 rise mt-8 !text-[clamp(2.6rem,5vw,5.2rem)] lg:mt-14">{e.question}</h1>
          <div className="mt-8">
            <Prose lead>
              <p>
                Designed to Expire puts a product’s durability and impact into the lens of smart glasses while you shop. For SYN 100,
                Group 8 designed the concept, and I drafted our proposal and built the interactive website, the 3D glasses demo
                and the recommendation engine.
              </p>
            </Prose>
          </div>
          <Stack slug={SLUG} className="mt-8" />
          <Facts className="mt-auto pt-10 lg:!grid-cols-2" rows={[['My role', 'Writing and website lead'], ['Team', 'Sofia Ossa, Maya Ruddick, Valerie Gomez and me'], ['Setting', 'SYN 100, UC San Diego, Fall 2026'], ['Presented', 'SYNposium, December 3']]} />
        </div>
      </div>

      <Outline items={[['problem', 'Problem'], ['pipeline', 'Pipeline'], ['engine', 'Recommendation engine'], ['build', 'What I built'], ['demo', 'Live site']]} />

      <Band id="problem">
        <div className="wrap py-20 lg:py-24">
          <p className="t-mono uppercase text-[color:var(--signal-ink)]">The problem</p>
          <h2 className="t-1 mt-3 max-w-[16em] !text-[clamp(2.1rem,3.4vw,3.4rem)]">People buy again because products are built to expire, and nobody wants to log every purchase.</h2>
          <div className="mt-12 grid gap-10 lg:grid-cols-3">
            {[
              ['Planned obsolescence', 'Products that fail quickly and are hard to repair drive repeat buying, and the environmental cost is invisible at the shelf.'],
              ['The drop-off problem', 'Our first version was a tracking app. Feedback showed that manual entry would make people stop using it.'],
              ['Our answer', 'Move the decision into smart glasses: reach for a product and see a +1 or −1 leaf with a better option in budget.'],
            ].map(([t, d]) => (
              <div key={t} className="border-t border-border pt-3">
                <h3 className="t-3">{t}</h3>
                <p className="t-body mt-2 text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </Band>

      <Section id="pipeline" kicker="Pipeline" title="Six steps in about a second" lead="The concept as we presented it. Steps one to three are staged in the demo; scoring, comparison and the decision run as real code.">
        <Pipeline
          label="Designed to Expire pipeline"
          steps={[
            { title: 'Spot', body: 'The glasses camera reads the barcode on the product you’re reaching for.' },
            { title: 'Find', body: 'The barcode is matched to an entry in the product database.' },
            { title: 'Check facts', body: 'The system gathers customer ratings, warranty, and the company’s environmental and social record. Too little evidence means no score.' },
            { title: 'Score', tool: 'Scoring system by Sofia Ossa', body: 'Three components are added. Each runs from −2.5 to +2.5, for a total between −7.5 and +7.5.', code: `lasts  = clamp((stars − 3) × 1.25, −2.5, 2.5)
if warranty: lasts = min(2.5, lasts + 1)
total  = lasts + planet + people` },
            { title: 'Compare', body: 'Other products on the same shelf are ranked, keeping only those within this week’s remaining budget.' },
            { title: 'Decide', tool: 'Recommendation engine I built', body: 'A fixed order of rules picks one outcome, from skipping a duplicate to suggesting a repair or a longer-lasting swap.' },
          ]}
        />
      </Section>

      <Section id="engine" kicker="Recommendation engine" title="Change your situation and watch the rule change" className="border-t border-border bg-ivory" lead="The same rules as the live site. Pick a product, move the budget or say whether you already own one, and the highlighted rule is the one that fired.">
        <LeafEngine />
        <p className="t-small mt-8 text-muted-foreground">Generic products with sample scores. On the live site, only Apple’s +6 came from our research; the rest are placeholders.</p>
      </Section>

      <Section id="build" kicker="Implementation" title="What I built">
        <Metrics className="mb-14" rows={[['6', 'products on the demo shelves'], ['6', 'ordered decision rules'], ['3D', 'glasses with an in-lens view'], ['29', 'sources cited by the team']]} />
        <Points
          items={[
            ['Interactive site', 'A single-page site in HTML, CSS and JavaScript that walks a visitor from concept to the scoring lab, hosted on Netlify.'],
            ['3D glasses demo', 'Glasses modeled procedurally with Three.js. You can rotate them or wear them and see the shelf through the lens.'],
            ['Recommendation engine', 'Deterministic rules consider what you own, repair cost, evidence, budget and rank, and always explain the result.'],
            ['Shelf and guided tour', 'An SVG store with clickable products and a phone companion, plus an automatic tour that plays through four situations.'],
            ['Scoring playground', 'Visitors can change ratings, warranty and scores and see every recommendation update at once.'],
            ['Proposal writing', 'I wrote the first proposal draft, including the tree that grows or wilts with your choices.'],
          ]}
        />
        <p className="t-body mt-12 max-w-[46rem] border-l-2 border-[color:var(--signal)] pl-4 text-muted-foreground">
          <span className="text-foreground">No AI guessing.</span> We deliberately used open rules so the same product always gets the same score,
          and the shopper can see why.
        </p>
      </Section>

      <Section id="demo" kicker="Live prototype" title="Try the full site" className="border-t border-border bg-secondary/60" lead={<a href={SITE} target="_blank" rel="noreferrer" className="link text-foreground">Open dte8.netlify.app ↗</a>}>
        <iframe title="Designed to Expire live site" src={SITE} loading="lazy" className="h-[min(88vh,860px)] w-full border border-border bg-white" />
        <p className="t-small mt-4 max-w-[46rem] text-muted-foreground">
          Designed with Sofia Ossa (scoring, data, videos), Maya Ruddick (project lead) and Valerie Gomez (app design and branding).
          A student prototype, not affiliated with any eyewear or product brand.
        </p>
      </Section>
      <NextCase slug={SLUG} />
    </article>
  )
}
