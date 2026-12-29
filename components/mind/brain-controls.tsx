'use client'

import { useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { mind, nudgeSpin, spin, useMind } from '@/lib/mind/store'
import { cn } from '@/lib/utils'

/**
 * Transparent region over the brain that turns drags and arrow keys into
 * rotation. Vertical touch gestures still scroll the page.
 */
export function BrainGrab({ className, label }: { className?: string; label: string }) {
  const last = useRef({ x: 0, y: 0, t: 0 })

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    spin.held = true
    spin.vy = spin.vp = 0
    last.current = { x: e.clientX, y: e.clientY, t: performance.now() }
  }
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!spin.held) return
    const now = performance.now()
    const dt = Math.max(8, now - last.current.t) / 1000
    const dy = (e.clientX - last.current.x) * 0.0062
    const dp = e.pointerType === 'mouse' ? (e.clientY - last.current.y) * 0.0045 : 0
    spin.yaw += dy
    spin.pitch += dp
    spin.vy = spin.vy * 0.6 + (dy / dt) * 0.4
    spin.vp = spin.vp * 0.6 + (dp / dt) * 0.4
    last.current = { x: e.clientX, y: e.clientY, t: now }
  }
  const up = () => {
    spin.held = false
    spin.idle = 0
  }
  const key = (e: KeyboardEvent) => {
    const step = 1.5
    const map: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    }
    const d = map[e.key]
    if (!d) return
    e.preventDefault()
    nudgeSpin(d[0], d[1])
  }

  return (
    <div
      role="application"
      tabIndex={0}
      aria-label={label}
      className={cn('cursor-grab touch-pan-y select-none active:cursor-grabbing', className)}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onLostPointerCapture={up}
      onKeyDown={key}
    />
  )
}

export function PauseButton({ className }: { className?: string }) {
  const paused = useMind((s) => s.paused)
  return (
    <button
      type="button"
      aria-pressed={paused}
      onClick={() => mind.set({ paused: !paused })}
      className={cn(
        't-mono inline-flex min-h-9 cursor-pointer items-center gap-2 text-muted-foreground hover:text-foreground',
        className,
      )}
    >
      <svg viewBox="0 0 10 10" className="size-2.5 fill-current" aria-hidden="true">
        {paused ? <path d="M1.5 0 9.5 5l-8 5z" /> : <path d="M1 0h2.8v10H1zM6.2 0H9v10H6.2z" />}
      </svg>
      {paused ? 'Resume motion' : 'Pause motion'}
    </button>
  )
}
