import { Band, Crumb, Depth, Facts, Metrics, NextCase, Outline, Points, Prose, Row, Section, Stack } from '@/components/case/kit'
import { CabinetAudit } from '@/components/figures/cabinet'
import { CabinetStory } from '@/components/figures/cabinet-story'
import { CopilotTrace } from '@/components/figures/copilot-trace'
import { ContextTest } from '@/components/figures/run-trace'
import { getEntry } from '@/content/work-index'

const SLUG = 'luveo-compliance-copilot'

const SCENARIOS = [
  ['HL7 v2.5', 'Medication order', 'ORM^O01', 'Is this order valid and complete?'],
  ['HL7 v2.5', 'Pharmacist verification', 'RDE^O11', 'Did a pharmacist review it before release?'],
  ['HL7 v2.5', 'Wasted dose, no witness', 'RAS^O17', 'Did a second person witness the waste?'],
  ['FHIR R4', 'Controlled-substance order', 'MedicationRequest', 'Are the controlled-drug details present?'],
  ['FHIR R4', 'Dose discrepancy', 'MedicationAdministration', 'Does the given dose match the order?'],
  ['Cabinet feed', 'Dispense on a matched order', 'JSON', 'Is there an active order behind it?'],
  ['Cabinet feed', 'Override pull, no active order', 'JSON', 'Was the override reason documented?'],
  ['Cabinet feed', 'Count discrepancy', 'JSON', 'Does the physical count match the balance?'],
]

const TABLES: [string, string[]][] = [
  ['evaluation_run', ['id', 'started_at', 'prompt_version', 'model']],
  ['scenario', ['id', 'question', 'context', 'expected_behavior']],
  ['response', ['id', 'run_id → evaluation_run', 'scenario_id → scenario', 'reply_text', 'trace_id']],
  ['check_result', ['response_id → response', 'check_name', 'passed', 'detail']],
]

const WORK: [string, string, string][] = [
  ['Evaluation', 'Python · PostgreSQL · Supabase', 'Connected evaluation results to PostgreSQL storage, linking each run to its scenario and reply so a failed check could be traced back.'],
  ['Knowledge layer', 'Structured cards · tests', 'Extended checks across 43 pharmacy knowledge cards and widened the library so the assistant had material for more than one workflow.'],
  ['Regression tests', 'pytest', 'Wrote tests that remove clinical context and require the assistant to say what is missing.'],
  ['Observability', 'Langfuse', 'Inspected prompts, tool calls and latency behind incomplete answers, and added tracing for guardrail failures.'],
  ['Assistant behavior', 'Prompts · React', 'Gave each chat turn the page and record the user was viewing, and taught Pip to decline questions about data it could not see.'],
  ['Integration demo', 'React · FastAPI', 'Converted clinical events into dispensing payloads with HL7 v2.5 and FHIR R4 and showed a pass, warning or fail result for each.'],
]

