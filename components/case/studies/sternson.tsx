import { Band, Crumb, Depth, Facts, Fig, Figure, NextCase, Prose, Row } from '@/components/case/kit'
import { PosePair } from '@/components/figures/pose-pair'
import { ExplorerLazy } from '@/components/projects/sternson/ExplorerLazy'
import { sternson } from '@/data/projects/sternson'
import { getEntry } from '@/content/work-index'

const SLUG = 'sternson-behavioral-ml'
const P = '/projects/sternson'

export function SternsonStudy() {
  const e = getEntry(SLUG)
  return (
    <article>
      <header className="grid lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1fr_1.12fr]">
        <div className="flex flex-col justify-between gap-12 px-[clamp(1.25rem,4.4vw,4.5rem)] pb-12 pt-8 lg:pt-14">
          <Crumb slug={SLUG} />
          <div>
            <h1 className="t-1 rise !text-[clamp(2.5rem,4.7vw,5rem)]">{e.question}</h1>
            <p className="t-lead mt-6 max-w-[34rem]">
              One mouse knows where the food is. The other can learn by watching. The lab had hours of video of the two of
              them, and needed to know exactly when the watching happened.
            </p>
          </div>
        </div>
        <figure className="flex flex-col bg-ink text-porcelain">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${P}/labeled-frame.webp`} alt="Frame of arena video with body landmarks marked on two mice" width={610} height={468} className="min-h-0 w-full flex-1 object-cover" />
          <figcaption className="t-small px-5 py-3.5 opacity-80">A real frame from labeling, landmarks marked by hand.</figcaption>
        </figure>
      </header>

      <div className="wrap grid gap-10 py-16 sm:grid-cols-3 lg:py-20">
        <Figure value="8,200">frames labeled, in batches of 3,600, 3,600 and 1,000</Figure>
        <Figure value="4">landmarks on each of two animals: nose, both ears, tail base</Figure>
        <Figure value="0.85">mean ROC-AUC in five-fold cross-validation across frames. Neighboring frames are highly correlated, so this can overstate performance on new recordings</Figure>
      </div>

      <Row title="From pixels to a claim about behavior" aside="A pose model finds where a nose is. It does not know what the mouse is doing. That takes a second model and human labels.">
        <figure>
          <PosePair />
          <figcaption className="t-small mt-5 text-muted-foreground">
            Synthetic trajectories. Drag through time: when the observer turns toward the demonstrator, the facing angle
            drops.
          </figcaption>
        </figure>
        <ol className="mt-12">
          {[
            ['Label', 'I marked four landmarks per mouse, starting with clear frames and moving to overlap, occlusion and odd postures.'],
            ['Track', 'A top-down SLEAP model finds each animal, crops it, then places the landmarks inside the crop.'],
            ['Measure', 'Coordinates become velocity, nose-to-nose distance, head direction, angular velocity and distance to the reward.'],
            ['Classify', 'XGBoost learns observation from those features, using intervals people had annotated and corrected.'],
            ['Correct', 'Misses go back to a person, and the hard frames go back into training.'],
          ].map(([a, b]) => (
            <li key={a} className="grid gap-x-8 gap-y-1 border-t border-border py-4 sm:grid-cols-[9rem_1fr]">
              <span className="t-3">{a}</span>
              <span className="t-body text-muted-foreground">{b}</span>
            </li>
          ))}
        </ol>
      </Row>

      <Band id="demo">
        <div className="wrap py-16 lg:py-24">
          <h2 className="t-1 max-w-[13em]">Try it yourself. When is the observer observing?</h2>
          <p className="t-lead mb-10 mt-4 max-w-[40rem] text-muted-foreground">
            Play the clip, mark an interval on a track, then compare yours with the corrected annotation.
          </p>
          <ExplorerLazy />
        </div>
      </Band>

      <section className="wrap py-16 lg:py-24">
        <h2 className="t-1 max-w-[14em]">A good score still hides the bad moments.</h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <Fig src={`${P}/label-correction-comparison.png`} alt="Original labels, corrected labels, and the differences between them over 3,500 frames" w={2048} h={1224} className="lg:col-span-8">
            Original intervals, my corrections, and where they differ. Reading these timelines showed which misses came from
            occlusion and which from a bout broken in two.
          </Fig>
          <Fig src={`${P}/roc-fold1.png`} alt="ROC curve for fold 1 with area 0.85" w={640} h={480} className="lg:col-span-4 lg:pt-24">
            One of the five folds. ROC-AUC measures ranking, not accuracy: 0.5 is chance, 1.0 is perfect.
          </Fig>
        </div>
      </section>

      <section className="wrap grid items-center gap-10 pb-16 lg:grid-cols-12 lg:pb-24">
        <div className="space-y-5 lg:col-span-4">
          <h2 className="t-2">The tool people used to check the model</h2>
          <p className="t-body">
            A CSV of predictions is hard to argue with. A video with the prediction drawn underneath it is easy. I helped
            build a PyQt editor that puts the two side by side, with head direction and angular velocity on the same clock.
          </p>
        </div>
        <Fig src={`${P}/pyqt-orientation-editor.png`} alt="Desktop review tool with arena video above annotation tracks and feature traces" w={1024} h={643} className="lg:col-span-7 lg:col-start-6">
          The review tool, showing demonstrator episodes in red and observer episodes in blue.
        </Fig>
      </section>

      <Row title="My part">
        <Facts
          className="lg:!grid-cols-2"
          rows={[
            ['Role', 'Undergraduate Research Assistant'],
            ['When', '2025 to 2026'],
            ['Where', 'Sternson Lab, UC San Diego'],
            ['Presented', 'Analyses contributed to work shown at SfN 2025'],
          ]}
        />
        <div className="mt-9">
          <Prose>
            <p>
              This was part of a larger lab project, and I did not design the experiment. I labeled and corrected the
              frames, iterated on the pose models, engineered the features, trained and evaluated the classifier, and
              worked on the review tools.
            </p>
            <p>{sternson.learned}</p>
          </Prose>
        </div>
      </Row>

      <Row title="Limits">
        <Prose>
          <p>
            Tracking gets worse when one mouse covers the other, and identities can swap. Corrected labels are still human
            judgments. Neighboring frames are similar, so frame-level scores can look better than performance on new
            animals. And a feature that predicts a behavior does not explain it.
          </p>
        </Prose>
      </Row>

      <Row title="Technical notes" aside="For anyone who wants the details of each step.">
        {sternson.concepts.map((c) => (
          <Depth key={c.id} title={c.name}>
            <p>{c.definition}</p>
            <p>{c.howUsed}</p>
            <p>{c.limitation}</p>
          </Depth>
        ))}
      </Row>
      <NextCase slug={SLUG} />
    </article>
  )
}
