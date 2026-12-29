'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

type P = { id: string; cat: 'charger' | 'earbuds'; name: string; price: number; stars: number | null; warranty: boolean; planet: number; people: number }

const PRODUCTS: P[] = [
  { id: 'a', cat: 'charger', name: 'Budget USB-C charger', price: 15, stars: 4.3, warranty: false, planet: -0.5, people: 0 },
  { id: 'b', cat: 'charger', name: 'Warrantied charger', price: 19, stars: 4.7, warranty: true, planet: 0.5, people: 0 },
  { id: 'c', cat: 'charger', name: 'Unlabeled charger', price: 8, stars: null, warranty: false, planet: 0, people: 0 },
  { id: 'd', cat: 'earbuds', name: 'Sturdy earbuds', price: 12, stars: 4.2, warranty: true, planet: 0, people: 0 },
  { id: 'e', cat: 'earbuds', name: 'Premium earbuds', price: 19, stars: 4.6, warranty: true, planet: 2, people: 1.5 },
  { id: 'f', cat: 'earbuds', name: '3-pack earbuds', price: 6, stars: 2.6, warranty: false, planet: -1.5, people: -1 },
]
const REPAIR = { charger: 12, earbuds: 10 }

export function scoreOf(p: P) {
  if (p.stars == null) return null
  const raw = Math.max(-2.5, Math.min(2.5, (p.stars - 3) * 1.25))
  const lasts = p.warranty ? Math.min(2.5, raw + 1) : raw
  return { lasts, planet: p.planet, people: p.people, total: lasts + p.planet + p.people }
}
const fmt = (v: number) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1)

type Own = 'none' | 'works' | 'broken'

/** The recommendation rules from the Designed to Expire site. */
export function evaluate(p: P, budget: number, own: Own) {
  const shelf = PRODUCTS.filter((q) => q.cat === p.cat)
  const inBudget = shelf.filter((q) => scoreOf(q) && q.price <= budget).sort((a, b) => scoreOf(b)!.total - scoreOf(a)!.total)
  const best = inBudget[0]
  const s = scoreOf(p)
  const rep = REPAIR[p.cat]
  const worth = rep <= 0.6 * p.price
  let rule: number
  let badge: string
  let why: string
  if (own === 'works') [rule, badge, why] = [0, 'Skip', 'You already own one that works. The greenest purchase is the one you don’t make.']
  else if (own === 'broken' && worth) [rule, badge, why] = [1, 'Fix', `Fixing yours for about $${rep} beats buying new for $${p.price}.`]
  else if (!s) [rule, badge, why] = [2, '?', `No ratings or company records, so DTE won’t guess.${best ? ` Try the ${best.name.toLowerCase()}.` : ''}`]
  else if (p.price > budget) [rule, badge, why] = [3, '$', `$${p.price - budget} over this week’s budget.${best ? ` Best you can afford: ${best.name.toLowerCase()}.` : ' Better to wait.'}`]
  else if (s.total >= scoreOf(best)!.total - 0.25) [rule, badge, why] = [4, '+1', scoreOf(best)!.total < 0 ? 'Everything in budget scores below zero. This is the least harmful one.' : 'The longest-lasting pick you can afford.']
  else [rule, badge, why] = [5, '−1', `The ${best.name.toLowerCase()} scores higher (${fmt(scoreOf(best)!.total)} vs ${fmt(s.total)}) and fits your budget.`]
  if (own === 'broken' && !worth) why = `Yours isn’t worth fixing at $${rep}. ${why}`
  return { shelf, s, rule, badge, why, best }
}

export const RULES = [
  'Already own one that works → skip',
  'Repair costs ≤ 60% of new → repair',
  'Not enough evidence → no guess',
  'Over the weekly budget → suggest cheaper',
  'Within 0.25 of the best affordable score → +1',
  'Otherwise → −1 and point to the better option',
]

