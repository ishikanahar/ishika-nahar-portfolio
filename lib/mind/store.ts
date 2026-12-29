/**
 * Small external store shared by the stage, the hero controls and the
 * explorer. Animation code reads the mutable object directly every frame;
 * React components subscribe through `useMind`.
 */
import { useSyncExternalStore } from 'react'

export type RenderMode = 'loading' | 'webgl' | 'fallback'

export interface MindState {
  paused: boolean
  mode: RenderMode
  /** pathway indices lit by the explorer; null = ordinary activity */
  focus: number[] | null
  /** extra rotation requested by the explorer */
  focusYaw: number
  focusPitch: number
  chapter: string
}

let state: MindState = {
  paused: false,
  mode: 'loading',
  focus: null,
  focusYaw: 0,
  focusPitch: 0,
  chapter: 'hero',
}
const subs = new Set<() => void>()

export const mind = {
  get: () => state,
  set(patch: Partial<MindState>) {
    let changed = false
    for (const k in patch) {
      const key = k as keyof MindState
      if (state[key] !== patch[key]) changed = true
    }
    if (!changed) return
    state = { ...state, ...patch }
    subs.forEach((f) => f())
  },
  subscribe(f: () => void) {
    subs.add(f)
    return () => {
      subs.delete(f)
    }
  },
}

const server = state
export function useMind<T>(pick: (s: MindState) => T): T {
  return useSyncExternalStore(
    mind.subscribe,
    () => pick(state),
    () => pick(server),
  )
}

/** Drag / keyboard rotation, with inertia and a slow return to the composed pose. */
export const spin = { yaw: 0, pitch: 0, vy: 0, vp: 0, held: false, idle: 0 }

export function nudgeSpin(dy: number, dp: number) {
  spin.vy += dy
  spin.vp += dp
  spin.idle = 0
}

export function stepSpin(dt: number) {
  if (!spin.held) {
    spin.yaw += spin.vy * dt
    spin.pitch += spin.vp * dt
    const f = Math.exp(-2.6 * dt)
    spin.vy *= f
    spin.vp *= f
    spin.idle += dt
    if (spin.idle > 1.6) {
      const back = 1 - Math.exp(-0.9 * dt)
      // unwind the short way round
      const full = Math.PI * 2
      const target = Math.round(spin.yaw / full) * full
      spin.yaw += (target - spin.yaw) * back
      spin.pitch += (0 - spin.pitch) * back
    }
  }
  spin.pitch = Math.max(-0.9, Math.min(0.9, spin.pitch))
}
