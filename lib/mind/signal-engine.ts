/**
 * The signal: 28 lines that never disappear between sections, they only change
 * shape. Surface paths on the cortex become oscillations, then trajectories,
 * a spike raster, a processing pipeline, a timeline, a water ripple and a
 * mountain ridge.
 *
 * Every shape is a "target" that writes screen-space points. During a scene
 * change the engine interpolates between two targets, point by point.
 * All shapes are synthetic; nothing here is recorded data.
 */
import type { Pathways } from './cortex'
import { CAM_Z, VIEW_H, MAX_PULSES, type PulseSlot } from './brain-engine'
import { clamp01, smooth, type BrainPose, type SceneId } from './scenes'

export const LINES = 28
export const PTS = 112
const N = LINES * PTS
const TAU = Math.PI * 2

type RGB = [number, number, number]
const EMERALD: RGB = [31, 106, 84]
const MINT: RGB = [169, 216, 193]
const COPPER: RGB = [184, 107, 72]
const AMBER: RGB = [238, 158, 112]
const WHITE: RGB = [240, 250, 246]

const hash = (a: number, b = 0) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
  return s - Math.floor(s)
}
const mixc = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
]

class Shape {
  x = new Float32Array(N)
  y = new Float32Array(N)
  a = new Float32Array(N)
  /** per line */
  w = new Float32Array(LINES)
  warm = new Float32Array(LINES)
  /** whole shape */
  tick = 0
  tickH = 0
  flow = 0
  fill = 0
  white = 0
  reset() {
    this.a.fill(0)
    this.w.fill(1)
    this.warm.fill(0)
    this.tick = this.tickH = this.flow = this.fill = this.white = 0
  }
}

export interface Box {
  left: number
  top: number
  width: number
  height: number
}

export interface Frame {
  time: number
  dt: number
  from: SceneId
  to: SceneId
  mix: number
  pose: BrainPose
  px: number
  dark: number
  /** 0..1 progress through each scene */
  progress: (id: SceneId) => number
  box: (anchor: string) => Box | null
  focus: number[] | null
  moving: boolean
  showCortex: boolean
}

interface Impulse {
  line: number
  u: number
  v: number
  dir: 1 | -1
  tint: number
  gen: number
}

