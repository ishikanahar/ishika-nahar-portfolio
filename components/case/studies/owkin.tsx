import { Band, Crumb, Depth, Facts, Fig, NextCase, Outline, Prose, Row, Section, Stack } from '@/components/case/kit'
import { KSCOPE_SRC, KScopeBattery, KScopeDashboard } from '@/components/figures/kscope-flow'
import { owkin } from '@/data/projects/owkin'
import { getEntry } from '@/content/work-index'

const SLUG = 'owkin-foundation-model-evaluation'

const FLOW: [string, string][] = [
  ['An AI writes a report', 'A simulated pathology assistant describes the tissue in plain prose.'],
  ['Split into claims', 'The prose is broken into single claims, each tied to a tissue concept.'],
  ['Intervene inside the model', 'A frozen pathology encoder is edited to test whether each concept is really used.'],
  ['Return an evidence card', 'Every claim gets a verdict, its scores and the reasoning trace.'],
]

export function OwkinStudy() {
  const e = getEntry(SLUG)
  return (
    <article>
      <header className="wrap pb-10 pt-8 lg:pb-14 lg:pt-14">
        <Crumb slug={SLUG} />
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="t-1 rise !text-[clamp(2.6rem,5.4vw,5.8rem)] lg:col-span-8">{e.question}</h1>
          <p className="t-lead lg:col-span-4">
            K-Scope checks an AI’s description of a tissue sample claim by claim, asking whether the model underneath truly relies on the tissue it names.
          </p>
        </div>
        <Facts
          className="mt-10"
          rows={[
            ['Result', <span key="r" className="text-[color:var(--signal-ink)]">First place, Owkin hackathon</span>],
            ['When', 'July 2026, San Francisco'],
            ['Team', 'Ben Moskowitz, Sophia Zhou, Eddie Bae and me'],
            ['Data', '5,400 public colorectal tiles, nine tissue classes'],
          ]}
        />
        <Stack slug={SLUG} className="mt-8" />
      </header>

      <Outline items={[['demo', 'Dashboard'], ['how', 'How it works'], ['certify', 'The tests'], ['who', 'My part'], ['video', 'Video']]} />

      <section id="demo" className="scroll-mt-20 bg-ivory">
        <div className="wrap py-12 lg:py-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="t-mono uppercase text-[color:var(--signal-ink)]">The interface I started</p>
              <h2 className="t-2 mt-2">Try the K-Scope evidence cockpit</h2>
            </div>
            <a href={KSCOPE_SRC} target="_blank" rel="noreferrer" className="link">Open full screen ↗</a>
          </div>
          <KScopeDashboard tall />
          <p className="t-small mt-3 max-w-[50rem] text-muted-foreground">
            The team’s dashboard replaying a recorded run on Phikon-v2. Use the arrows to move between claims and the sidebar to switch views.
            Views that need the live GPU server are left out of this copy.
          </p>
        </div>
      </section>

      <Section id="how" kicker="How it works" title="From one paragraph to seven verdicts" lead="We stood in for Owkin’s pathology assistant with Claude. The tissue claims it makes are then tested against a real foundation model’s internal representations.">
        <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {FLOW.map(([t, d], i) => (
            <li key={t} className="border-t-2 border-[color:var(--signal)] pt-3">
              <p className="t-mono text-[color:var(--signal-ink)]">0{i + 1}</p>
              <h3 className="t-3 mt-1">{t}</h3>
              <p className="t-body mt-2 text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 grid gap-8 border border-border bg-card p-6 lg:grid-cols-2 lg:p-8">
          <div>
            <p className="t-mono text-muted-foreground">Example answer from the recorded card</p>
            <p className="mt-3 font-display text-[1.35rem] leading-snug">“Tumor epithelium with a brisk peritumoral lymphocytic infiltrate, desmoplastic stroma, scattered necrotic debris and extracellular mucin…”</p>
          </div>
          <div className="min-w-0">
            <p className="t-mono text-muted-foreground">One claim, as the card returns it</p>
            <pre className="mt-3 overflow-x-auto bg-abyss p-4 font-mono text-[0.74rem] leading-relaxed text-mint">{`{
  "claim": "Tumor epithelium",
  "contrast": "TUM vs NORM",
  "verdict": "GROUNDED",
  "scores": { "necessity": 0.458,
              "sufficiency": 0.51,
              "specificity": 0.8 }
}`}</pre>
          </div>
        </div>
      </Section>

      <Band id="certify">
        <Section kicker="The battery" title="Present is not the same as used" lead="Finding a concept inside a model is easy to over-read. Each test is an intervention, and each intervention is compared with a random one of the same size.">
          <KScopeBattery />
        </Section>
      </Band>

      <section className="wrap grid items-start gap-10 py-16 lg:grid-cols-12 lg:py-24">
        <Fig src="/projects/owkin/FIG4_spatial_decomposition.png" alt="Four tumor tiles with maps of dominant features and immune activation" w={1584} h={1224} className="lg:col-span-7">
          Team figure. The same tumor label, broken into regions. The two tiles on the left contain immune activity, the two on the right do not.
        </Fig>
        <Fig src="/projects/owkin/FIG3_where_does_it_go.png" alt="Predicted tissue class as tumor features are removed. Removing 160 tumor features shifts predictions more than removing 160 random features." w={1221} h={545} className="lg:col-span-5" imgClass="bg-white p-2">
          Team figure. Removing 160 tumor features moves the model off “tumor” much further than removing 160 random ones.
        </Fig>
      </section>

      <Section id="who" kicker="Contributions" title="Who did what" className="border-t border-border">
        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="t-3 border-b border-foreground/60 pb-3">I worked on</h3>
            <ul>
              {[
                'The first evidence-card prototype with Case, Proof and Verdict views, built to the same JSON shape the backend returns so it could be shown without a live GPU',
                'Handling the case where an answer has no testable claims, so the demo fails clearly',
                'Framing the evaluation as a workflow with a result you can read',
              ].map((x) => <li key={x} className="t-body border-b border-border py-3.5">{x}</li>)}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <h3 className="t-3 border-b border-foreground/60 pb-3">The team built</h3>
            <ul>
              {[...owkin.teamBuilt, 'The later dashboard views for inference, evidence and auto-research'].map((x) => <li key={x} className="t-body border-b border-border py-3.5 text-muted-foreground">{x}</li>)}
            </ul>
          </div>
          <Fig src="/projects/owkin/team-hackathon-win.png" alt="The K-Scope team celebrating at the hackathon" w={768} h={1024} className="max-w-sm lg:col-span-4">
            The four of us, just after.
          </Fig>
        </div>
      </Section>

      <section id="video" className="wrap scroll-mt-20 border-t border-border py-16 lg:py-24">
        <h2 className="t-2">The demo we gave</h2>
        <video controls preload="none" playsInline poster="/projects/owkin/FIG1_tile_decomposition.png" className="mt-7 aspect-video w-full bg-ink object-contain" aria-label="Recorded K-Scope demo">
          <source src="/projects/owkin/demo.mp4" type="video/mp4" />
        </video>
        <p className="t-small mt-3 text-muted-foreground">Recorded walkthrough of K-Scope. It’s a large file and loads only when you press play.</p>
      </section>

      <Row title="How far to trust it">
        <Prose>
          <p>
            The card describes what happens inside a model. It does not establish biology, and it says nothing about whole
            slides or patients. Some evidence is thinner than the verdict suggests: necessity for normal mucosa was only 0.05.
          </p>
        </Prose>
        <div className="mt-8">
          <Depth title="Confounds we could not test">
            <p>The tiles come from a single public source, so we could not check whether the result survives a change of hospital or scanner. The card marks this as unchecked.</p>
          </Depth>
          <Depth title="A run where claims were declined">
            <p>In another recorded end-to-end run, 12 claims came out of one answer: 3 were grounded, 2 were capped because their axis overlapped with staining intensity, and 7 were declined because the encoder had no labels to test them.</p>
          </Depth>
          <Depth title="Models and method">
            <p>Phikon-v2 and H-optimus-0, frozen. Linear probes on embeddings, targeted ablation, matched-random controls and a specificity test, exposed as MCP tools and returned as a structured card.</p>
          </Depth>
        </div>
        <a href={owkin.github} target="_blank" rel="noreferrer" className="link mt-8">
          K-Scope on GitHub
        </a>
      </Row>
      <NextCase slug={SLUG} />
    </article>
  )
}
