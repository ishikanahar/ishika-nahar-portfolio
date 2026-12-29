'use client'

import { useState } from 'react'
import { ScaledFrame } from '@/components/figures/scaled-frame'

const VIEWS = [
  ['#top', '3D glasses'],
  ['#store', 'In the store'],
  ['#videos', 'Footage'],
  ['#engine', 'Behind the lens'],
  ['#build', 'Score it yourself'],
] as const

/** The live Designed to Expire prototype, shown zoomed out so the glasses and store fit on screen. */
export function DteDemo() {
  const [hash, setHash] = useState<string>('#top')
  return (
    <div>
      <div className="no-bar mb-4 flex overflow-x-auto" role="group" aria-label="Jump to a part of the prototype">
        {VIEWS.map(([h, l]) => (
          <button key={l} type="button" className="seg shrink-0 whitespace-nowrap" aria-pressed={hash === h} onClick={() => setHash(h)}>
            {l}
          </button>
        ))}
      </div>
      <ScaledFrame
        title="Designed to Expire interactive prototype"
        src={`https://dte8.netlify.app/${hash}`}
        width={1360}
        className="h-[min(82vh,820px)] min-h-[30rem] border border-border bg-[#eaf1ec]"
      />
      <p className="t-small mt-3 text-muted-foreground">
        The live prototype I built for SYN 100. Drag the glasses, or scroll inside the frame to keep going. Scores are samples.
      </p>
    </div>
  )
}