export function LuveoStudy() {
  const e = getEntry(SLUG)
  return (
    <article>
      <header className="wrap pb-12 pt-8 lg:pb-16 lg:pt-14">
        <Crumb slug={SLUG} />
        <h1 className="t-1 rise mt-8 max-w-[14em] !text-[clamp(2.6rem,5.4vw,5.8rem)]">{e.question}</h1>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <p className="t-lead lg:col-span-7">
            I built evaluation infrastructure for Pip, Luveo Health’s AI compliance assistant for hospital pharmacies. It links
            each individual response to its test scenario, retrieved evidence and failure records. I also wrote automated checks for
            43 pharmacy knowledge cards and a React and FastAPI demo covering eight medication scenarios in HL7 v2.5 and FHIR R4. The
            rest of this page starts with the pharmacy problem that makes those failures matter.
          </p>
          <Facts
            className="self-end lg:col-span-4 lg:col-start-9 lg:!grid-cols-2"
            rows={[['Role', 'Machine Learning Intern'], ['When', 'June to September 2026'], ['Where', 'San Diego'], ['Scope', 'Backend, frontend and LLM evaluation']]}
          />
        </div>
        <Metrics className="mt-12" rows={[['43', 'knowledge cards under automated checks'], ['8', 'medication scenarios in the demo'], ['2', 'clinical standards: HL7 v2.5 and FHIR R4'], ['End to end', 'tracing from scenario to reply']]} />
        <Stack slug={SLUG} className="mt-10" />
        <p className="t-small mt-4 text-muted-foreground">Luveo’s code is proprietary, so the examples on this page are fictional reconstructions.</p>
      </header>

      <Outline items={[['problem', 'Problem'], ['built', 'What I built'], ['walkthrough', 'System walkthrough'], ['evaluation', 'Evaluation pipeline'], ['tests', 'Regression tests'], ['integration', 'Integration demo'], ['decisions', 'Decisions']]} />

      <Section id="problem" kicker="The problem" title="Every controlled dose has to be accounted for" className="bg-ivory" lead="Hospitals dispense many controlled medications from automated cabinets. Orders, dispenses, waste and counts live in different systems. A gap between them becomes a compliance problem, and someone has to understand it quickly.">
        <CabinetStory />
        <div className="mt-16 border-t border-foreground/40 pt-8">
          <h3 className="t-3 mb-6">How that event would be caught</h3>
          <CabinetAudit />
          <p className="t-small mt-6 text-muted-foreground">Fictional events written for this page.</p>
        </div>
      </Section>

      <Section id="built" kicker="Overview" title="What I built" className="border-t border-border" lead="An applied AI internship that crossed services: the assistant’s tools and prompts, the tests that grade them, and the product surface people use.">
        <div className="grid border-b border-border md:grid-cols-2 md:gap-x-12">
          {WORK.map(([t, tech, d]) => (
            <div key={t} className="border-t border-foreground/40 py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4"><h3 className="t-3">{t}</h3><span className="t-mono text-primary">{tech}</span></div>
              <p className="t-body mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="walkthrough" kicker="System walkthrough" title="Follow one event from hospital message to an answer" className="border-y border-border bg-card" lead="Click through the stages, or run the whole trace. The orange note on each stage marks where my own work sat.">
        <CopilotTrace />
      </Section>

      <Band id="evaluation">
        <Section kicker="Evaluation pipeline" title="A failing score you can open and read" lead="A pass rate alone can’t tell an engineer what to fix. I linked every result to the run, the scenario and the exact reply, and kept the trace attached.">
          <ol className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-5">
            {[
              ['Scenario', 'A question, its context and the behavior expected from Pip.'],
              ['Run', 'Pip retrieves its evidence and replies through the same path users see.'],
              ['Grade', 'Checks for grounding, completeness and whether a gap was named.'],
              ['Persist', 'Results are written to PostgreSQL with links back to their inputs.'],
              ['Trace', 'Langfuse shows the prompt, tool calls and timing of a failure.'],
            ].map(([t, d], i) => (
              <li key={t} className="bg-background p-5">
                <p className="t-mono text-[color:var(--signal-ink)]">0{i + 1}</p>
                <h3 className="t-3 mt-1">{t}</h3>
                <p className="t-small mt-2 text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>

          <div className="mt-14 grid gap-x-12 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="t-2">How a result is stored</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {TABLES.map(([n, cols]) => (
                  <div key={n} className="border border-border">
                    <p className="border-b border-border bg-card px-3 py-2 font-mono text-[0.82rem] text-primary">{n}</p>
                    <ul className="px-3 py-2 font-mono text-[0.75rem] leading-6 text-muted-foreground">{cols.map((c) => <li key={c} className={c.includes('→') ? 'text-[color:var(--signal-ink)]' : ''}>{c}</li>)}</ul>
                  </div>
                ))}
              </div>
              <p className="t-small mt-3 text-muted-foreground">Illustrative schema with the same relationships as the real one.</p>
            </div>
            <div className="min-w-0 lg:col-span-5">
              <h3 className="t-2">What that made possible</h3>
              <pre className="mt-6 overflow-x-auto border-l-2 border-[color:var(--signal)] bg-card px-4 py-3 font-mono text-[0.74rem] leading-relaxed">{`SELECT s.id, r.reply_text, r.trace_id
FROM check_result c
JOIN response r ON r.id = c.response_id
JOIN scenario s ON s.id = r.scenario_id
WHERE r.run_id = :run AND NOT c.passed;`}</pre>
              <ul className="t-body mt-6 space-y-3 text-muted-foreground">
                <li>A database view of the latest results pointed engineers from a failed check to the run that produced it.</li>
                <li>Runs could be compared across prompt and content changes.</li>
                <li>Writes used a separate database role scoped to evaluation, so the product service’s permissions stayed narrow.</li>
                <li>Contract tests in CI stopped coverage from quietly shrinking.</li>
              </ul>
            </div>
          </div>

          <div className="mt-16 grid gap-x-12 gap-y-6 border-t border-border pt-8 lg:grid-cols-12">
            <h3 className="t-2 lg:col-span-4">What the traces taught me</h3>
            <div className="t-body space-y-4 text-muted-foreground lg:col-span-8">
              <p>When I opened incomplete answers in Langfuse, the model was often doing its job with thin inputs. A tool call had come back empty because nobody had written the card for that workflow, or the prompt was still framed around one kind of event.</p>
              <p>So I filled in those cards, broadened the prompts and tool descriptions, and added unit tests proving each tool could load what it claimed to. Guardrail cases went into the same evaluation set.</p>
            </div>
          </div>
        </Section>
      </Band>

      <Section id="tests" kicker="Regression testing" title="Testing for what isn’t there" lead="I wrote tests that remove clinical context on purpose. The right behavior is for the assistant to notice the gap and ask for it.">
        <ContextTest />
        <p className="t-small mt-8 text-muted-foreground">Illustrative scenario and schema.</p>
      </Section>

      <Section id="integration" kicker="Integration demo" title="Three hospital formats, eight medication scenarios" className="border-t border-border bg-secondary/60" lead="I built a React and FastAPI demo that turns clinical events into pharmacy dispensing messages and shows the outcome of each check.">
        <ol className="mb-12 grid gap-3 sm:grid-cols-4">
          {[['Scenario picker', 'React'], ['Ingest endpoint', 'FastAPI'], ['Normalize and check', 'Rules'], ['Result view', 'React']].map(([t, s], i) => (
            <li key={t} className="relative border border-foreground/30 bg-card p-4">
              <span className="t-mono text-primary">{i + 1} · {s}</span>
              <span className="mt-1 block font-display text-xl">{t}</span>
            </li>
          ))}
        </ol>
        <div className="grid gap-12 lg:grid-cols-12">
          <ol className="lg:col-span-7">
            {SCENARIOS.map(([fmt, name, code, q], i) => (
              <li key={name} className="grid grid-cols-[1.6rem_1fr] gap-x-3 border-t border-border py-3 sm:grid-cols-[1.6rem_1fr_auto]">
                <span className="t-mono pt-1 text-[color:var(--signal-ink)]">{i + 1}</span>
                <span>
                  <span className="block font-display text-xl leading-tight">{name}</span>
                  <span className="t-small text-muted-foreground">{q}</span>
                </span>
                <span className="t-mono max-sm:col-start-2 sm:text-right"><span className="block text-primary">{fmt}</span><span className="text-muted-foreground">{code}</span></span>
              </li>
            ))}
          </ol>
          <div className="min-w-0 space-y-6 lg:col-span-5">
            {[
              ['HL7 v2.5 waste event', 'RXA|0|1|202607141406||DEMO01^Drug|0.5|mg\nNTE|1||WASTE=0.5mg|WITNESS=|'],
              ['Normalized event', '{ "family": "controlled_substance",\n  "amount_wasted_mg": 0.5,\n  "witness": null }'],
              ['Check outcome', '{ "rule": "waste_requires_witness",\n  "status": "Fail" }'],
            ].map(([t, c]) => (
              <div key={t}>
                <p className="t-mono mb-2 text-muted-foreground">{t}</p>
                <pre className="overflow-x-auto bg-abyss px-4 py-3 font-mono text-[0.74rem] leading-relaxed text-mint">{c}</pre>
              </div>
            ))}
            <p className="t-small text-muted-foreground">Shortened illustrative messages. I also extracted the waste witness’s co-signature from HL7 messages so this check could run on it.</p>
          </div>
        </div>
      </Section>

      <Section id="decisions" kicker="Design decisions" title="Choices that kept the answers trustworthy">
        <Points
          items={[
            ['Rules decide, the model explains', 'Explicit rules produce the verdict. The language model turns that result into guidance and cannot override it.'],
            ['Context comes from the screen', 'Passing along the selected record means users never paste details, and the assistant doesn’t guess which record they mean.'],
            ['Decline where the data ends', 'When Pip cannot see the records a question depends on, it says so and explains why instead of estimating.'],
            ['Show whether an answer is backed', 'Replies are marked as grounded in evidence or unsupported, so fluent text is never mistaken for proof.'],
            ['Vendor formats stay at the edge', 'Each source is normalized into one event shape, so the checks never depend on a particular cabinet or record system.'],
            ['Failures are queryable', 'Storing each result beside its scenario and reply turned debugging into a lookup.'],
          ]}
        />
      </Section>

      <Row title="Under the hood" wide>
        <Depth title="Backend: FastAPI and typed contracts">
          <p>Adding new workflow types touched enums, domain models, loaders and the OpenAPI contract at once. I kept them in step with contract tests and fixed type and schema errors on both sides of the Python and React boundary until CI passed.</p>
        </Depth>
        <Depth title="Frontend: the assistant in React">
          <p>I brought Pip onto the pages where pharmacists work, with page-specific context, starter questions and structured replies. I also fixed a chat that wasn’t consuming the backend’s streamed NDJSON response.</p>
        </Depth>
        <Depth title="Citations from public sources">
          <p>I linked knowledge cards to citation records drawn from public federal sources such as the eCFR and NIOSH, so a cited rule could be traced back to its text.</p>
        </Depth>
        <Depth title="Across the rest of the product">
          <p>I also worked on routing and escalating exceptions in the backend, and on manager-facing React views for compliance work.</p>
        </Depth>
      </Row>

      <Row title="Limits">
        <Prose>
          <p>This was an internship on a product in development, working with synthetic data. Nothing here is a claim about clinical performance, and passing these checks would not show that an assistant is safe to use with patients.</p>
        </Prose>
      </Row>
      <NextCase slug={SLUG} />
    </article>
  )
}
