import { Crumb, Depth, Fig, NextCase, Prose, Row } from '@/components/case/kit'
import { TypoToy } from '@/components/figures/typo-toy'
import { getEntry } from '@/content/work-index'

const SLUG = 'health-text-robustness'

export function HealthTextStudy() {
  const e = getEntry(SLUG)
  return (
    <article>
      <header className="wrap pb-14 pt-8 lg:pt-14">
        <Crumb slug={SLUG} />
        <h1 className="t-1 rise mt-8 max-w-[15em] !text-[clamp(2.5rem,5.2vw,5.6rem)]">{e.question}</h1>
      </header>
      <section id="demo" className="scroll-mt-20 border-y border-border bg-ivory">
        <div className="wrap py-14 lg:px-[12vw] lg:py-20">
          <TypoToy />
          <p className="t-small mt-6 text-muted-foreground">
            An invented sentence, to show the kind of noise I added. You can still read it. The models could not always.
          </p>
        </div>
      </section>
      <Row title="Three models, the same messy text">
        <Prose lead>
          <p>
            I trained TF-IDF with logistic regression, a bidirectional LSTM and DistilBERT to match symptom descriptions to one
            of ten diagnoses. Then I gave each of them the same test set with synonyms, typos and missing words.
          </p>
        </Prose>
      </Row>
      <section className="wrap grid gap-10 pb-16 lg:grid-cols-12 lg:pb-24">
        <Fig src="/projects/health-text/f1_across_perturbations.png" alt="Macro F1 for three models on clean text, synonyms, typos and dropped words" w={3000} h={1800} className="lg:col-span-8">
          Macro F1, which weighs rare diagnoses the same as common ones. Green is typos.
        </Fig>
        <div className="grid content-start gap-10 lg:col-span-4">
          {[
            ['DistilBERT', '0.86', '0.44', 'Macro F1, clean then with typos'],
            ['TF-IDF', '0.97', '0.79', 'Accuracy, clean then with typos'],
          ].map(([n, a, b, l]) => (
            <div key={n} className="border-t border-foreground/60 pt-3">
              <p className="font-medium">{n}</p>
              <p className="mt-1 font-display text-[3.2rem] font-light leading-none tracking-[-0.04em]">
                {a} <span className="text-copper">→ {b}</span>
              </p>
              <p className="t-small mt-2 text-muted-foreground">{l}</p>
            </div>
          ))}
          <p className="t-small text-muted-foreground">The two rows use different metrics, so compare each with itself.</p>
        </div>
      </section>
      <Row title="What it says, and doesn’t">
        <Prose>
          <p>
            Typos hurt the larger model most. A model that wins on clean text can still be the wrong choice for people typing
            on a phone while unwell.
          </p>
          <p>
            This was a public dataset and ten common labels. It is a comparison of methods, not a clinical tool.
          </p>
        </Prose>
        <div className="mt-8">
          <Depth title="Data and setup">
            <p>gretelai/symptom_to_diagnosis, limited to the ten most frequent diagnoses. Same splits and same noise settings for every model.</p>
          </Depth>
          <Depth title="Why the LSTM struggled">
            <p>It had too little labeled text to learn from, and trailed the others even on clean input.</p>
          </Depth>
        </div>
        <a href="https://github.com/ishikanahar/health-text-robustness" target="_blank" rel="noreferrer" className="link mt-8">Code on GitHub</a>
      </Row>
      <NextCase slug={SLUG} />
    </article>
  )
}
