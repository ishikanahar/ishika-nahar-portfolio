import { Band, Crumb, Facts, Metrics, NextCase, Outline, Points, Prose, Row, Section, Stack } from '@/components/case/kit'
import { AidExplorer } from '@/components/figures/aid-task'
import { RangelMethods, SpikeSortSketch } from '@/components/figures/rangel-methods'
import { RecipientTimeline } from '@/components/figures/recipient-timeline'
import { getEntry } from '@/content/work-index'

const SLUG = 'rangel-prosocial-aid'

const REGIONS = [
  {
    id: 'ACC', name: 'Anterior cingulate cortex',
    role: 'Affect, pain and behavioral control. Rat ACC neurons respond both to pain the animal feels and to pain it watches another animal feel (Carrillo et al., 2019).',
    ask: 'How the ACC behaves when the rat is both under restraint itself and receiving signals from its partner.',
  },
  {
    id: 'BLA', name: 'Basolateral amygdala',
    role: 'Associative learning and emotional salience. It receives ACC input during observational fear learning (Allsop et al., 2018) and connects to the accumbens.',
    ask: 'How BLA activity shifts during restraint, during contact with the partner and on either side of release.',
  },
  {
    id: 'NAcSh', name: 'Nucleus accumbens shell',
    role: 'Reward and motivation, including social reward (Dölen et al., 2013). Accumbens activity has been tied to helping in rats (Ben-Ami Bartal et al., 2021).',
    ask: 'What happens in the shell around social contact and at release, keeping in mind that core and shell differ.',
  },
  {
    id: 'INS', name: 'Insular cortex',
    role: 'Interoception, the brain’s read of the body’s internal state. Insula shapes how rats approach stressed conspecifics (Rogers-Carter et al., 2018).',
    ask: 'Whether insular oscillations track the recipient’s state, judged alongside the other regions.',
  },
]

const STATES: [string, string, string, string][] = [
  ['Self-grooming', 'Grooming directed toward its own body', 'Restraint', 'Interval'],
  ['Social sniffing', 'Directed investigation of the partner, including through openings in the restrainer', 'Restraint', 'Interval'],
  ['Freezing', 'Sustained immobility apart from breathing', 'Restraint', 'Interval'],
  ['Orienting', 'Head or body turned toward the partner', 'Restraint', 'Interval'],
  ['Partner approach', 'The outside rat moves toward the restrainer', 'Restraint', 'Interval'],
  ['Lever press', 'The outside rat operates the lever', 'Release', 'Point'],
  ['Door opening', 'The enclosure opens', 'Release', 'Point'],
  ['Exit', 'The recipient leaves the enclosure', 'Release', 'Point'],
  ['Giving allogrooming', 'Grooming directed toward the partner', 'After release', 'Interval'],
  ['Receiving allogrooming', 'Being groomed by the partner', 'After release', 'Interval'],
  ['Vocalizations', 'Identifiable vocal events, if synchronized audio exists', 'Any', 'Point'],
]

const TIMELINE: [string, string, string, boolean][] = [
  ['December 2026', 'Set up', 'Finish the literature review, list available recordings and candidate regions, learn the lab’s MATLAB tools and draft scoring criteria.', true],
  ['January 2027', 'Pilot dataset', 'Begin annotation, check recording quality, establish synchronization and build the preprocessing workflow on a pilot subset.', true],
  ['February 2027', 'Spectra', 'Characterize the spectra, pick candidate oscillatory features and implement time-frequency and event-aligned analysis.', true],
  ['March 2027', 'Scale up', 'Extend Aim 1 across more recordings, run the statistical comparisons and build the first feature matrices.', true],
  ['April 2027', 'Decode', 'Explore the features, fit baseline decoders, compare alternatives and set up grouped validation.', false],
  ['May 2027', 'Interpret', 'Finish the primary analyses, test feature contributions and generalization, make figures and write the thesis.', false],
  ['June 2027', 'Present', 'Finalize the thesis, document the workflow, fold in committee feedback and give the honors presentation.', false],
]