export class SignalEngine {
  private ctx: CanvasRenderingContext2D
  private A = new Shape()
  private B = new Shape()
  private X = new Float32Array(N)
  private Y = new Float32Array(N)
  private AL = new Float32Array(N)
  private paths: Pathways | null = null
  private w = 1
  private h = 1
  private impulses: Impulse[] = []
  private pending: { at: number; imp: Impulse }[] = []
  private nextSpawn = 0.6
  private floor = 0
  readonly slots: PulseSlot[] = Array.from({ length: MAX_PULSES }, () => ({ x: 0, y: 0, z: 0, w: 0, tint: 0 }))

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!
  }

  setPaths(p: Pathways) {
    this.paths = p
  }

  resize(w: number, h: number, dpr: number) {
    this.w = w
    this.h = h
    this.canvas.width = Math.round(w * dpr)
    this.canvas.height = Math.round(h * dpr)
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  /* ------------------------------ impulses ------------------------------ */

  stepImpulses(time: number, dt: number, focus: number[] | null) {
    const P = this.paths
    if (!P) return
    if (time > this.nextSpawn && this.impulses.length < 7) {
      const line = focus?.length
        ? focus[Math.floor(Math.random() * focus.length)]
        : Math.floor(Math.random() * P.count)
      this.impulses.push({
        line,
        u: 0,
        v: 0.34 + Math.random() * 0.2,
        dir: Math.random() > 0.5 ? 1 : -1,
        tint: Math.random() > 0.55 ? 1 : 0,
        gen: 0,
      })
      this.nextSpawn = time + (focus ? 0.35 : 0.85) + Math.random() * 0.7
    }
    for (let i = this.pending.length - 1; i >= 0; i--) {
      if (this.pending[i].at <= time) {
        this.impulses.push(this.pending[i].imp)
        this.pending.splice(i, 1)
      }
    }
    for (let i = this.impulses.length - 1; i >= 0; i--) {
      const m = this.impulses[i]
      m.u += m.v * dt
      if (m.u >= 1) {
        // where one path ends, a neighbour may answer a moment later
        if (m.gen < 2 && this.impulses.length + this.pending.length < 9) {
          const end = m.dir === 1 ? P.to[m.line] : P.from[m.line]
          for (let j = 0; j < P.count; j++) {
            if (j === m.line || (focus && !focus.includes(j))) continue
            const dir = P.from[j] === end ? 1 : P.to[j] === end ? -1 : 0
            if (dir && Math.random() < 0.55) {
              this.pending.push({
                at: time + 0.12 + Math.random() * 0.22,
                imp: { line: j, u: 0, v: m.v * 0.92, dir: dir as 1 | -1, tint: m.tint, gen: m.gen + 1 },
              })
            }
          }
        }
        this.impulses.splice(i, 1)
      }
    }
    for (let i = 0; i < MAX_PULSES; i++) {
      const s = this.slots[i]
      const m = this.impulses[i]
      if (!m) {
        s.w = 0
        continue
      }
      const u = m.dir === 1 ? m.u : 1 - m.u
      const f = u * (P.k - 1)
      const a = Math.min(P.k - 2, Math.floor(f))
      const t = f - a
      const o = (m.line * P.k + a) * 3
      s.x = P.p[o] + (P.p[o + 3] - P.p[o]) * t
      s.y = P.p[o + 1] + (P.p[o + 4] - P.p[o + 1]) * t
      s.z = P.p[o + 2] + (P.p[o + 5] - P.p[o + 2]) * t
      s.w = smooth(0, 0.12, m.u) * (1 - smooth(0.86, 1, m.u))
      s.tint = m.tint
    }
  }

  /** A still composition for reduced motion. */
  posedImpulses() {
    this.impulses = [
      { line: 1, u: 0.42, v: 0, dir: 1, tint: 1, gen: 0 },
      { line: 4, u: 0.6, v: 0, dir: 1, tint: 0, gen: 0 },
      { line: 8, u: 0.5, v: 0, dir: 1, tint: 1, gen: 0 },
    ]
    this.nextSpawn = Infinity
    this.stepImpulses(0, 0, null)
  }

  /* ------------------------------- targets ------------------------------ */

  private cortex(S: Shape, F: Frame, base: number) {
    const P = this.paths
    S.reset()
    S.flow = 0
    if (!P || !F.showCortex) return
    const { pose, px } = F
    const k = VIEW_H / this.h
    const s = (px * k) / 2
    const gx = (pose.x - 0.5) * this.w * k
    const gy = (0.5 - pose.y) * this.h * k
    const cy = Math.cos(pose.yaw)
    const sy = Math.sin(pose.yaw)
    const cp = Math.cos(pose.pitch)
    const sp = Math.sin(pose.pitch)
    for (let l = 0; l < LINES; l++) {
      const lit = F.focus ? F.focus.includes(l) : false
      S.w[l] = lit ? 2 : 0.9
      S.warm[l] = lit ? 1 : 0
      const b = F.focus ? (lit ? 0.95 : 0.05) : base
      for (let j = 0; j < PTS; j++) {
        const f = (j / (PTS - 1)) * (P.k - 1)
        const a = Math.min(P.k - 2, Math.floor(f))
        const t = f - a
        const o = (l * P.k + a) * 3
        const x = P.p[o] + (P.p[o + 3] - P.p[o]) * t
        const y = P.p[o + 1] + (P.p[o + 4] - P.p[o + 1]) * t
        const z = P.p[o + 2] + (P.p[o + 5] - P.p[o + 2]) * t
        const x1 = x * cy + z * sy
        const z1 = -x * sy + z * cy
        const y2 = y * cp - z1 * sp
        const z2 = y * sp + z1 * cp
        const nz1 = -P.n[o] * sy + P.n[o + 2] * cy
        const nz = P.n[o + 1] * sp + nz1 * cp
        const pf = CAM_Z / (CAM_Z - z2 * s)
        const i = l * PTS + j
        S.x[i] = this.w / 2 + ((gx + x1 * s) * pf) / k
        S.y[i] = this.h / 2 - ((gy + y2 * s) * pf) / k
        const edge = smooth(0, 0.08, j / PTS) * (1 - smooth(0.92, 1, j / PTS))
        S.a[i] = b * smooth(0.02, 0.4, nz) * edge * pose.a
      }
    }
  }

  private hidden(S: Shape, y: number) {
    S.reset()
    for (let l = 0; l < LINES; l++)
      for (let j = 0; j < PTS; j++) {
        const i = l * PTS + j
        S.x[i] = (j / (PTS - 1)) * this.w
        S.y[i] = y
      }
  }

  /** Four lines leave the cortex, one per candidate recording region. */
  private rangel(S: Shape, F: Frame) {
    this.cortex(S, F, 0.3)
    const r = F.box('lfp')
    if (!r) return
    const t = F.time
    let row = 0
    for (let l = 0; l < LINES; l += 7, row++) {
      const cy = r.top + ((row + 0.5) / 4) * r.height
      const amp = (r.height / 4) * 0.34
      S.w[l] = 1.15
      S.warm[l] = row === 1 ? 1 : 0
      for (let j = 0; j < PTS; j++) {
        const u = j / (PTS - 1)
        const i = l * PTS + j
        const env = 0.35 + 0.65 * Math.exp(-Math.pow((u - 0.6 - row * 0.015) / 0.17, 2))
        const ph = u * 58 - t * 1.6 + row * 0.55
        S.x[i] = r.left + u * r.width
        S.y[i] =
          cy + amp * (env * Math.sin(ph) + 0.28 * Math.sin(ph * 0.37 + row) + 0.16 * Math.sin(ph * 2.3 + row * 2))
        S.a[i] = 0.9
      }
    }
  }

  static mouse(which: 0 | 1, u: number): [number, number] {
    const p = which ? 2.1 : 0
    const x = 0.5 + 0.27 * Math.sin(u * 3.1 + p) + 0.12 * Math.sin(u * 5.3 + 1.3 * p) + 0.03 * Math.sin(u * 13)
    const y = 0.5 + 0.25 * Math.cos(u * 2.7 + p * 1.4) + 0.12 * Math.sin(u * 6.1 + p) + 0.03 * Math.cos(u * 11)
    return [x, y]
  }

  /** Two trajectories, each assembled from fourteen consecutive lines. */
  private arena(S: Shape, F: Frame) {
    this.hidden(S, this.h / 2)
    const r = F.box('arena')
    if (!r) return
    const head = 1.2 + F.time * 0.13
    const span = 1.9
    for (let l = 0; l < LINES; l++) {
      const m = (l < 14 ? 0 : 1) as 0 | 1
      const q = l % 14
      S.warm[l] = m === 0 ? 1 : 0
      S.w[l] = 1.3
      for (let j = 0; j < PTS; j++) {
        const i = l * PTS + j
        const v = (q + j / (PTS - 1)) / 14
        const [x, y] = SignalEngine.mouse(m, head - span + v * span)
        S.x[i] = r.left + x * r.width
        S.y[i] = r.top + y * r.height
        S.a[i] = 0.06 + 0.84 * v * v
      }
    }
  }

  private raster(S: Shape, F: Frame) {
    this.hidden(S, this.h * 0.6)
    const r = F.box('raster')
    if (!r) return
    S.tick = 1
    const rh = r.height / LINES
    S.tickH = Math.min(11, rh * 0.72)
    for (let l = 0; l < LINES; l++) {
      const pref = l < 13
      S.warm[l] = pref ? 1 : 0
      for (let j = 0; j < PTS; j++) {
        const i = l * PTS + j
        const u = j / (PTS - 1)
        const post = smooth(0.42, 0.56, u) * (1 - 0.55 * smooth(0.72, 0.95, u))
        const rate = 0.13 + (pref ? 0.42 : -0.075) * post + 0.03 * Math.sin(l)
        S.x[i] = r.left + (u + (hash(l, j + 3) - 0.5) * 0.007) * r.width
        S.y[i] = r.top + (l + 0.5) * rh
        S.a[i] = hash(l + 1, j) < rate ? 0.95 : 0
      }
    }
  }

  private workflow(S: Shape, F: Frame) {
    this.hidden(S, this.h * 0.5)
    const r = F.box('workflow')
    if (!r) return
    const wide = r.width > r.height
    S.flow = 1
    for (let l = 0; l < LINES; l++) {
      const off = l / (LINES - 1) - 0.5
      S.w[l] = 0.9
      S.warm[l] = l % 9 === 4 ? 1 : 0
      for (let j = 0; j < PTS; j++) {
        const i = l * PTS + j
        const u = j / (PTS - 1)
        const s = Math.sin(Math.PI * (u * 5 - 0.5))
        const open = s * s
        const sway = Math.sin(F.time * 0.5 + l * 0.7 + u * 6) * 0.03
        const d = (off * open * 0.92 + sway * open) * (wide ? r.height : r.width)
        S.x[i] = wide ? r.left + u * r.width : r.left + r.width / 2 + d
        S.y[i] = wide ? r.top + r.height / 2 + d : r.top + u * r.height
        S.a[i] = 0.42 * smooth(0, 0.06, u) * (1 - smooth(0.94, 1, u))
      }
    }
  }

  /** A third of the lines leave the brain and run along the timeline. */
  private timeline(S: Shape, F: Frame) {
    this.cortex(S, F, 0.2)
    const r = F.box('timeline')
    if (!r) return
    const tx = r.left + r.width / 2
    const jy = Math.max(r.top, Math.min(r.top + r.height, this.h * 0.52))
    const bx = F.pose.x * this.w
    const by = F.pose.y * this.h
    const R = F.px * 0.3
    let n = 0
    for (let l = 0; l < LINES; l += 3, n++) {
      const up = n % 2 === 0
      const end = up ? r.top : r.top + r.height
      const spread = (n - 4.5) * 0.9
      S.w[l] = 1
      S.warm[l] = n === 3 ? 1 : 0
      const sx = bx + R * 0.9
      const syy = by + (n - 4.5) * R * 0.09
      const narrow = this.w < 1024
      for (let j = 0; j < PTS; j++) {
        const i = l * PTS + j
        const u = j / (PTS - 1)
        const c = narrow ? 0 : 0.4
        if (u < c) {
          const t = u / c
          const e = t * t * (3 - 2 * t)
          S.x[i] = sx + (tx + spread - sx) * t
          S.y[i] = syy + (jy - syy) * e
          S.a[i] = 0.5 * smooth(0, 0.35, t)
        } else {
          const t = (u - c) / (1 - c)
          S.x[i] = tx + spread * (1 - smooth(0, 0.25, t))
          S.y[i] = narrow ? r.top + t * r.height : jy + (end - jy) * t
          S.a[i] = 0.5
        }
      }
    }
    S.flow = 0.7
  }

  /** trace, then ripple, then ridge */
  private outside(S: Shape, F: Frame) {
    this.hidden(S, this.h * 0.55)
    const p = F.progress('outside')
    const ripple = smooth(0.17, 0.33, p)
    const ridge = smooth(0.56, 0.74, p)
    const t = F.time
    const pool = F.box('pool')
    // follows the sticky frame once it lets go
    const off = F.box('ridge')?.top ?? 0
    this.floor = off + this.h
    const W = this.w
    const H = this.h
    const cx = pool ? pool.left + pool.width * 0.503 : W / 2
    const cy = pool ? pool.top + pool.height * 0.735 : H * 0.6
    const R = pool ? pool.width * 0.86 : W * 0.5
    S.fill = smooth(0.62, 0.78, p)
    S.white = ripple * (1 - ridge)
    for (let l = 0; l < LINES; l++) {
      const ring = ((l + t * 0.55) % LINES) / LINES
      S.warm[l] = l === 0 ? 1 - ripple : 0
      S.w[l] = l === 0 ? 1.8 : 1.15
      const depth = l / (LINES - 1)
      for (let j = 0; j < PTS; j++) {
        const i = l * PTS + j
        const u = j / (PTS - 1)
        // electrophysiological trace
        const g = Math.exp(-Math.pow((u - 0.52) / 0.09, 2))
        const ph = u * 74 - t * 2.1
        const tx = u * W
        const ty =
          H * 0.56 +
          H * 0.012 * (Math.sin(ph) + 0.6 * Math.sin(ph * 2.37 + 1) + 0.5 * Math.sin(ph * 0.31)) +
          H * 0.15 * g * Math.sin(ph * 1.45) * (l === 0 ? 1 : 0.35)
        const ta = l === 0 ? 0.95 : 0.1 * (1 - l / LINES)
        // ripple, seen at the angle of the water surface
        const th = u * TAU
        const rr = ring * R * (1 + 0.012 * Math.sin(th * 5 + t + l))
        const ex = cx + rr * Math.cos(th)
        const ey = cy + rr * 0.3 * Math.sin(th)
        const ea = 0.75 * smooth(0.02, 0.12, ring) * Math.pow(1 - ring, 1.5)
        // ridge lines, far to near
        const rx = -0.02 * W + u * 1.04 * W
        const ry = off + ridgeY(u, l, depth, H)
        const ra = 0.5 * (1 - depth * 0.55)

        const x1 = tx + (ex - tx) * ripple
        const y1 = ty + (ey - ty) * ripple
        const a1 = ta + (ea - ta) * ripple
        S.x[i] = x1 + (rx - x1) * ridge
        S.y[i] = y1 + (ry - y1) * ridge
        S.a[i] = a1 + (ra - a1) * ridge
      }
    }
  }

  private baseline(S: Shape, F: Frame) {
    const r = F.box('baseline')
    this.hidden(S, r ? r.top + r.height / 2 : this.h * 0.9)
    const beat = (F.time * 0.09) % 1
    for (let l = 0; l < LINES; l += 7) {
      S.warm[l] = l === 0 ? 1 : 0
      for (let j = 0; j < PTS; j++) {
        const i = l * PTS + j
        const u = j / (PTS - 1)
        const d = u - beat
        const blip = l === 0 ? Math.exp(-d * d * 5200) * 13 - Math.exp(-(d + 0.02) * (d + 0.02) * 5200) * 6 : 0
        S.y[i] -= blip
        S.a[i] = l === 0 ? 0.75 : 0
      }
    }
  }

  private target(S: Shape, id: SceneId, F: Frame) {
    switch (id) {
      case 'hero':
        return this.cortex(S, F, 0.42)
      case 'rangel':
        return this.rangel(S, F)
      case 'sternson':
        return this.arena(S, F)
      case 'decoding':
        return this.raster(S, F)
      case 'recording': {
        const r = F.box('scope')
        this.hidden(S, r ? r.top : this.h * 0.4)
        for (let l = 0; l < LINES; l += 9)
          for (let j = 0; j < PTS; j++) S.a[l * PTS + j] = 0.25
        return
      }
      case 'care':
        return this.workflow(S, F)
      case 'demos':
        return this.hidden(S, this.h * 0.5)
      case 'explore':
        return this.cortex(S, F, 0.42)
      case 'experience':
        return this.timeline(S, F)
      case 'outside':
        return this.outside(S, F)
      case 'contact':
        return this.baseline(S, F)
    }
  }

  /* -------------------------------- draw -------------------------------- */

  render(F: Frame) {
    const { ctx, A, B, X, Y, AL } = this
    ctx.clearRect(0, 0, this.w, this.h)
    this.target(A, F.from, F)
    const m = F.mix
    const blend = m > 0.001 && F.from !== F.to
    if (blend) this.target(B, F.to, F)
    const T = blend ? B : A
    const q = (a: number, b: number) => a + (b - a) * (blend ? m : 0)

    for (let l = 0; l < LINES; l++) {
      // lines leave one after another instead of all at once
      const lag = hash(l, 9) * 0.35
      const t = blend ? smooth(0, 1, clamp01(m * 1.35 - lag)) : 0
      const swirl = blend ? Math.sin(Math.PI * t) : 0
      for (let j = 0; j < PTS; j++) {
        const i = l * PTS + j
        if (!t) {
          X[i] = A.x[i]
          Y[i] = A.y[i]
          AL[i] = A.a[i]
        } else {
          const n = Math.sin(j * 0.09 + l * 1.7) * 26 * swirl
          X[i] = A.x[i] + (T.x[i] - A.x[i]) * t + n
          Y[i] = A.y[i] + (T.y[i] - A.y[i]) * t + n * 0.6
          AL[i] = A.a[i] + (T.a[i] - A.a[i]) * t
        }
      }
    }

    const tick = q(A.tick, T.tick)
    const tickH = Math.max(A.tickH, T.tickH) * tick
    const fill = q(A.fill, T.fill)
    const white = q(A.white, T.white)
    const flow = q(A.flow, T.flow)
    const cool = mixc(mixc(EMERALD, MINT, F.dark), WHITE, white)
    const warm = mixc(mixc(COPPER, AMBER, F.dark), WHITE, white)

    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    for (let l = 0; l < LINES; l++) {
      const wm = q(A.warm[l], T.warm[l])
      const c = mixc(cool, warm, wm)
      const rgb = `${c[0] | 0},${c[1] | 0},${c[2] | 0}`
      const o = l * PTS
      if (fill > 0.01) this.fillRidge(l, fill)

      const la = 1 - tick
      if (la > 0.02) {
        ctx.lineWidth = q(A.w[l], T.w[l])
        let bucket = -1
        for (let j = 0; j < PTS - 1; j++) {
          const i = o + j
          const a = Math.round((AL[i] + AL[i + 1]) * 0.5 * la * 12)
          if (a !== bucket) {
            if (bucket > 0) ctx.stroke()
            bucket = a
            if (a > 0) {
              ctx.strokeStyle = `rgba(${rgb},${a / 12})`
              ctx.beginPath()
              ctx.moveTo(X[i], Y[i])
            }
          }
          if (bucket > 0) ctx.lineTo(X[i + 1], Y[i + 1])
        }
        if (bucket > 0) ctx.stroke()
      }
      if (tick > 0.02) {
        ctx.strokeStyle = `rgba(${rgb},${0.92 * tick})`
        ctx.lineWidth = 1.4
        ctx.beginPath()
        for (let j = 0; j < PTS; j++) {
          const i = o + j
          if (AL[i] < 0.4) continue
          ctx.moveTo(X[i], Y[i] - tickH / 2)
          ctx.lineTo(X[i], Y[i] + tickH / 2)
        }
        ctx.stroke()
      }
      if (flow > 0.05 && l % 3 === 0 && F.moving) {
        const u = (F.time * (0.1 + hash(l, 4) * 0.05) + hash(l, 5)) % 1
        const i = o + Math.floor(u * (PTS - 1))
        ctx.fillStyle = `rgba(${warm[0] | 0},${warm[1] | 0},${warm[2] | 0},${flow * clamp01(AL[i] * 2.4)})`
        ctx.beginPath()
        ctx.arc(X[i], Y[i], 2.2, 0, TAU)
        ctx.fill()
      }
    }

    this.drawImpulses(F, cool, warm)
    this.drawMice(F, blend ? (F.from === 'sternson' ? 1 - m : F.to === 'sternson' ? m : 0) : F.from === 'sternson' ? 1 : 0)
  }

  private fillRidge(l: number, fill: number) {
    const { ctx, X, Y } = this
    const d = l / (LINES - 1)
    // pale mist far away, forest at the viewer's feet
    const c = d < 0.55 ? mixc([222, 232, 224], [112, 156, 138], d / 0.55) : mixc([112, 156, 138], [11, 43, 36], (d - 0.55) / 0.45)
    ctx.fillStyle = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${fill * (0.5 + 0.5 * d)})`
    ctx.beginPath()
    const o = l * PTS
    ctx.moveTo(X[o], this.floor)
    for (let j = 0; j < PTS; j++) ctx.lineTo(X[o + j], Y[o + j])
    ctx.lineTo(X[o + PTS - 1], this.floor)
    ctx.closePath()
    ctx.fill()
  }

  /** Bright travelling head with a short tail, following the drawn line. */
  private drawImpulses(F: Frame, cool: RGB, warm: RGB) {
    const onCortex = (id: SceneId) => id === 'hero' || id === 'rangel' || id === 'explore' || id === 'experience'
    const k = (onCortex(F.from) ? 1 - F.mix : 0) + (F.from !== F.to && onCortex(F.to) ? F.mix : 0)
    if (k < 0.03 || !F.showCortex) return
    const { ctx, X, Y, AL } = this
    const tail = 15
    for (const m of this.impulses) {
      const u = m.dir === 1 ? m.u : 1 - m.u
      const h = Math.round(u * (PTS - 1))
      const c = m.tint ? warm : cool
      const env = smooth(0, 0.1, m.u) * (1 - smooth(0.9, 1, m.u))
      for (let s = 0; s < tail; s++) {
        const j = h - m.dir * s
        const j2 = j - m.dir
        if (j < 0 || j2 < 0 || j >= PTS || j2 >= PTS) break
        const a = m.line * PTS + j
        const b = m.line * PTS + j2
        const vis = clamp01(AL[a] * 5) * env * Math.pow(1 - s / tail, 1.6) * k
        if (vis < 0.02) continue
        ctx.strokeStyle = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${vis})`
        ctx.lineWidth = 2.6 - (1.6 * s) / tail
        ctx.beginPath()
        ctx.moveTo(X[a], Y[a])
        ctx.lineTo(X[b], Y[b])
        ctx.stroke()
      }
    }
  }

  /** Four landmarks per animal, the same four that were labelled. */
  private drawMice(F: Frame, k: number) {
    if (k < 0.05) return
    const r = F.box('arena')
    if (!r) return
    const { ctx } = this
    const head = 1.2 + F.time * 0.13
    const nose: [number, number][] = []
    const size = Math.min(r.width, r.height) * 0.052
    for (const m of [0, 1] as const) {
      const [x, y] = SignalEngine.mouse(m, head)
      const [x0, y0] = SignalEngine.mouse(m, head - 0.02)
      const ang = Math.atan2((y - y0) * r.height, (x - x0) * r.width)
      const px = r.left + x * r.width
      const py = r.top + y * r.height
      const at = (f: number, s: number): [number, number] => [
        px + Math.cos(ang) * f * size - Math.sin(ang) * s * size,
        py + Math.sin(ang) * f * size + Math.cos(ang) * s * size,
      ]
      const no = at(1.3, 0)
      const e1 = at(0.55, 0.55)
      const e2 = at(0.55, -0.55)
      const tb = at(-1.5, 0)
      nose.push(no)
      const c = m === 0 ? COPPER : EMERALD
      ctx.strokeStyle = `rgba(${c.join(',')},${0.9 * k})`
      ctx.fillStyle = `rgba(${c.join(',')},${k})`
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.moveTo(...no)
      ctx.lineTo(...e1)
      ctx.lineTo(...tb)
      ctx.lineTo(...e2)
      ctx.closePath()
      ctx.stroke()
      for (const [a, b] of [no, e1, e2, tb]) {
        ctx.beginPath()
        ctx.arc(a, b, 2.9, 0, TAU)
        ctx.fill()
      }
    }
    ctx.strokeStyle = `rgba(16,40,35,${0.4 * k})`
    ctx.setLineDash([2, 5])
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(...nose[0])
    ctx.lineTo(...nose[1])
    ctx.stroke()
    ctx.setLineDash([])
  }
}

function ridgeY(u: number, l: number, depth: number, H: number) {
  const s = l * 1.73
  const peak = (f: number, o: number) => 1 - Math.abs(Math.sin(u * f + o))
  const n =
    0.55 * Math.pow(peak(3.1, s), 1.6) +
    0.26 * Math.pow(peak(7.3, s * 2.1), 1.3) +
    0.12 * peak(17.9, s * 3.3) +
    0.05 * peak(41, s * 5.1)
  const base = H * (0.8 + 0.2 * Math.pow(depth, 1.1))
  return base - n * H * (0.17 - 0.08 * depth)
}
