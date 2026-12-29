'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const MOMENTS = [
  { label: 'On the bus', state: { location: 'bus to campus', battery: 64, focus: 58, done: '1/5' }, chat: 'What should I do right now?', memory: ['On the bus, the user has 20–30 minutes of unstructured time.', 'The user needs to email their professor.', 'The user prefers short, direct advice.', 'The lab report is due Friday.'], reply: 'You have about 20 minutes. Use them to email your professor, then rest before class.', nudge: 'You have 20 minutes before campus. Send that email to your professor now.' },
  { label: 'Low battery', state: { location: 'library', battery: 16, focus: 70, done: '2/5' }, chat: 'Anything I should handle before 4 PM?', memory: ['The user studies best at the library between 2 and 6 PM.', 'The user has a COGS assignment due tonight.', 'The user tends to leave tasks for the last two hours.', 'The user has a group meeting tomorrow.'], reply: 'Charge your phone and finish one section of the COGS draft. You’re at your best study spot already.', nudge: 'Charge your phone now so it’s ready for the afternoon study block.' },
  { label: 'Home at night', state: { location: 'home', battery: 80, focus: 38, done: '3/5' }, chat: 'I can’t focus. Help?', memory: ['At home in the evening, distractions tend to spike.', 'Phone checks peak between 8 and 10 PM.', 'Screen time is above the daily limit.', 'The user slept 6.5 hours last night.'], reply: 'Evenings at home are your peak distraction time and sleep ran short. Try 15 quiet minutes on the draft, then stop.', nudge: 'Put the phone in another room and open the COGS draft for 15 minutes.' },
]

export function MomentumFlow() {
  const [m, setM] = useState(0)
  const [mode, setMode] = useState<'chat' | 'nudge'>('nudge')
  const x = MOMENTS[m]
  const chain = mode === 'chat'
    ? [['POST /chat', 'Request'], ['MiniLM', 'Embed question'], ['FAISS', 'Top-4 memories'], ['Prompt', 'State + memory'], ['Claude', 'Reply']]
    : [['POST /nudge', 'Trigger'], ['Context', 'Actionable signals'], ['Prompt', 'One action'], ['Claude', 'Nudge']]
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap" role="group" aria-label="Moment">
          {MOMENTS.map((y, i) => <button key={y.label} type="button" className="seg" aria-pressed={i === m} onClick={() => setM(i)}>{y.label}</button>)}
        </div>
        <div className="flex" role="group" aria-label="Endpoint">
          <button type="button" className="seg" aria-pressed={mode === 'nudge'} onClick={() => setMode('nudge')}>Nudge endpoint</button>
          <button type="button" className="seg" aria-pressed={mode === 'chat'} onClick={() => setMode('chat')}>Chat endpoint</button>
        </div>
      </div>
      <ol className="mt-6 flex flex-wrap items-stretch gap-2" aria-label="Request path">
        {chain.map(([a, b], i) => (
          <li key={a} className={cn('min-w-[8rem] flex-1 border px-3 py-2.5', i === chain.length - 1 ? 'border-[color:var(--signal)]' : 'border-border bg-card')}>
            <span className="block font-mono text-[0.82rem]">{a}</span>
            <span className="t-small text-muted-foreground">{b}</span>
          </li>
        ))}
      </ol>
      <div className="mt-6 grid gap-6 lg:grid-cols-3" aria-live="polite">
        <div className="min-w-0">
          <p className="t-mono mb-2 text-muted-foreground">Context sent</p>
          <pre className="overflow-x-auto bg-card px-4 py-3 font-mono text-[0.76rem] leading-relaxed">{`{
  "location": "${x.state.location}",
  "battery": ${x.state.battery},
  "focus_score": ${x.state.focus},
  "tasks": "${x.state.done}",
  "next_deadline": "COGS due 11:59 PM"
}`}</pre>
        </div>
        <div className="min-w-0">
          <p className="t-mono mb-2 text-muted-foreground">{mode === 'chat' ? 'Retrieved memory' : 'What the prompt asks'}</p>
          {mode === 'chat' ? (
            <ul className="border-b border-border">{x.memory.map((t) => <li key={t} className="t-small border-t border-border py-2">{t}</li>)}</ul>
          ) : (
            <p className="t-body text-muted-foreground">The single highest-leverage action right now, given location, time, energy and pending tasks. Two sentences at most, naming the actual task.</p>
          )}
        </div>
        <div className="min-w-0">
          <p className="t-mono mb-2 text-muted-foreground">{mode === 'chat' ? `User: “${x.chat}”` : 'Nudge on the phone'}</p>
          <p className="border-l-2 border-[color:var(--signal)] bg-card px-4 py-4 font-display text-[1.35rem] leading-snug">{mode === 'chat' ? x.reply : x.nudge}</p>
        </div>
      </div>
    </div>
  )
}
