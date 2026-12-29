/** Fictional medication events, shared by the home scene and the Luveo case study. */
export const RUN_STEPS = ['Cabinet', 'Record', 'Check', 'Evidence', 'Pip'] as const
export type RunStep = (typeof RUN_STEPS)[number]
export type RunCase = {
  id: string
  label: string
  pass: boolean
  drawer: number
  verdict: string
  text: Record<RunStep, string>
}

export const RUN_CASES: RunCase[] = [
  {
    id: 'waste',
    label: 'Wasted dose, no witness',
    pass: false,
    drawer: 2,
    verdict: 'Exception',
    text: {
      Cabinet: 'A nurse opens drawer 3 and takes out one vial of a controlled medication.',
      Record: 'The order calls for half a vial. The rest is logged as wasted at 14:06.',
      Check: 'Wasted controlled doses need a second witness. That field is empty.',
      Evidence: 'The event is stored with a timestamp and flagged as an open exception.',
      Pip: 'Pip explains what is missing and who needs to sign off before the record can close.',
    },
  },
  {
    id: 'count',
    label: 'Count mismatch',
    pass: false,
    drawer: 4,
    verdict: 'Exception',
    text: {
      Cabinet: 'End-of-shift inventory: drawer 5 is counted by hand.',
      Record: 'The cabinet expects 20 tablets. The physical count is 18.',
      Check: 'No administration or waste event accounts for the two missing tablets.',
      Evidence: 'The discrepancy is logged with both counts and the time it was found.',
      Pip: 'Pip lays out the gap and the steps to reconcile it for inspection.',
    },
  },
  {
    id: 'matched',
    label: 'Matched dispense',
    pass: true,
    drawer: 1,
    verdict: 'Clean',
    text: {
      Cabinet: 'A nurse takes one dose from drawer 2 after finding the patient.',
      Record: 'The dispense matches an active, verified order.',
      Check: 'Drug, dose, patient and timing all line up.',
      Evidence: 'A clean entry joins the audit trail, with nothing left open.',
      Pip: 'Nothing needs explaining, so the team sees only the exceptions that matter.',
    },
  },
]
