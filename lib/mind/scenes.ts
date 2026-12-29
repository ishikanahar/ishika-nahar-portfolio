/**
 * Choreography for the homepage stage.
 *
 * One WebGL canvas (the cortex) and one 2D canvas (the signal lines) sit
 * behind the page. Every section marked `data-scene` has an entry here, and
 * scroll position interpolates between neighbours.
 */

export type SceneId =
  | 'hero'
  | 'rangel'
  | 'sternson'
  | 'decoding'
  | 'recording'
  | 'care'
  | 'demos'
  | 'explore'
  | 'experience'
  | 'outside'
  | 'contact'

export interface BrainPose {
  /** centre, as a fraction of the viewport */
  x: number
  y: number
  /** front-to-back length in px, as a fraction of `unit` (see poseUnit) */
  s: number
  yaw: number
  pitch: number
  /** overall opacity */
  a: number
  /** 0 = porcelain solid, 1 = translucent */
  glass: number
  /** 0 = lit for paper, 1 = lit for deep green */
  dark: number
  /** impulse strength */
  pulse: number
}

type Pair = { desk: BrainPose; mob: BrainPose }

const deg = Math.PI / 180
const pose = (
  x: number,
  y: number,
  s: number,
  yaw: number,
  pitch: number,
  a = 1,
  glass = 0,
  dark = 0,
  pulse = 1,
): BrainPose => ({ x, y, s, yaw: yaw * deg, pitch: pitch * deg, a, glass, dark, pulse })

export const POSES: Record<SceneId, Pair> = {
  hero: {
    desk: pose(0.672, 0.385, 0.9, -62, 12),
    mob: pose(0.4, 0.23, 1.02, -62, 12),
  },
  rangel: {
    desk: pose(0.11, 0.56, 1.3, -40, 20, 1, 0.8),
    mob: pose(0.5, 0.2, 1.25, -40, 20, 0.5, 0.85),
  },
  sternson: {
    desk: pose(1.02, 0.12, 1.2, 10, 48, 0.12, 1, 0, 0),
    mob: pose(0.9, 0.1, 1.1, 10, 48, 0, 1, 0, 0),
  },
  decoding: {
    desk: pose(0.93, 0.2, 1.25, 60, 28, 0.34, 1, 1, 0.5),
    mob: pose(0.8, 0.12, 1.2, 60, 28, 0.22, 1, 1, 0.4),
  },
  recording: {
    desk: pose(1.06, 0.3, 1.4, 90, 20, 0.1, 1, 1, 0),
    mob: pose(1, 0.12, 1.2, 90, 20, 0, 1, 1, 0),
  },
  care: {
    desk: pose(1.1, 0.4, 1.1, 120, 10, 0, 1, 0, 0),
    mob: pose(1, 0.2, 1.1, 120, 10, 0, 1, 0, 0),
  },
  demos: {
    desk: pose(0.9, 0.5, 0.9, 270, 14, 0, 1, 0, 0),
    mob: pose(0.6, 0.3, 0.9, 270, 14, 0, 1, 0, 0),
  },
  explore: {
    desk: pose(0.515, 0.53, 0.86, 298, 14),
    mob: pose(0.5, 0.26, 0.98, 298, 14),
  },
  experience: {
    desk: pose(0.18, 0.74, 0.6, 330, 26, 1, 0.15),
    mob: pose(0.85, 0.15, 0.6, 330, 26, 0.16, 0.7, 0, 0.3),
  },
  outside: {
    desk: pose(-0.2, 0.7, 0.6, 330, 26, 0, 1, 0, 0),
    mob: pose(-0.2, 0.4, 0.6, 330, 26, 0, 1, 0, 0),
  },
  contact: {
    desk: pose(0.72, 0.48, 0.54, 298, 16, 1, 0.45, 1),
    mob: pose(0.72, 0.18, 0.56, 298, 16, 0.8, 0.5, 1),
  },
}

/** Pixel size that a pose's `s` is measured against. */
export function poseUnit(w: number, h: number) {
  return w < 768 ? Math.min(w * 0.98, h * 0.62) : Math.min(h * 0.88, w * 0.56)
}

export function mixPose(a: BrainPose, b: BrainPose, t: number): BrainPose {
  const m = (p: number, q: number) => p + (q - p) * t
  return {
    x: m(a.x, b.x),
    y: m(a.y, b.y),
    s: m(a.s, b.s),
    yaw: m(a.yaw, b.yaw),
    pitch: m(a.pitch, b.pitch),
    a: m(a.a, b.a),
    glass: m(a.glass, b.glass),
    dark: m(a.dark, b.dark),
    pulse: m(a.pulse, b.pulse),
  }
}

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
export const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}
