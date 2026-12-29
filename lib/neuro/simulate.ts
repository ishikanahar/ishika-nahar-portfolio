/**
 * Simulated local field potential, 1,000 Hz, four channels.
 *
 * The signal is built in the frequency domain (aperiodic 1/f background plus a
 * narrow oscillatory bump), so it loops without a seam. The spectrum shown to
 * the reader is computed from the resulting samples with Welch's method, never
 * from the recipe.
 */
export const FS = 1000
export const LEN = 16384 // 16.384 s
export const CHANNELS = 4
export const EVENT_T = 8 // seconds
export const UNITS = 7

export type SignalKind = 'broadband' | 'band' | 'background'

function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** In-place radix-2 FFT. `inv` applies the 1/N factor. */
export function fft(re: Float64Array, im: Float64Array, inv = false) {
  const n = re.length
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1
    for (; j & bit; bit >>= 1) j ^= bit
    j ^= bit
    if (i < j) {
      ;[re[i], re[j]] = [re[j], re[i]]
      ;[im[i], im[j]] = [im[j], im[i]]
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = ((inv ? 2 : -2) * Math.PI) / len
    const wr = Math.cos(ang)
    const wi = Math.sin(ang)
    const half = len >> 1
    for (let i = 0; i < n; i += len) {
      let cr = 1
      let ci = 0
      for (let k = 0; k < half; k++) {
        const a = i + k
        const b = a + half
        const xr = re[b] * cr - im[b] * ci
        const xi = re[b] * ci + im[b] * cr
        re[b] = re[a] - xr
        im[b] = im[a] - xi
        re[a] += xr
        im[a] += xi
        const t = cr * wr - ci * wi
        ci = cr * wi + ci * wr
        cr = t
      }
    }
  }
  if (inv)
    for (let i = 0; i < n; i++) {
      re[i] /= n
      im[i] /= n
    }
}

export interface Recording {
  /** microvolts, one array per channel */
  lfp: Float32Array[]
  /** spike times in seconds, one sorted array per unit */
  spikes: number[][]
}

export function simulate(kind: SignalKind, freq: number, event: boolean): Recording {
  const df = FS / LEN
  const lfp: Float32Array[] = []
  const rhythm = new Float32Array(LEN) // channel 1 oscillation, drives spike timing

  const synth = (seed: number, amp: (f: number) => number) => {
    const r = rng(seed)
    const re = new Float64Array(LEN)
    const im = new Float64Array(LEN)
    for (let k = 1; k < LEN / 2; k++) {
      const a = amp(k * df)
      if (!a) continue
      const g = Math.sqrt(-2 * Math.log(1 - r()))
      const th = r() * Math.PI * 2
      re[k] = a * g * Math.cos(th)
      im[k] = a * g * Math.sin(th)
      re[LEN - k] = re[k]
      im[LEN - k] = -im[k]
    }
    fft(re, im, true)
    return re
  }
  const scaleTo = (x: Float64Array, sd: number) => {
    let s = 0
    for (let i = 0; i < LEN; i++) s += x[i] * x[i]
    const k = sd / Math.sqrt(s / LEN || 1)
    for (let i = 0; i < LEN; i++) x[i] *= k
    return x
  }

  // aperiodic background rolls off as 1/f in amplitude above 1 Hz, low-passed at 200 Hz
  const aper = (f: number) => (f < 0.5 ? 0 : (1 / Math.max(f, 1)) * (1 / (1 + Math.pow(f / 200, 8))))
  const bw = 0.55 + freq * 0.05
  const shared = scaleTo(synth(11, (f) => Math.exp(-0.5 * ((f - freq) / bw) ** 2)), 48)

  for (let c = 0; c < CHANNELS; c++) {
    const own = scaleTo(synth(101 + c, (f) => Math.exp(-0.5 * ((f - freq) / bw) ** 2)), 20)
    const bg = scaleTo(synth(211 + c, aper), 44)
    const gain = [1, 0.8, 0.62, 0.46][c]
    const out = new Float32Array(LEN)
    for (let i = 0; i < LEN; i++) {
      const t = i / FS
      const lift = event ? 1 + 2.1 * Math.exp(-0.5 * ((t - EVENT_T - 0.45) / 0.3) ** 2) : 1
      const osc = (shared[i] * gain + own[i]) * lift
      if (c === 0) rhythm[i] = osc
      out[i] = kind === 'background' ? bg[i] : osc + bg[i]
    }
    if (kind === 'band') {
      const re = Float64Array.from(out)
      const im = new Float64Array(LEN)
      fft(re, im)
      for (let k = 0; k < LEN; k++) {
        const f = Math.min(k, LEN - k) * df
        const d = Math.abs(f - freq)
        const h = d < 2 ? 1 : d < 3 ? 0.5 + 0.5 * Math.cos(Math.PI * (d - 2)) : 0
        re[k] *= h
        im[k] *= h
      }
      fft(re, im, true)
      out.set(re)
    }
    lfp.push(out)
  }

  // independent Poisson units, some weakly coupled to the trough of the rhythm
  const spikes: number[][] = []
  for (let u = 0; u < UNITS; u++) {
    const r = rng(907 + u * 13)
    const base = [3, 6, 2, 9, 4, 1.5, 5][u]
    const lock = [0.9, 0, 0.6, 0, 1.1, 0, 0.3][u]
    const resp = [2.4, 0, 1.2, 0.5, 0, 3, 0][u]
    const list: number[] = []
    let dead = -1
    for (let i = 0; i < LEN; i++) {
      const t = i / FS
      let rate = base
      if (kind !== 'background') rate *= Math.exp((-lock * rhythm[i]) / 60)
      if (event) rate *= 1 + resp * Math.exp(-0.5 * ((t - EVENT_T - 0.4) / 0.28) ** 2)
      if (t > dead && r() < rate / FS) {
        list.push(t)
        dead = t + 0.003
      }
    }
    spikes.push(list)
  }
  return { lfp, spikes }
}

/** Welch power spectral density of the visible samples, in µV²/Hz. */
export function spectrum(x: Float32Array, start: number, count: number) {
  const seg = Math.min(1024, count >= 1024 ? 1024 : 512)
  const hop = seg / 2
  const psd = new Float64Array(seg / 2 + 1)
  let w2 = 0
  const win = new Float64Array(seg)
  for (let i = 0; i < seg; i++) {
    win[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / seg)
    w2 += win[i] * win[i]
  }
  let n = 0
  for (let s = 0; s + seg <= count; s += hop) {
    const re = new Float64Array(seg)
    const im = new Float64Array(seg)
    let mean = 0
    for (let i = 0; i < seg; i++) mean += x[(start + s + i) % x.length]
    mean /= seg
    for (let i = 0; i < seg; i++) re[i] = (x[(start + s + i) % x.length] - mean) * win[i]
    fft(re, im)
    for (let k = 0; k <= seg / 2; k++) {
      const one = k === 0 || k === seg / 2 ? 1 : 2
      psd[k] += (one * (re[k] * re[k] + im[k] * im[k])) / (FS * w2)
    }
    n++
  }
  for (let k = 0; k < psd.length; k++) psd[k] /= n || 1
  return { psd, df: FS / seg }
}
