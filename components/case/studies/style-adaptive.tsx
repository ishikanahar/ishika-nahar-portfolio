import { Crumb, Depth, NextCase, Prose, Row } from '@/components/case/kit'
import { getEntry } from '@/content/work-index'

const SLUG = 'style-adaptive-extraction'
const NOTES = [
  ['Terse', 'Stg III CRC, s/p FOLFOX ×6. Tol well. Cont.'],
  ['Narrative', 'She came in with her daughter today and tells me the last cycle was easier than the one before.'],
  ['Hedged', 'Findings may represent progression, although post-treatment change cannot be excluded.'],
] as const

export function StyleStudy() {
  const e = getEntry(SLUG)
  return (
    <article>
      <header className="wrap grid gap-10 pb-16 pt-8 lg:grid-cols-12 lg:pb-24 lg:pt-14">
        <div className="lg:col-span-12"><Crumb slug={SLUG} /></div>
        <h1 className="t-1 rise !text-[clamp(2.6rem,5.4vw,5.8rem)] lg:col-span-7">{e.question}</h1>
        <div className="lg:col-span-5 lg:pt-3">
          {NOTES.map(([k, t], i) => (
            <blockquote key={k} className="border-t border-border py-5" style={{ paddingLeft: `${i * 1.4}rem` }}>
              <p className={i === 0 ? 'font-mono text-[1.02rem]' : 'font-display text-[1.3rem] leading-snug'}>{t}</p>
              <footer className="t-small mt-2 text-muted-foreground">{k}</footer>
            </blockquote>
          ))}
          <p className="t-small text-muted-foreground">Invented notes.</p>
        </div>
      </header>
      <section id="demo" className="scroll-mt-20 bg-secondary">
        <div className="wrap py-16 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="t-1 max-w-[12em]">Pick a writing style, compare the two prompts</h2>
            <a href="/projects/style-adaptive/index.html" target="_blank" rel="noreferrer" className="link">Open full screen</a>
          </div>
          <iframe title="Style-adaptive extraction demo" src="/projects/style-adaptive/index.html" loading="lazy" className="mt-9 h-[min(86vh,860px)] w-full bg-white" />
        </div>
      </section>
      <Row title="The idea">
        <Prose lead>
          <p>
            Work out how the note is written before trying to read it, then choose a prompt made for that style. A generic
            prompt can miss a hedge and return a confident diagnosis.
          </p>
        </Prose>
        <div className="mt-9">
          <Depth title="What this is">
            <p>A prototype to make the idea easy to discuss. The notes are synthetic, and the results and scores are scripted. I have not measured the effect with a real model.</p>
          </Depth>
          <Depth title="What a real test would need">
            <p>De-identified notes from many writers, fields labeled by people, and a comparison on writers the system hasn’t seen.</p>
          </Depth>
        </div>
      </Row>
      <NextCase slug={SLUG} />
    </article>
  )
}
