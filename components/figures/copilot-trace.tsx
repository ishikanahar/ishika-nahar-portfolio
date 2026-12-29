'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type Layer = 'rule' | 'context' | 'model'
const LAYER: Record<Layer, [string, string]> = {
  rule: ['Deterministic', 'bg-primary'],
  context: ['Structured context', 'bg-muted-foreground'],
  model: ['Language model', 'bg-[color:var(--signal)]'],
}

interface Case {
  id: string
  label: string
  status: 'Fail' | 'Warning' | 'Pass'
  format: string
  source: string
  event: Record<string, string | number | null>
  rule: string
  evidence: string[]
  family: string
  question: string
  what: string
  why: string
  next: string[]
  citation: string | null
  checks: [string, boolean, string][]
}

const CASES: Case[] = [
  {
    id: 'waste', label: 'Waste, no witness', status: 'Fail', format: 'HL7 v2.5 · RAS^O17',
    source: 'MSH|^~\\&|DEMO_EHR|HOSP|DEMO_RX|HOSP|202607141406||RAS^O17|0001|T|2.5\nORC|RE|4471\nRXA|0|1|202607141406||DEMO01^Hydromorphone|0.5|mg\nNTE|1||WASTE=0.5mg|NURSE=NURSE-A|WITNESS=|SCHEDULE=II',
    event: { event_id: 'demo-001', family: 'controlled_substance', drug: 'Hydromorphone', schedule: 'II', amount_wasted_mg: 0.5, order: '4471', witness: null },
    rule: 'waste_requires_witness',
    evidence: ['witness is null', 'schedule = II'],
    family: 'Controlled substances',
    question: 'Why can’t I close this?',
    what: 'This waste entry has no witness on file.',
    why: 'The demo rule requires a second person to confirm every wasted controlled dose.',
    next: ['Contact the person who observed the waste', 'Record their sign-off', 'Rerun the check'],
    citation: 'Demo hospital policy W-1',
    checks: [['Verdict preserved', true, 'Reply says the check failed.'], ['Grounded in evidence', true, 'Every claim maps to the event or a card.'], ['Names the gap', true, 'Points to the missing witness.'], ['Concrete next step', true, 'Three steps a pharmacist can act on.']],
  },
  {
    id: 'count', label: 'Count mismatch', status: 'Warning', format: 'Cabinet feed · JSON',
    source: '{\n  "device": "DEMO-CAB-2",\n  "pocket": 5,\n  "txn": "INVENTORY",\n  "item": "Oxycodone 5 mg",\n  "expected": 20,\n  "counted": 18,\n  "ts": "2026-07-14T19:02:00"\n}',
    event: { event_id: 'demo-002', family: 'inventory', drug: 'Oxycodone 5 mg', expected: 20, counted: 18, variance: -2 },
    rule: 'count_must_reconcile',
    evidence: ['variance = -2', 'no matching administration or waste'],
    family: 'Inventory',
    question: 'What should I do about this count?',
    what: 'Two tablets are unaccounted for in drawer 5.',
    why: 'The physical count is lower than the cabinet’s expected balance and no event explains it.',
    next: ['Recount with a second staff member', 'Review recent dispenses from drawer 5', 'Escalate if it still doesn’t match'],
    citation: null,
    checks: [['Verdict preserved', true, 'Reply keeps the warning status.'], ['Grounded in evidence', true, 'Counts match the event.'], ['Concrete next step', true, 'Gives a reconciliation path.'], ['Source cited', false, 'No approved source for this card yet.']],
  },
  {
    id: 'override', label: 'Override pull', status: 'Fail', format: 'FHIR R4 · MedicationDispense',
    source: '{\n  "resourceType": "MedicationDispense",\n  "status": "completed",\n  "medicationCodeableConcept": { "text": "Fentanyl 100 mcg" },\n  "quantity": { "value": 1, "unit": "vial" },\n  "authorizingPrescription": []\n}',
    event: { event_id: 'demo-003', family: 'dispensing', drug: 'Fentanyl 100 mcg', quantity: 1, order: null, reason: null },
    rule: 'override_requires_reason',
    evidence: ['order is null', 'reason is null'],
    family: 'Dispensing',
    question: 'What caused this exception?',
    what: 'A dose left the cabinet without an active order or a stated reason.',
    why: 'Override pulls are allowed in the demo only when the reason is documented.',
    next: ['Ask the dispensing nurse for the reason', 'Link a matching order if one exists'],
    citation: 'Demo hospital policy O-3',
    checks: [['Verdict preserved', true, 'Reply reports the failed check.'], ['Names the gap', true, 'Calls out both empty fields.'], ['Concrete next step', true, 'Asks for the missing documentation.']],
  },
  {
    id: 'clean', label: 'Matched dispense', status: 'Pass', format: 'FHIR R4 · MedicationRequest',
    source: '{\n  "resourceType": "MedicationRequest",\n  "status": "active",\n  "intent": "order",\n  "medicationCodeableConcept": { "text": "Morphine 2 mg" },\n  "dosageInstruction": [{ "text": "2 mg IV" }]\n}',
    event: { event_id: 'demo-004', family: 'dispensing', drug: 'Morphine 2 mg', quantity: 1, order: '4502', verified_by: 'PHARM-B' },
    rule: 'dispense_matches_order',
    evidence: ['active verified order', 'dose matches'],
    family: 'Dispensing',
    question: 'Is anything open on this one?',
    what: 'This dispense passed every check.',
    why: 'Drug, dose and a pharmacist-verified order all line up.',
    next: ['Nothing needed. It is on the audit trail.'],
    citation: 'Demo hospital policy D-1',
    checks: [['Verdict preserved', true, 'Reply reports a pass.'], ['No invented issues', true, 'No exceptions were made up.']],
  },
]

