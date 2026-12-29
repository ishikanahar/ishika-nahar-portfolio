import Link from 'next/link'
import { DecoderReveal } from './decoder-reveal'
import { DemoLink } from './demo-link'
import { DecoderFlow, RangelFigure } from './research-figures'

export function ChapterMark({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="t-mono uppercase text-muted-foreground">
      <span className="text-[color:var(--signal-ink)]">{n}</span> / {children}
    </p>
  )
}

/* ------------------------------------------------------------------ */

export function RangelScene() {
  return (
    <section id="research" data-scene="rangel" className="relative lg:h-[185vh]">
      <div data-brain className="absolute inset-x-0 top-0 h-[33svh] lg:hidden" aria-hidden="true" />
      <div className="scene-hold flex items-center">
        <div className="wrap grid gap-10 pb-24 pt-[36svh] lg:grid-cols-12 lg:pb-0 lg:pt-16">
          <div className="lg:col-span-7 lg:col-start-6">
            <ChapterMark n="02">Research · Rangel Lab</ChapterMark>
            <h2 className="t-1 mt-3 lg:max-w-[14em] lg:!text-[clamp(2.1rem,min(3.5vw,6vh),3.6rem)]">What happens in the brain of an animal receiving help?</h2>
            <p className="t-lead mt-3.5 max-w-[44rem] lg:text-[1.02rem]">
              Most helping studies record from the helper. My honors thesis with Dr.&nbsp;Lara Rangel studies the rat being
              helped, and how neural activity in its affective and interoceptive regions tracks its behavior.
            </p>

            <RangelFigure />

            <div className="mt-4 flex flex-wrap items-baseline gap-x-8 gap-y-3">
              <p className="t-small max-w-[30rem]">
                <strong className="font-semibold">Fall 2026 thesis.</strong> I wrote the research design: the behavioral-state
                vocabulary, the synchronization plan and two testable aims.
              </p>
              <Link href="/work/rangel-prosocial-aid" className="link">
                Read the research design
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

export function SternsonScene() {
  return (
    <section data-scene="sternson" className="relative lg:h-[185vh]">
      <div className="scene-hold flex items-center">
        <div className="wrap grid items-center gap-10 py-24 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-5">
            <h2 className="t-1">Can a machine recognize when one mouse is observing another?</h2>
            <p className="t-lead mt-5">
              In the Sternson Lab I turned video of two interacting mice into data: labeled body landmarks, tracked
              poses, features for distance and facing direction, and a classifier for social observation that people
              could check and correct.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-5">
              {[
                ['8,200', 'labeled training frames'],
                ['4', 'landmarks tracked per mouse'],
                ['0.85', 'mean ROC-AUC, five-fold cross-validation'],
              ].map(([v, l]) => (
                <div key={l} className="flex flex-col-reverse justify-end">
                  <dt className="t-small mt-1.5 text-muted-foreground">{l}</dt>
                  <dd className="font-display text-[clamp(2.1rem,3.4vw,3.4rem)] font-light leading-none tracking-[-0.03em]">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <Link href="/work/sternson-behavioral-ml" className="link">
                See how it was built
              </Link>
              <DemoLink demo="sternson">Label a clip yourself</DemoLink>
            </div>
          </div>

          <figure className="lg:col-span-7 lg:pl-6">
            <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-auto lg:h-[66vh]">
              <div data-anchor="arena" className="absolute inset-0" />
              {/* arena corners */}
              {['left-0 top-0 border-l border-t', 'right-0 top-0 border-r border-t', 'bottom-0 left-0 border-b border-l', 'bottom-0 right-0 border-b border-r'].map(
                (c) => (
                  <span key={c} className={`absolute size-6 border-foreground/60 ${c}`} aria-hidden="true" />
                ),
              )}
              <p className="t-mono absolute left-4 top-3 flex items-center gap-2 text-copper-deep">
                <span className="size-2 rounded-full bg-copper" /> demonstrator
              </p>
              <p className="t-mono absolute right-4 top-3 flex items-center gap-2 text-primary">
                observer <span className="size-2 rounded-full bg-emerald" />
              </p>
            </div>
            <figcaption className="t-small mt-4 text-muted-foreground">
              Fig. 2. Nose, both ears and tail base on two animals, with the distance between them. Synthetic
              trajectories.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

export function DecodingScene() {
  return (
    <section data-scene="decoding" className="relative lg:h-[195vh]">
      <div className="scene-hold flex items-center">
        <div className="wrap grid items-center gap-10 py-24 lg:grid-cols-12 lg:gap-14 lg:py-16">
          <figure className="order-2 lg:order-1 lg:col-span-7">
            <DecoderFlow home />
            <figcaption className="t-small mt-3 text-muted-foreground">
              Fig. 3. My BIPN 162 decoding pipeline. Spikes are simulated to show the shape of the data.
            </figcaption>
          </figure>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <h2 className="t-1 lg:!text-[clamp(2.3rem,min(4.9vw,7.4vh),5rem)]">Can neural activity predict a decision?</h2>
            <p className="t-lead mt-5 text-muted-foreground">
              In my BIPN 162 group project, a model saw only how often 1,557 neurons fired and had to predict the
              mouse&apos;s choice. The recordings are derived from the International Brain Laboratory&apos;s Brain Wide Map.
            </p>
            <DecoderReveal />
            <Link href="/work/neural-decoder-steinmetz" className="link mt-7">
              Open the decoding study
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
