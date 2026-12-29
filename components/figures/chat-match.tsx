'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const EXAMPLES = [
  {
    label: 'Exact keyword',
    ask: 'I want to learn machine learning.',
    hits: ['machine learning'],
    course: 'Introduction to Machine Learning',
    ok: true,
  },
  {
    label: 'In their own words',
    ask: 'How does ChatGPT predict the next token? I’d like to understand neural networks.',
    hits: ['chat', 'next'],
    course: 'Customer Support Chat Etiquette',
    ok: false,
  },
  {
    label: 'After adding related terms',
    ask: 'How does ChatGPT predict the next token? I’d like to understand neural networks.',
    hits: ['neural networks', 'token', 'ChatGPT'],
    course: 'Introduction to Machine Learning',
    ok: true,
  },
]

const BASE = ['machine learning', 'supervised learning', 'regression']
const EXTRA = ['neural networks', 'token', 'ChatGPT', 'prediction', 'LLM']

export function ChatMatch() {
  const [i, setI] = useState(1)
  const e = EXAMPLES[i]
  const tags = i === 2 ? [...BASE, ...EXTRA] : BASE
  return (
    <div>
      <div className="flex flex-wrap">
        {EXAMPLES.map((x, k) => (
          <button key={x.label} type="button" className="seg" aria-pressed={i === k} onClick={() => setI(k)}>{x.label}</button>
        ))}
      </div>
      <div className="mt-6 grid gap-x-12 gap-y-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7" aria-live="polite">
          <div className="ml-auto max-w-[85%] bg-foreground px-5 py-4 text-background">
            <p className="t-mono opacity-70">Learner</p>
            <p className="t-lead mt-1">{e.ask}</p>
          </div>
          <div className={cn('max-w-[85%] border-l-2 bg-secondary px-5 py-4', e.ok ? 'border-primary' : 'border-[color:var(--signal)]')}>
            <p className="t-mono text-muted-foreground">Assistant · suggested course</p>
            <p className="font-display mt-1 text-[1.6rem] leading-tight">{e.course}</p>
            <p className={cn('t-small mt-2', e.ok ? 'text-primary' : 'text-[color:var(--signal-ink)]')}>
              {e.ok ? 'Good match' : 'Poor match. The learner described the idea without using its name.'}
            </p>
          </div>
        </div>
        <div className="lg:col-span-5">
          <p className="t-mono text-muted-foreground">Metadata for “Introduction to Machine Learning”</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {tags.map((t) => {
              const hit = e.hits.includes(t)
              return <li key={t} className={cn('border px-2.5 py-1 text-[0.85rem] transition-colors', hit ? 'border-[color:var(--signal)] bg-[color:var(--signal)] text-ivory' : EXTRA.includes(t) ? 'border-primary text-primary' : 'border-border text-muted-foreground')}>{t}</li>
            })}
          </ul>
          <p className="t-small mt-4 text-muted-foreground">
            {i === 2
              ? 'Adding the words people actually use lets a conversational request reach the right course.'
              : i === 1
                ? 'None of the metadata appears in the request, so the assistant falls back on a weaker course.'
                : 'When a learner already knows the term, the match works.'}
          </p>
        </div>
      </div>
    </div>
  )
}
