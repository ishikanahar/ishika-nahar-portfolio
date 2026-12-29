import { Crumb, Depth, Figure, NextCase, Prose, Section, Stack } from '@/components/case/kit'
import { DecoderFlow } from '@/components/home/research-figures'
import { DecoderPanels, FoldChart } from '@/components/figures/decoder-panels'
import { RasterFigure } from '@/components/figures/raster-figure'
import { ShuffleTest } from '@/components/figures/shuffle-test'
import { getEntry } from '@/content/work-index'

const SLUG = 'neural-decoder-steinmetz'

export function DecoderStudy() {
  const e = getEntry(SLUG)
  return (
    <article data-tone="dark" className="-mt-[4.5rem] bg-background pt-[4.5rem] text-foreground">
      <header>
        <div className="wrap pt-8 lg:pt-14">
          <Crumb slug={SLUG} />
        </div>
        <div className="relative mt-8">
          <RasterFigure className="h-[52svh] w-full opacity-80 lg:h-[64svh]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b2b24_0%,rgb(11_43_36/0.86)_34%,transparent_64%)]" />
          <div className="wrap absolute inset-0 flex items-center">
            <h1 className="t-hero rise max-w-[6.6em] !text-[clamp(2.8rem,6.4vw,6.9rem)]">{e.question}</h1>
          </div>
        </div>
        <p className="wrap t-small mt-3 text-muted-foreground">Simulated spikes. The line marks the choice.</p>
      </header>

      <div className="wrap grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <Prose lead>
            <p>
              Give a model nothing but how much each neuron fired, and ask which way the animal chose. If it does better than
              chance, the choice left a trace in the activity.
            </p>
            <p>
              The hard part is “better than chance.” With this many neurons, a model can find patterns in noise. I worked on this
              with my BIPN 162 group, then repeated the approach on my own with a second dataset, checking both against scrambled labels.
            </p>
          </Prose>
          <Stack slug={SLUG} className="mt-8" />
        </div>
      </div>

      <Section kicker="Pipeline" title="From a wheel turn to a prediction" className="border-t border-border">
        <DecoderFlow />
        <p className="t-small mt-6 text-muted-foreground">The matrix graphic uses illustrative values.</p>
      </Section>

      <section id="demo" className="scroll-mt-16 border-y border-border">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <h2 className="t-1 !text-[clamp(2.1rem,3.5vw,3.6rem)]">Break the labels. See what’s left.</h2>
            <p className="t-body mt-5 text-muted-foreground">
              This runs a small decoder in your browser on simulated neurons. Each shuffle scrambles which trial was which
              choice, retrains, and scores it again. Whatever accuracy survives was never about the choice.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ShuffleTest />
          </div>
        </div>
      </section>

      <section className="wrap py-16 lg:py-28">
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="t-body text-[color:var(--signal-ink)]">First study, BIPN 162 group project</p>
            <h2 className="t-1 mt-2">Across the whole brain</h2>
            <div className="mt-6 space-y-4 text-muted-foreground">
              <p className="t-body">
                A course group project using recordings derived from the International Brain Laboratory’s Brain Wide Map: 569
                trials, 1,557 neurons and about 61 million spikes. Logistic regression on spike counts, trained on 70% of
                trials and scored on the rest.
              </p>
              <p className="t-body">
                Across 200 shuffles, none reached the real score. PCA was used only to look at the data, not to decode it.
              </p>
            </div>
          </div>
          <div className="grid content-start gap-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            <Figure value="71.3%">accuracy on held-out trials</Figure>
            <Figure value="47.2%">average accuracy with the labels shuffled, 200 times</Figure>
            <Figure value="75.2%">accuracy in five-fold cross-validation, ± 3.9 points</Figure>
            <Figure value="1,557">neurons. The extract does not say which regions they came from.</Figure>
          </div>
        </div>
      </section>

      <div className="wrap pb-16 lg:pb-24"><div className="max-w-[48rem]"><FoldChart /></div></div>

      <section className="border-t border-border">
        <div className="wrap grid gap-x-10 gap-y-12 py-16 lg:grid-cols-12 lg:py-28">
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-7"><DecoderPanels /></div>
          <div className="order-1 lg:order-2 lg:col-span-4 lg:col-start-9">
            <p className="t-body text-[color:var(--signal-ink)]">Second study, independent</p>
            <h2 className="t-1 mt-2">One mouse, 300 milliseconds</h2>
            <p className="t-body mt-6 text-muted-foreground">
              A separate analysis of one session from Steinmetz et al. (2019), DANDI 000017. It has 778 neurons and only 174
              trials, so PCA comes first and an L2-regularized logistic regression reads the result.
            </p>
            <dl className="mt-7">
              {[
                ['ROC-AUC', '0.884 ± 0.025'],
                ['Accuracy', '0.799 ± 0.039'],
                ['Shuffled ROC-AUC', 'about 0.505'],
                ['Components needed', 'about 11'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-t border-border py-3">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <a href="https://github.com/ishikanahar/neural-decoder-steinmetz" target="_blank" rel="noreferrer" className="link mt-6">
              Code on GitHub
            </a>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-x-10 gap-y-8 pb-20 lg:grid-cols-12 lg:pb-28">
        <h2 className="t-2 lg:col-span-4">What this does not show</h2>
        <div className="lg:col-span-7 lg:col-start-6">
          <Depth title="That these neurons make the decision">
            <p>Being able to read a choice from activity does not mean the activity caused it.</p>
          </Depth>
          <Depth title="That the two scores can be compared">
            <p>
              The datasets, time windows and metrics are different. ROC-AUC measures ranking and accuracy counts right
              answers, so 0.884 is not “better than” 71.3%.
            </p>
          </Depth>
          <Depth title="That it holds for another animal">
            <p>The second study uses a single session from one mouse. Generalizing would need more sessions and more animals.</p>
          </Depth>
        </div>
      </section>
      <NextCase slug={SLUG} />
    </article>
  )
}
