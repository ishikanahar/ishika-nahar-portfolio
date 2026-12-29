import { Band, Crumb, Metrics, NextCase, Points, Section, Stack } from '@/components/case/kit'
import { MomentumFlow } from '@/components/figures/momentum-flow'
import { Pipeline } from '@/components/figures/pipeline'
import { momentum as m } from '@/data/projects/momentum'
import { getEntry } from '@/content/work-index'

const SLUG = 'momentum'
const STATE = [
  ['Working', ['Mobile interface with chat and a world widget', 'FastAPI server running locally', 'Retrieval with sentence-transformers and FAISS', 'Claude replies and nudges', 'Live weather and news endpoints']],
  ['Simulated', ['Location, battery, focus and sleep signals', 'Replies in the public demo when no backend is connected']],
  ['Not built yet', ['Live calendar and wearable connections', 'An evaluated rule for when to stay quiet', 'Production deployment']],
] as const

export function MomentumStudy() {
  const e = getEntry(SLUG)
  return (
    <article>
      <div id="demo" className="wrap grid scroll-mt-20 gap-12 pb-20 pt-8 lg:grid-cols-12 lg:pb-24 lg:pt-14">
        <header className="lg:col-span-7">
          <Crumb slug={SLUG} />
          <h1 className="t-hero rise mt-10 max-w-[6em] lg:mt-16">{e.question}</h1>
          <p className="t-lead mt-7 max-w-[34rem]">
            A calendar knows when the deadline is. A phone knows you’ve been scrolling for an hour. MOMentum is a personal
            assistant I built that puts those together and speaks up at the right moment. It started at the UC San Diego ×
            Y Combinator hackathon.
          </p>
          <Stack slug={SLUG} className="mt-8" />
          <Metrics className="mt-12 lg:!grid-cols-2" rows={[['2', 'core endpoints: /chat and /nudge'], ['384-d', 'sentence embeddings in a FAISS index'], ['4', 'memories retrieved per question'], ['Offline', 'fallback keeps the public demo usable']]} />
        </header>
        <div className="lg:col-span-4 lg:col-start-9">
          <iframe title="MOMentum interactive prototype" src={`${m.localDemo}?embed=1`} className="mx-auto h-[760px] w-full max-w-[390px] bg-ink" />
          <p className="t-small mx-auto mt-3 max-w-[390px] text-muted-foreground">Tap around. This version uses offline replies.</p>
        </div>
      </div>

      <Section kicker="How it decides" title="One context block, two ways to speak" className="border-t border-border bg-ivory" lead="Chat answers when you ask. The nudge endpoint runs from the same context without being asked. Pick a moment to follow a request.">
        <MomentumFlow />
        <p className="t-small mt-8 text-muted-foreground">Illustrative requests written for this page, following the structure of the real backend.</p>
      </Section>

      <Band>
        <Section kicker="Architecture" title="Inside the backend" lead="A small Python service with one job per module: shape the context, retrieve memory, assemble the prompt and call the model.">
          <Pipeline
            label="MOMentum architecture"
            steps={[
              { title: 'Context', tool: 'context.py', body: 'The frontend sends its current state. The backend formats it into a fixed text block so every prompt has the same structure.', spec: [['Fields', 'Location, battery, tasks, focus, screen time, sleep, steps'], ['Nudge view', 'A slimmer block focused on actionable signals']] },
              { title: 'Retrieval', tool: 'rag.py · all-MiniLM-L6-v2 · FAISS', body: 'A personal knowledge base is embedded once at startup. Each question is embedded the same way and matched to its closest memories.', code: `emb = model.encode(chunks)
emb = emb / norm(emb)          # unit vectors
index = faiss.IndexFlatIP(dim) # cosine similarity
index.add(emb)
_, ids = index.search(query, top_k=4)` },
              { title: 'Prompt', tool: 'main.py', body: 'A system prompt fixes the persona and length. The user turn carries the current context, the retrieved memories and the question.', spec: [['Persona', 'Warm, direct, specific'], ['Chat length', '2–4 sentences, 300 tokens max'], ['Nudge length', 'At most 2 sentences, 100 tokens max']] },
              { title: 'Generate', tool: 'Claude API', body: 'Claude writes the reply from only that assembled context. If no API key or retrieval model is available, the server returns a scripted fallback.', spec: [['Validation', 'Pydantic request models'], ['Health', 'GET /health']] },
              { title: 'Interface', tool: 'JavaScript · GitHub Pages', body: 'A mobile-first phone interface shows tasks, chat and nudges, plus a world widget fed by live weather and news endpoints with their own fallbacks.', spec: [['Weather', 'Open-Meteo'], ['News', 'Hacker News via Algolia']] },
            ]}
          />
        </Section>
      </Band>

      <section className="border-b border-border">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-3 lg:py-24">
          {STATE.map(([t, items], i) => (
            <div key={t}>
              <h2 className="t-2">
                <span className="mr-3 inline-block size-3 rounded-full border border-primary align-middle" style={{ background: ['var(--primary)', 'linear-gradient(90deg,var(--primary) 50%,transparent 50%)', 'transparent'][i] }} />
                {t}
              </h2>
              <ul className="mt-5">{items.map((x) => <li key={x} className="t-body border-t border-border py-3 text-muted-foreground">{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <Section kicker="Open questions" title="What I’d do next">
        <Points
          items={[
            ['Give nudges memory', 'Nudges don’t use retrieval yet. I’d pass the current state to the retriever so a nudge can draw on routines and goals.'],
            ['Connect one real source', 'Replace the demo student’s knowledge base with a real calendar from start to finish, using the existing add-to-index path.'],
            ['Measure the timing', 'Host the backend and evaluate retrieval quality and whether nudges actually help, including when staying quiet is better.'],
          ]}
        />
      </Section>
      <NextCase slug={SLUG} />
    </article>
  )
}