const REFS = [
  ['Ben-Ami Bartal et al., 2011', 'Freely moving rats learn to open a restrainer holding another rat.'],
  ['Winokur et al., 2023', 'A lever-press version of the helping task, used to study social context.'],
  ['Wu et al., 2021', 'Neural population activity separates allogrooming from sniffing and self-grooming in mice.'],
  ['Mague et al., 2022', 'Machine learning on multiregion LFP finds distributed electrical patterns tied to social experience.'],
  ['Donoghue et al., 2020', 'Spectral power mixes true oscillations with an aperiodic background that should be modeled apart.'],
  ['Glaser et al., 2020', 'Which decoder works best depends on the data and the task, so models should be compared.'],
]

export function RangelStudy() {
  const e = getEntry(SLUG)
  return (
    <article>
      <header className="wrap pb-12 pt-8 lg:pb-16 lg:pt-14">
        <Crumb slug={SLUG} />
        <h1 className="t-hero rise mt-8 max-w-[11em] !text-[clamp(2.7rem,6.2vw,6.6rem)] !leading-[0.97]">{e.question}</h1>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <p className="t-lead lg:col-span-7">
            Interoceptive and affective circuit dynamics while receiving prosocial aid. My Cognitive Science Honors thesis
            in the Neural Crossroads Laboratory asks how neural oscillations in a restrained rat track its own behavior as a
            partner works to free it.
          </p>
          <Facts
            className="self-end lg:col-span-4 lg:col-start-9 lg:!grid-cols-2"
            rows={[['Advisor', 'Dr. Lara Rangel'], ['Mentor', 'Scott Kooiman'], ['Thesis', 'COGS honors, 2026–27'], ['Status', 'Proposal complete, data next']]}
          />
        </div>
        <Stack slug={SLUG} className="mt-10" />
        <p className="t-small mt-4 text-muted-foreground">Lab recordings are private research data, so there is no public repository for this project.</p>
      </header>

      <Outline items={[['demo', 'The task'], ['why', 'Rationale'], ['hypothesis', 'Aims'], ['regions', 'Circuitry'], ['states', 'Behaviors'], ['pipeline', 'Methods'], ['progress', 'Progress'], ['next', 'Plan for next quarter'], ['checks', 'Rigor']]} />

      <Section id="demo" kicker="Experimental paradigm" title="One rat inside, one outside" className="bg-ivory" lead="One rat sits in a restraining enclosure. A free partner can approach it and press a lever that opens the door. The lab has already recorded these sessions with video and electrophysiology, and I analyze them from the recipient’s side.">
        <AidExplorer />
        <div className="mt-12 grid gap-8 border-t border-foreground/40 pt-6 md:grid-cols-3">
          {[
            ['What is recorded', 'Local field potentials from several brain regions of the recipient, alongside video of both animals. The usable number of animals and sessions will be set after a first review.'],
            ['Why LFP', 'LFP reflects population activity, is available consistently across the recordings, and suits questions about oscillations within a region and coordination between regions.'],
            ['Why three stages', 'Being trapped, being freed and moving freely are very different situations. I compare behaviors within a stage before comparing across stages.'],
          ].map(([t, d]) => (
            <div key={t}>
              <h3 className="t-3">{t}</h3>
              <p className="t-body mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <p className="t-small mt-8 text-muted-foreground">Schematic illustration of the task.</p>
      </Section>

      <Row id="why" title="Why study the animal being helped?" aside="Most work in this paradigm records from the helper. I want the other half of the same social experience.">
        <Prose>
          <p>Rats will work to free a trapped partner, and whether they do depends on their social history. Research has followed the helper’s motivation and perception of distress. Far less describes what goes on in the brain of the one receiving that help.</p>
          <p>The recipient is far from passive. Inside the restrainer it grooms, freezes, turns toward its partner and sniffs through the openings. Once out, both rats groom each other. Those states give me concrete, observable events to line up against neural rhythms.</p>
          <p>I also want to read the relationship in reverse. Knowing that two states look different in the brain is one thing. Showing that a model can predict the state from the signal on a new day is a stronger test of how much information the signal holds.</p>
        </Prose>
        <dl className="mt-10 grid gap-6 sm:grid-cols-3">
          {[['The recipient', 'Neural activity of the animal being helped.'], ['Characterize, then decode', 'Descriptive differences followed by a predictive test.'], ['A reusable workflow', 'Code from annotation to model that could carry to other decoding problems.']].map(([t, d]) => (
            <div key={t} className="border-t-2 border-[color:var(--signal)] pt-3">
              <dt className="font-medium">{t}</dt>
              <dd className="t-small mt-1 text-muted-foreground">{d}</dd>
            </div>
          ))}
        </dl>
      </Row>

      <Band id="hypothesis">
        <div className="wrap py-20 lg:py-28">
          <p className="t-mono uppercase text-[color:var(--signal-ink)]">Hypothesis</p>
          <p className="t-2 mt-4 max-w-[40rem] lg:max-w-[52rem]">
            The amplitude, variability and timing of neural oscillations differ across the recipient’s behavioral states, and those
            features carry enough information to predict the state.
          </p>
          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
            {[
              ['Aim 1', 'Characterize', 'Compare local field potential spectra and event-aligned activity across states such as self-grooming and social sniffing, in each region the recordings support.', 'Power spectra, time-frequency maps, event-aligned measures and effect sizes across states and recordings.'],
              ['Aim 2', 'Decode', 'Test whether those neural features predict behavioral state on recording sessions the model has never seen, beyond what movement and proximity alone predict.', 'Held-out decoding scores against permutation chance, and a ranking of which regions and bands carry the information.'],
            ].map(([a, b, c, d]) => (
              <div key={a} className="border-t border-border pt-4">
                <p className="t-body text-[color:var(--signal-ink)]">{a}</p>
                <h3 className="t-1 mt-1 !text-[clamp(2rem,3vw,3rem)]">{b}</h3>
                <p className="t-lead mt-4 text-muted-foreground">{c}</p>
                <p className="t-small mt-5"><span className="t-mono mr-2 text-primary">Outputs</span>{d}</p>
              </div>
            ))}
          </div>
          <Metrics
            className="mt-16"
            rows={[['4', 'candidate brain regions'], ['11', 'candidate behaviors and events'], ['8–12 Hz', 'starting candidate frequency band'], ['Jun 2027', 'honors thesis presentation']]}
          />
        </div>
      </Band>

      <Section id="regions" kicker="Candidate circuitry" title="Four regions that connect feeling, reward and internal state" lead="I began focused on the insula. Feedback from Dr. Rangel and Scott pushed me to justify each region and study them as one network. The final set depends on recording coverage.">
        <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
          {REGIONS.map((r) => (
            <div key={r.id} className="grid gap-x-6 gap-y-2 border-t-2 border-[color:var(--signal)] pt-4 sm:grid-cols-[7rem_1fr]">
              <p className="font-display text-[2.2rem] font-light leading-none tracking-[-0.03em]">{r.id}</p>
              <div>
                <h3 className="font-medium">{r.name}</h3>
                <p className="t-body mt-1.5 text-muted-foreground">{r.role}</p>
                <p className="t-body mt-3"><span className="t-mono mr-2 text-primary">My question</span>{r.ask}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="states" kicker="Behavioral vocabulary" title="What the recipient does, and when" className="border-t border-border" lead="Self-grooming and social sniffing are the likeliest first pair. Both are frequent during restraint and easy to tell apart. The definitions will be sharpened on the pilot recordings.">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[42rem] text-left">
            <thead className="t-mono text-muted-foreground">
              <tr><th className="pb-2 font-normal">State or event</th><th className="pb-2 font-normal">Preliminary definition</th><th className="pb-2 font-normal">Stage</th><th className="pb-2 font-normal">Annotation</th></tr>
            </thead>
            <tbody>
              {STATES.map(([a, b, c, d]) => (
                <tr key={a} className="border-t border-border">
                  <th scope="row" className="py-3 pr-6 font-display text-xl font-normal">{a}</th>
                  <td className="t-body py-3 pr-6 text-muted-foreground">{b}</td>
                  <td className="t-small whitespace-nowrap py-3 pr-6 text-[color:var(--signal-ink)]">{c}</td>
                  <td className="t-mono py-3 text-muted-foreground">{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <section className="border-y border-border bg-ivory">
        <figure className="wrap py-14 lg:py-20">
          <h2 className="t-2 mb-3">Behavior and LFP on one clock</h2>
          <p className="t-body mb-8 max-w-[42rem] text-muted-foreground">This is the kind of record the methods below work on: annotated bouts, partner events and a voltage trace sharing a timeline. Scrub it to see the spectrum of one window.</p>
          <RecipientTimeline />
          <figcaption className="t-small mt-8 max-w-[46rem] text-muted-foreground">
            A simulated session to show the method. The rhythms assigned to each behavior are invented. The shaded 8 to 12 Hz
            band is the proposal’s starting point.
          </figcaption>
        </figure>
      </section>

      <Section id="pipeline" kicker="Methods" title="From video and voltage to a prediction, step by step" lead="The full workflow from my proposal. MATLAB handles access to the lab’s recordings and established signal analyses. Python is the likely home for features and modeling. Every plot here is an illustration of the method, drawn from synthetic data.">
        <RangelMethods />
      </Section>

      <Section id="progress" kicker="Progress" title="Where the thesis stands" lead="I’ll keep this list current as the work moves from design to analysis.">
        <dl className="border-b border-border">
          {[
            ['Research question', 'Complete'],
            ['Experimental design and analysis proposal', 'Complete'],
            ['Behavioral annotation', 'Planned'],
            ['Neural signal preprocessing', 'Planned'],
            ['Spectral analysis', 'Planned'],
            ['Behavioral decoding', 'Planned'],
            ['Final thesis', 'June 2027'],
          ].map(([a, b]) => (
            <div key={a} className="grid grid-cols-[1fr_auto] gap-6 border-t border-border py-3">
              <dt>{a}</dt>
              <dd className={b === 'Complete' ? 'text-[color:var(--signal-ink)]' : 'text-muted-foreground'}>{b}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {[
            ['What the lab provides', 'Recorded sessions of the helping task, with video and local field potentials from the recipient, plus the lab’s existing MATLAB tools.'],
            ['What I proposed', 'The recipient-side research question, the behavioral-state vocabulary, the synchronization and signal-quality plan, and two aims with their controls.'],
            ['What I will carry out', 'Annotation, preprocessing, spectral analysis and decoding, with validation grouped by recording session.'],
          ].map(([a, b]) => (
            <div key={a} className="border-t border-foreground/50 pt-3">
              <h3 className="t-3">{a}</h3>
              <p className="t-body mt-2 text-muted-foreground">{b}</p>
            </div>
          ))}
        </div>
      </Section>

      <Band id="next">
        <Section kicker="Plan" title="What I’ll do over the next quarter" lead="My proposal’s timeline. Winter quarter builds the clean, synchronized dataset and the spectral analysis. Spring quarter is for decoding and writing.">
          <ol>
            {TIMELINE.map(([m, t, d, w]) => (
              <li key={m} className={`grid gap-x-8 gap-y-1 border-t py-5 md:grid-cols-12 ${w ? 'border-[color:var(--signal)]' : 'border-border'}`}>
                <p className={`t-mono md:col-span-2 ${w ? 'text-[color:var(--signal-ink)]' : 'text-muted-foreground'}`}>{m}</p>
                <h3 className="t-3 md:col-span-3">{t}</h3>
                <p className="t-body text-muted-foreground md:col-span-7">{d}</p>
              </li>
            ))}
          </ol>
          <p className="t-small mt-4 text-muted-foreground">Highlighted months run through the end of winter quarter.</p>
        </Section>
      </Band>

      <Section id="checks" kicker="Rigor" title="What could mislead the analysis" lead="The checks I built into the design before seeing any data.">
        <Points
          items={[
            ['State or stage?', 'Comparing sniffing during restraint with allogrooming after release might only detect whether the rat is inside. Comparisons stay within the same stage first.'],
            ['Rhythm or background?', 'Band power can rise because the whole aperiodic spectrum shifted. Spectral parameterization separates the two.'],
            ['Breathing and movement', 'Sniffing comes with respiration and motion. I use those measurements where they exist and name them as a limit where they do not.'],
            ['Repeated measures', 'Many events come from one session and one animal, so windows are not treated as independent observations.'],
            ['Leakage', 'Even feature choices suggested by Aim 1’s exploration are made using training sessions only.'],
            ['Limits of decoding', 'A working decoder shows information is present. It says nothing on its own about cause or about what the animal feels.'],
          ]}
        />
        <h3 className="t-2 mt-16">If the data doesn’t cooperate</h3>
        <dl className="mt-6 border-b border-border">
          {[
            ['8–12 Hz is absent in the recipient', 'Search the wider spectrum and report anything found there as exploratory.'],
            ['Uneven regional coverage', 'Prioritize regions with enough quality and behavioral coverage so comparisons use the same recordings.'],
            ['Rare behaviors after release', 'Narrow the classification task and keep rare events for event-aligned analysis under Aim 1.'],
            ['Cross-animal decoding fails', 'Report solid within-animal, across-session results and state their scope plainly.'],
            ['Decoding near chance', 'Check features, annotation, synchronization and sample size before concluding the information is missing.'],
          ].map(([a, b]) => (
            <div key={a} className="grid gap-x-8 gap-y-1 border-t border-border py-3.5 md:grid-cols-12">
              <dt className="font-medium md:col-span-5">{a}</dt>
              <dd className="t-body text-muted-foreground md:col-span-7">{b}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Row title="Further out" aside="Extensions I’ll consider once the two primary aims are done." wide>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <div className="bg-card p-5"><SpikeSortSketch /></div>
            <h3 className="t-3 mt-5">Single units</h3>
            <p className="t-body mt-2 text-muted-foreground">Spike-sorted recordings exist only for some sessions, so they sit outside the primary aims. Where they do, I could compare decoding from LFP, from sorted neurons and from both together.</p>
          </div>
          <div className="space-y-8">
            <div className="border-t border-foreground/50 pt-3">
              <h3 className="t-3">Both brains at once</h3>
              <p className="t-body mt-2 text-muted-foreground">Simultaneous recordings from recipient and helper could show whether activity between the two animals coordinates around interactions and release.</p>
            </div>
            <div className="border-t border-foreground/50 pt-3">
              <h3 className="t-3">Predicting what comes next</h3>
              <p className="t-body mt-2 text-muted-foreground">Using only activity before an interaction ends, test whether neural changes precede a transition or a release.</p>
            </div>
          </div>
        </div>
      </Row>

      <div className="border-t border-border">
        <Row title="What I have done so far">
          <Prose>
            <p>
              I wrote the honors proposal in COGS 190A with input from Dr. Rangel and Scott Kooiman. I reviewed the literature on
              helping behavior and each candidate region, defined the behavioral vocabulary, and planned the synchronization,
              spectral and decoding methods with the checks each one needs.
            </p>
            <p>My first outline centered on how the recipient reacted to its partner. Feedback turned it toward the recipient’s own behavioral states, a wider set of regions and a design that tests alternative explanations.</p>
          </Prose>
          <h3 className="t-mono mt-10 text-muted-foreground">Selected reading behind the design</h3>
          <ul className="mt-3 border-b border-border">
            {REFS.map(([a, b]) => (
              <li key={a} className="t-small grid gap-x-6 gap-y-0.5 border-t border-border py-2.5 sm:grid-cols-[12rem_1fr]">
                <span className="font-medium">{a}</span><span className="text-muted-foreground">{b}</span>
              </li>
            ))}
          </ul>
        </Row>
      </div>
      <NextCase slug={SLUG} />
    </article>
  )
}
