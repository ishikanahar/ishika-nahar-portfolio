'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const BARS = [
  { label: 'Held-out trials', value: 71.3, note: '70/30 split' },
  { label: 'Labels shuffled', value: 47.2, note: 'mean of 200 shuffles' },
]

/** The reader commits to a guess before seeing how the decoder did. */
export function DecoderReveal() {
  const [guess, setGuess] = useState<number | null>(null)
  const open = guess !== null

  return (
    <div className="mt-7">
      <p className="font-medium">How often was it right? Take a guess first.</p>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {[50, 70, 90].map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={guess === g}
            onClick={() => setGuess(g)}
            className={cn('btn btn-line min-w-24', guess === g && 'border-[color:var(--signal)] text-[color:var(--signal-ink)]')}
          >
            About {g}%
          </button>
        ))}
      </div>
      <div aria-live="polite" className="min-h-[10.5rem] pt-4">
        {open && (
          <div className="rise">
            {BARS.map((b, i) => (
              <div key={b.label} className="mb-3.5 grid grid-cols-[8.5rem_1fr_3.6rem] items-center gap-3">
                <p className="text-[0.92rem] leading-tight">
                  {b.label}
                  <span className="t-mono block text-muted-foreground">{b.note}</span>
                </p>
                <div className="relative h-px bg-border">
                  <div
                    className="absolute -top-[3px] h-[7px]"
                    style={{ width: `${b.value}%`, background: i ? 'var(--muted-foreground)' : 'var(--signal)' }}
                  />
                  {guess !== null && i === 0 && (
                    <span className="absolute -top-2.5 h-5 border-l border-foreground" style={{ left: `${guess}%` }} title="Your guess" />
                  )}
                </div>
                <p className="font-display text-xl">{b.value}%</p>
              </div>
            ))}
            <p className="t-small text-muted-foreground">
              Five-fold cross-validation gave 75.2% ± 3.9. None of the 200 shuffled runs reached the real score. The
              thin mark is your guess.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