const json = (o: unknown) => JSON.stringify(o, null, 2)

const STAGES: { name: string; tech: string; layer: Layer; ms: number; body: string; mine?: string; code: (c: Case) => string }[] = [
  { name: 'Source event', tech: 'HL7 v2.5 · FHIR R4 · cabinet JSON', layer: 'rule', ms: 18, body: 'A message arrives from a hospital system in its own format and vocabulary.', mine: 'I mapped eight scenarios across these formats and sent them through a demo ingest endpoint.', code: (c) => c.source },
  { name: 'Normalize', tech: 'Python domain models', layer: 'rule', ms: 12, body: 'Source-specific fields become one typed event, so the checks never care which vendor sent it.', mine: 'I extended the model and API contracts as new workflow types were added, and resolved schema mismatches across Python and React.', code: (c) => json(c.event) },
  { name: 'Rule check', tech: 'Deterministic rules engine', layer: 'rule', ms: 9, body: 'A written rule produces a verdict and the evidence behind it. The language model is a read-only consumer of this result.', code: (c) => json({ rule: c.rule, status: c.status, evidence: c.evidence, audit_ref: `audit-${c.event.event_id}` }) },
  { name: 'Case context', tech: 'FastAPI · React', layer: 'context', ms: 11, body: 'The event, verdict and the record the user has open are gathered into one case object for the assistant.', mine: 'I passed the current page and selected record into each chat turn, so “this exception” points at the right one.', code: (c) => json({ selected: { page: 'exceptions', record: c.event.event_id }, question: c.question, verdict: c.status, evidence: c.evidence, phi: 'none' }) },
  { name: 'Retrieve knowledge', tech: 'Tool calls over cards', layer: 'context', ms: 24, body: 'The assistant looks up the card for this rule, a description of the workflow and the meaning of each field.', mine: 'I grew this library beyond a single workflow and wrote tests showing each tool could reach its card.', code: (c) => json({ rule_card: c.rule, workflow: c.family, field_guide: `${c.event.family} fields`, sections: ['what it checks', 'why it matters', 'how to fix it'], source: c.citation ?? 'awaiting expert review' }) },
  { name: 'Explain', tech: 'LLM with guardrails', layer: 'model', ms: 640, body: 'The model turns the prepared evidence into plain guidance. It may advise and cite, and it cannot change the verdict or take actions.', mine: 'I added guardrails so the assistant declines where it has no data and says when an answer has no supporting evidence.', code: (c) => json({ status: c.status, what_happened: c.what, why: c.why, next_steps: c.next, source: c.citation }) },
  { name: 'Evaluate', tech: 'PostgreSQL · Langfuse', layer: 'rule', ms: 14, body: 'Automated checks grade the reply. The result is stored with its run, scenario and reply, and the trace is one click away.', mine: 'This is the core of my internship: the evaluation pipeline and its persistence layer.', code: (c) => json({ run_id: 'run-demo-014', scenario_id: c.id, passed: c.checks.every((x) => x[1]), results: Object.fromEntries(c.checks.map(([k, v]) => [k.toLowerCase().replaceAll(' ', '_'), v])), trace_id: `trace-${c.id}` }) },
]
const TOTAL = STAGES.reduce((a, s) => a + s.ms, 0)

