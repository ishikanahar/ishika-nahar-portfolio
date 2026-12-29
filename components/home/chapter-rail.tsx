'use client'

import { useMind } from '@/lib/mind/store'
import { cn } from '@/lib/utils'

const CHAPTERS = [
  { label: 'Introduction', href: '#main', scenes: ['hero'] },
  { label: 'Research', href: '#research', scenes: ['rangel', 'sternson'] },
  { label: 'Building', href: '#building', scenes: ['care', 'decoding', 'recording', 'demos', 'explore'] },
  { label: 'Experience', href: '#experience', scenes: ['experience'] },
  { label: 'Outside the lab', href: '#outside', scenes: ['outside'] },
  { label: 'Contact', href: '#contact', scenes: ['contact'] },
]
const DARK = ['decoding', 'recording', 'contact']

/** Narrative progress, also a set of ordinary jump links. */
export function ChapterRail() {
  const chapter = useMind((s) => s.chapter)
  return (
    <nav
      aria-label="Chapters"
      data-tone={DARK.includes(chapter) ? 'dark' : undefined}
      className={cn(
        'fixed right-4 top-1/2 z-20 hidden -translate-y-1/2 text-foreground transition-opacity duration-500 xl:block',
        (chapter === 'outside' || chapter === 'hero') && 'pointer-events-none opacity-0',
      )}
    >
      <ol>
        {CHAPTERS.map((c) => {
          const on = c.scenes.includes(chapter)
          return (
            <li key={c.label}>
              <a
                href={c.href}
                aria-label={c.label}
                aria-current={on ? 'step' : undefined}
                className="group flex h-8 items-center justify-end gap-3"
              >
                <span className="t-mono bg-background px-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {c.label}
                </span>
                <span className={cn('h-px transition-all duration-500', on ? 'w-8 bg-[color:var(--signal)]' : 'w-3.5 bg-foreground/45')} />
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