export function LeafEngine() {
  const [id, setId] = useState('a')
  const [budget, setBudget] = useState(20)
  const [own, setOwn] = useState<Own>('none')
  const p = PRODUCTS.find((x) => x.id === id)!
  const r = evaluate(p, budget, own)

  return (
    <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12 xl:gap-x-12">
      <div className="lg:col-span-4">
        {(['charger', 'earbuds'] as const).map((cat) => (
          <div key={cat} className="mb-5">
            <p className="t-mono mb-1.5 text-muted-foreground">{cat === 'charger' ? 'Chargers' : 'Wired earbuds'}</p>
            {PRODUCTS.filter((x) => x.cat === cat).map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)} className={cn('flex w-full cursor-pointer justify-between border-t py-2.5 text-left transition-colors', x.id === id ? 'border-[color:var(--signal)] font-medium' : 'border-border text-muted-foreground hover:text-foreground')}>
                {x.name}<span className="t-mono self-center">${x.price}</span>
              </button>
            ))}
          </div>
        ))}
        <label className="block">
          <span className="flex justify-between text-[0.9rem]">Weekly budget left <span className="font-display text-xl">${budget}</span></span>
          <input type="range" className="range mt-1" min={5} max={30} value={budget} onChange={(e) => setBudget(+e.target.value)} />
        </label>
        <div className="mt-3 flex flex-wrap" role="group" aria-label="What you already own">
          {([['none', 'Don’t own one'], ['works', 'Mine works'], ['broken', 'Mine broke']] as const).map(([k, l]) => (
            <button key={k} type="button" className="seg" aria-pressed={own === k} onClick={() => setOwn(k)}>{l}</button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-4" aria-live="polite">
        <div className={cn('grid min-h-44 place-items-center py-6 border', r.badge === '+1' ? 'border-primary bg-accent' : r.badge === '−1' ? 'border-[color:var(--signal)] bg-[color:color-mix(in_srgb,var(--signal)_12%,transparent)]' : 'border-border bg-card')}>
          <div className="text-center">
            <p className="t-mono text-muted-foreground">On the lens</p>
            <p className={cn('font-display text-[4.5rem] font-light leading-none tracking-[-0.04em]', r.badge === '+1' && 'text-primary', r.badge === '−1' && 'text-[color:var(--signal-ink)]')}>{r.badge}</p>
          </div>
        </div>
        <p className="t-lead mt-4 min-h-[4.8rem]">{r.why}</p>
      </div>

      <div className="space-y-7 lg:col-span-4">
        <div>
          <p className="t-mono mb-2 text-muted-foreground">Score</p>
          {r.s ? (
            <dl>
              {([['Lasts', r.s.lasts], ['Planet', r.s.planet], ['People', r.s.people]] as const).map(([l, v]) => (
                <div key={l} className="grid grid-cols-[4rem_1fr_2.6rem] items-center gap-3 py-1 text-[0.9rem]">
                  <dt>{l}</dt>
                  <dd className="relative h-2 bg-secondary">
                    <span className="absolute inset-y-0 left-1/2 w-px bg-foreground/40" />
                    <span className={cn('absolute inset-y-0 transition-all duration-500', v >= 0 ? 'bg-primary' : 'bg-[color:var(--signal)]')} style={{ left: v >= 0 ? '50%' : `${50 + (v / 2.5) * 50}%`, width: `${(Math.abs(v) / 2.5) * 50}%` }} />
                  </dd>
                  <dd className="t-mono text-right">{fmt(v)}</dd>
                </div>
              ))}
              <div className="mt-1 flex justify-between border-t border-border pt-1.5 font-medium"><dt>Total</dt><dd className="t-mono self-center">{fmt(r.s.total)}</dd></div>
            </dl>
          ) : <p className="t-body text-muted-foreground">No score without evidence.</p>}
        </div>
        <div>
          <p className="t-mono mb-2 text-muted-foreground">Rule that fired</p>
          <ol>
            {RULES.map((x, k) => (
              <li key={x} className={cn('border-l-2 py-1 pl-3 text-[0.85rem] leading-snug', k === r.rule ? 'border-[color:var(--signal)] text-foreground' : 'border-border text-muted-foreground')}>{x}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