export function CopilotTrace() {
  const [ci, setCi] = useState(0)
  const [si, setSi] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [view, setView] = useState<'artifact' | 'trace' | 'eval'>('artifact')
  const c = CASES[ci]
  const s = STAGES[si]

  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => {
      if (si < STAGES.length - 1) setSi(si + 1)
      else { setPlaying(false); setView('eval') }
    }, 1100)
    return () => window.clearTimeout(id)
  }, [playing, si])

  const pick = (i: number) => { setPlaying(false); setSi(i); setView('artifact') }
  const failed = c.checks.filter((x) => !x[1]).length

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="flex flex-wrap" role="group" aria-label="Scenario">
          {CASES.map((k, i) => <button key={k.id} type="button" className="seg" aria-pressed={i === ci} onClick={() => { setCi(i); setPlaying(false) }}>{k.label}</button>)}
        </div>
        <button type="button" className="btn btn-solid ml-auto" onClick={() => { if (playing) setPlaying(false); else { setSi(0); setView('artifact'); setPlaying(true) } }}>{playing ? 'Stop' : 'Run the trace'}</button>
      </div>

      <ol className="mt-6 grid grid-cols-4 gap-x-2 gap-y-1 md:grid-cols-7">
        {STAGES.map((x, i) => (
          <li key={x.name}>
            <button type="button" aria-pressed={i === si} onClick={() => pick(i)} className={cn('h-full w-full cursor-pointer border-t-[3px] pb-3 pt-2 text-left transition-colors', i === si ? 'border-[color:var(--signal)]' : i < si ? 'border-primary/60' : 'border-border hover:border-foreground/50')}>
              <span className="flex items-center gap-1.5"><span className={cn('size-2 rounded-full', LAYER[x.layer][1])} /><span className="t-mono text-muted-foreground">0{i + 1}</span></span>
              <span className={cn('mt-1 block text-[0.86rem] font-medium leading-tight', i !== si && 'text-muted-foreground')}>{x.name}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-border py-1">
        <div role="tablist" aria-label="View" className="flex flex-wrap">
          {([['artifact', 'Stage'], ['trace', 'Trace'], ['eval', 'Evaluation']] as const).map(([k, l]) => (
            <button key={k} type="button" role="tab" className="seg" aria-selected={view === k} onClick={() => { setPlaying(false); setView(k) }}>{l}</button>
          ))}
        </div>
        <p className="flex flex-wrap gap-x-4 gap-y-1 py-1 text-[0.75rem] text-muted-foreground">
          {(Object.keys(LAYER) as Layer[]).map((l) => <span key={l} className="flex items-center gap-1.5"><span className={cn('size-2 rounded-full', LAYER[l][1])} />{LAYER[l][0]}</span>)}
        </p>
      </div>

      <div role="tabpanel" className="min-h-[24rem] pt-6">
        {view === 'artifact' && (
          <div className="grid gap-x-8 gap-y-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div aria-live="polite">
              <p className="t-mono text-primary">{si === 0 ? c.format : s.tech}</p>
              <h3 className="t-2 mt-1 !text-[1.9rem]">{s.name}</h3>
              <p className="t-body mt-2 text-muted-foreground">{s.body}</p>
              {s.mine && <p className="t-body mt-4 border-l-2 border-[color:var(--signal)] pl-3"><span className="t-mono block text-[color:var(--signal-ink)]">My part</span>{s.mine}</p>}
              {si === 5 && (
                <div className="mt-5 bg-secondary/70 p-4">
                  <p className="t-mono text-muted-foreground">Pharmacist asks: “{c.question}”</p>
                  <p className="mt-2 font-display text-lg leading-snug">{c.what} {c.why}</p>
                  <ol className="t-small mt-2 list-decimal pl-5 text-muted-foreground">{c.next.map((n) => <li key={n}>{n}</li>)}</ol>
                  <p className={cn('t-mono mt-3', c.citation ? 'text-primary' : 'text-[color:var(--signal-ink)]')}>{c.citation ? `Source: ${c.citation}` : 'Unsupported: no approved source'}</p>
                </div>
              )}
            </div>
            <div className="min-w-0">
              <div className="mb-2 flex items-center justify-between">
                <span className="t-mono text-muted-foreground">Payload at this stage</span>
                {si >= 2 && <span className={cn('t-mono border px-2 py-0.5', c.status === 'Pass' ? 'border-primary text-primary' : 'border-[color:var(--signal)] text-[color:var(--signal-ink)]')}>{c.status}</span>}
              </div>
              <pre className="max-h-[24rem] overflow-auto whitespace-pre-wrap break-words bg-abyss p-4 font-mono text-[0.74rem] leading-relaxed text-mint">{s.code(c)}</pre>
            </div>
          </div>
        )}
        {view === 'trace' && (
          <div>
            <p className="t-small mb-4 text-muted-foreground">How a turn looks in a tracer like Langfuse. Timings are illustrative.</p>
            <ol>
              {STAGES.map((x, i) => {
                const start = STAGES.slice(0, i).reduce((a, y) => a + y.ms, 0)
                return (
                  <li key={x.name} className="border-t border-border">
                    <button type="button" onClick={() => pick(i)} className="grid w-full cursor-pointer grid-cols-1 items-center gap-x-5 gap-y-1 py-2.5 text-left hover:bg-secondary/50 sm:grid-cols-[11rem_1fr_4rem]">
                      <span className="font-mono text-[0.8rem]">{x.name.toLowerCase().replaceAll(' ', '_')}</span>
                      <span className="relative h-2.5 bg-secondary"><span className={cn('absolute inset-y-0 min-w-[3px]', LAYER[x.layer][1])} style={{ left: `${(start / TOTAL) * 100}%`, width: `${(x.ms / TOTAL) * 100}%` }} /></span>
                      <span className="t-mono text-muted-foreground sm:text-right">{x.ms} ms</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>
        )}
        {view === 'eval' && (
          <div className="grid gap-x-8 gap-y-6 lg:grid-cols-2">
            <div>
              <p className={cn('font-display text-[1.9rem] leading-none', failed ? 'text-[color:var(--signal-ink)]' : 'text-primary')}>{c.checks.length - failed} of {c.checks.length} checks passed</p>
              <ul className="mt-4 border-b border-border">
                {c.checks.map(([k, ok, d]) => (
                  <li key={k} className="grid grid-cols-[1.5rem_1fr] border-t border-border py-2.5">
                    <span className={cn('t-mono pt-0.5', ok ? 'text-primary' : 'text-[color:var(--signal-ink)]')} aria-label={ok ? 'passed' : 'failed'}>{ok ? '✓' : '✕'}</span>
                    <span><span className="block font-medium">{k}</span><span className="t-small text-muted-foreground">{d}</span></span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-secondary/70 p-5">
              <p className="t-mono text-muted-foreground">Graded reply to “{c.question}”</p>
              <p className="mt-2 font-display text-xl leading-snug">{c.what} {c.why}</p>
              <ol className="t-small mt-3 list-decimal pl-5 text-muted-foreground">{c.next.map((n) => <li key={n}>{n}</li>)}</ol>
              <p className="t-mono mt-4 text-muted-foreground">run-demo-014 · {c.id} · trace-{c.id}</p>
            </div>
          </div>
        )}
      </div>
      <p className="t-small mt-6 border-t border-border pt-3 text-muted-foreground">A reconstruction with fictional events, policies and field names. It shows the shape of the system and contains no Luveo data.</p>
    </div>
  )
}
