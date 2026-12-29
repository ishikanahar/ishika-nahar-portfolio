'use client'

import { useMemo, useState, type ReactNode } from 'react'
import { AidExplorer } from '@/components/figures/aid-task'
import { cn } from '@/lib/utils'

/** Deterministic noise so server and client render the same illustration. */
function rng(seed: number) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) / 2147483647)
}

const W = 480
const H = 220

function Plot({ label, children, h = H }: { label: string; children: ReactNode; h?: number }) {
  return (
    <svg viewBox={`0 0 ${W} ${h}`} role="img" aria-label={label} className="h-auto w-full overflow-visible font-mono" fill="currentColor">
      {children}
    </svg>
  )
}

function T({ x, y, children, anchor = 'start', tone, dim, size = 11 }: { x: number; y: number; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; tone?: string; dim?: boolean; size?: number }) {
  return <text x={x} y={y} fontSize={size} textAnchor={anchor} fill={tone ?? 'currentColor'} fillOpacity={dim ? 0.62 : 1}>{children}</text>
}

function line(f: (t: number) => number, x0: number, x1: number, n: number, cy: number, amp = 1) {
  let p = ''
  for (let i = 0; i <= n; i++) p += `${i ? 'L' : 'M'}${(x0 + ((x1 - x0) * i) / n).toFixed(1)} ${(cy - f(i / n) * amp).toFixed(1)}`
  return p
}

function Axes({ x0 = 40, y0 = 190, x1 = 470, y1 = 14, xl, yl }: { x0?: number; y0?: number; x1?: number; y1?: number; xl: string; yl: string }) {
  return (
    <g>
      <path d={`M${x0} ${y1}V${y0}H${x1}`} fill="none" stroke="currentColor" strokeOpacity=".4" />
      <T x={x1} y={y0 + 18} anchor="end" dim>{xl}</T>
      <text transform={`translate(${x0 - 14} ${y1}) rotate(-90)`} fontSize="11" textAnchor="end" fill="currentColor" fillOpacity=".62">{yl}</text>
    </g>
  )
}

/* ---------------------------------------------------------------- panels */

function Annotate() {
  const rows: [string, [number, number][], string][] = [
    ['self-grooming', [[0.04, 0.2], [0.34, 0.44]], 'var(--primary)'],
    ['social sniffing', [[0.22, 0.32], [0.46, 0.58]], 'var(--primary)'],
    ['freezing', [[0.6, 0.66]], 'var(--primary)'],
    ['partner approach', [[0.18, 0.22], [0.41, 0.46], [0.62, 0.7]], 'var(--signal)'],
    ['allogrooming', [[0.84, 0.96]], 'var(--primary)'],
  ]
  const X = (t: number) => 118 + t * 352
  return (
    <Plot label="Illustration of behavioral annotation: intervals for sustained behaviors and markers for point events.">
      {rows.map(([n, spans, c], i) => (
        <g key={n}>
          <T x={0} y={26 + i * 28}>{n}</T>
          <path d={`M118 ${22 + i * 28}H470`} stroke="currentColor" strokeOpacity=".12" />
          {spans.map(([a, b]) => <rect key={a} x={X(a)} y={15 + i * 28} width={X(b) - X(a)} height="14" fill={c} fillOpacity=".8" />)}
        </g>
      ))}
      <T x={0} y={170}>point events</T>
      <path d="M118 166H470" stroke="currentColor" strokeOpacity=".25" />
      {[0.7, 0.75, 0.8].map((t) => <path key={t} d={`M${X(t)} 156v20`} stroke="var(--signal)" strokeWidth="2" />)}
      <T x={X(0.68)} y={192} anchor="end" dim size={10}>lever · door · exit</T>
      <path d={`M${X(0.75)} 8V200`} stroke="var(--signal)" strokeDasharray="3 4" strokeOpacity=".7" />
      <T x={X(0.75) - 6} y={212} anchor="end" dim size={10}>restrained</T>
      <T x={X(0.75) + 6} y={212} dim size={10}>free</T>
    </Plot>
  )
}

function Sync() {
  const [off, setOff] = useState(46)
  const events = [90, 210, 330]
  return (
    <div>
      <Plot label="Illustration of aligning video timestamps with electrophysiology by removing a start-time offset." h={200}>
        <T x={0} y={18}>video events</T>
        <g style={{ transform: `translateX(${off}px)` }}>
          {events.map((e) => <rect key={e} x={e} y={28} width="4" height="34" fill="var(--signal)" />)}
        </g>
        <path d="M0 64H470" stroke="currentColor" strokeOpacity=".3" />
        <T x={0} y={98}>ephys markers</T>
        {events.map((e) => <path key={e} d={`M${e + 2} 40V180`} stroke="var(--primary)" strokeDasharray="3 3" strokeOpacity=".7" />)}
        <path d={line((t) => Math.sin(t * 90) * 0.5 + Math.sin(t * 23) * 0.4, 0, 470, 240, 140, 18)} fill="none" stroke="var(--primary)" strokeWidth="1.2" />
        <T x={0} y={196} dim size={10}>offset between the two clocks: {(off / 20).toFixed(2)} s</T>
      </Plot>
      <label className="t-small mt-3 flex items-center gap-4 text-muted-foreground">
        Shift the video
        <input type="range" className="range min-w-0 flex-1" min={-40} max={60} value={off} onChange={(e) => setOff(+e.target.value)} />
        <span className={cn('t-mono w-16 text-right', Math.abs(off) <= 2 && 'text-primary')}>{Math.abs(off) <= 2 ? 'aligned' : 'offset'}</span>
      </label>
    </div>
  )
}

function Clean() {
  const [clean, setClean] = useState(false)
  const noise = useMemo(() => {
    const r = rng(11)
    return Array.from({ length: 301 }, () => r() * 2 - 1)
  }, [])
  const sig = (t: number) => {
    const i = Math.round(t * 300)
    const base = Math.sin(t * 70) * 0.55 + Math.sin(t * 17) * 0.35
    const art = t > 0.55 && t < 0.68 ? (noise[i] * 1.8 + 0.8) : 0
    return base + art + (clean ? 0 : noise[i] * 0.35)
  }
  return (
    <div>
      <Plot label="Illustration of LFP preprocessing: a movement artifact is marked for exclusion.">
        <T x={0} y={16}>{clean ? 'filtered LFP' : 'raw wideband signal'}</T>
        <rect x={0.55 * 470} y={26} width={0.13 * 470} height="120" fill="var(--signal)" fillOpacity={clean ? 0.22 : 0.1} />
        <T x={0.615 * 470} y={162} anchor="middle" tone="var(--signal-ink)" size={10}>movement artifact</T>
        {clean ? (
          <>
            <path d={line((t) => sig(t * 0.55), 0, 0.55 * 470, 170, 86, 24)} fill="none" stroke="var(--primary)" strokeWidth="1.3" />
            <path d={line((t) => sig(0.68 + t * 0.32), 0.68 * 470, 470, 100, 86, 24)} fill="none" stroke="var(--primary)" strokeWidth="1.3" />
          </>
        ) : (
          <path d={line(sig, 0, 470, 300, 86, 20)} fill="none" stroke="currentColor" strokeOpacity=".75" strokeWidth="1" />
        )}
        <g transform="translate(0 190)">
          {['ch 1', 'ch 2', 'ch 3', 'ch 4', 'ch 5', 'ch 6'].map((c, i) => (
            <g key={c} transform={`translate(${i * 78} 0)`}>
              <rect width="70" height="22" fill={i === 3 ? 'none' : 'var(--primary)'} fillOpacity=".18" stroke={i === 3 ? 'var(--signal)' : 'var(--primary)'} strokeOpacity=".6" />
              <T x={35} y={15} anchor="middle" size={10}>{i === 3 ? 'excluded' : c}</T>
            </g>
          ))}
        </g>
      </Plot>
      <div className="mt-3 flex flex-wrap">
        <button type="button" className="seg" aria-pressed={!clean} onClick={() => setClean(false)}>Raw</button>
        <button type="button" className="seg" aria-pressed={clean} onClick={() => setClean(true)}>Preprocessed</button>
      </div>
    </div>
  )
}

function Spectrum() {
  const [mode, setMode] = useState<'peak' | 'slope'>('peak')
  const fx = (f: number) => 40 + ((f - 1) / 29) * 430
  const ap = (f: number, slope: number, lift = 0) => 0.95 + lift - slope * Math.log10(f)
  const peak = (f: number, a: number) => a * Math.exp(-((f - 10) ** 2) / 4.5)
  const curve = (fn: (f: number) => number) => line((t) => fn(1 + t * 29), 40, 470, 120, 190, 150)
  const A = (f: number) => ap(f, 0.5) + peak(f, 0.1)
  const Bap = (f: number) => (mode === 'peak' ? ap(f, 0.5) : ap(f, 0.36, -0.05))
  const B = (f: number) => Bap(f) + peak(f, mode === 'peak' ? 0.3 : 0.1)
  return (
    <div>
      <Plot label="Illustration of two power spectra and their aperiodic backgrounds.">
        <rect x={fx(8)} y={14} width={fx(12) - fx(8)} height="176" fill="var(--signal)" fillOpacity=".12" />
        <T x={fx(10)} y={27} anchor="middle" tone="var(--signal-ink)" size={10}>8–12 Hz</T>
        <Axes xl="frequency (Hz)" yl="log power" />
        <path d={curve((f) => ap(f, 0.5))} fill="none" stroke="currentColor" strokeOpacity=".35" strokeDasharray="4 4" />
        <path d={curve(Bap)} fill="none" stroke="var(--signal)" strokeOpacity=".6" strokeDasharray="4 4" />
        <path d={line((t) => A(1 + t * 29), fx(1), fx(30), 120, 190, 150)} fill="none" stroke="var(--primary)" strokeWidth="1.8" />
        <path d={curve(B)} fill="none" stroke="var(--signal)" strokeWidth="1.8" />
        {[1, 10, 20].map((f) => <T key={f} x={fx(f)} y={204} anchor="middle" dim size={10}>{f}</T>)}
        <T x={468} y={30} anchor="end" tone="var(--primary)" size={10}>state A</T>
        <T x={468} y={44} anchor="end" tone="var(--signal-ink)" size={10}>state B</T>
        <T x={468} y={58} anchor="end" dim size={10}>- - aperiodic fit</T>
      </Plot>
      <div className="mt-3 flex flex-wrap">
        <button type="button" className="seg" aria-pressed={mode === 'peak'} onClick={() => setMode('peak')}>A stronger oscillation</button>
        <button type="button" className="seg" aria-pressed={mode === 'slope'} onClick={() => setMode('slope')}>A shifted background</button>
      </div>
      <p className="t-small mt-2 text-muted-foreground" aria-live="polite">
        {mode === 'peak' ? 'Both backgrounds overlap. The difference is a taller peak at one frequency.' : 'The peak is the same size, but the whole tilted background moved. Band power rises either way.'}
      </p>
    </div>
  )
}

function TimeFreq() {
  const cells = useMemo(() => {
    const r = rng(5)
    const out: ReactNode[] = []
    for (let x = 0; x < 40; x++)
      for (let y = 0; y < 14; y++) {
        const t = x / 39
        const burst = +(Math.exp(-((t - 0.55) ** 2) / 0.012) * Math.exp(-((y - 8) ** 2) / 4)).toFixed(3)
        const v = +Math.min(1, 0.05 + (y / 14) * 0.18 + r() * 0.1 + burst * 0.8).toFixed(2)
        out.push(<rect key={`${x}-${y}`} x={40 + x * 10.75} y={14 + y * 12.6} width="10.9" height="12.7" fill={burst > 0.3 ? 'var(--signal)' : 'var(--primary)'} fillOpacity={v} />)
      }
    return out
  }, [])
  return (
    <Plot label="Illustration of a time-frequency map aligned to the start of a behavior.">
      {cells}
      <path d="M212 10V196" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
      <T x={212} y={212} anchor="middle" size={10}>behavior onset</T>
      <T x={40} y={212} dim size={10}>before</T>
      <T x={470} y={212} anchor="end" dim size={10}>after</T>
      <text transform="translate(26 14) rotate(-90)" fontSize="11" textAnchor="end" fill="currentColor" fillOpacity=".62">frequency</text>
    </Plot>
  )
}

const COLS = ['ACC θ', 'BLA θ', 'peak f', 'expon.', 'variab.']

function Matrix() {
  const cols = COLS
  const rows = useMemo(() => {
    const r = rng(21)
    return Array.from({ length: 7 }, (_, i) => ({ c: COLS.map(() => r()), y: i % 3 === 1 }))
  }, [])
  return (
    <Plot label="Illustration of the decoding feature matrix: one row per time window, columns of neural features, and a behavior label." h={230}>
      {cols.map((c, j) => <T key={c} x={96 + j * 60} y={14} anchor="middle" dim size={9.5}>{c}</T>)}
      <T x={344} y={14} dim size={9.5}>label</T>
      {rows.map((r, i) => (
        <g key={i} transform={`translate(0 ${24 + i * 26})`}>
          <T x={0} y={15} dim size={10}>win {i + 1}</T>
          {r.c.map((v, j) => <rect key={j} x={54 + j * 54} y={0} width="48" height="22" fill="var(--primary)" fillOpacity={0.1 + v * 0.6} />)}
          <T x={344} y={15} tone={r.y ? 'var(--signal-ink)' : 'var(--primary)'} size={10}>{r.y ? 'sniffing' : 'grooming'}</T>
        </g>
      ))}
      <path d="M334 22V206" stroke="currentColor" strokeDasharray="3 3" strokeOpacity=".5" />
    </Plot>
  )
}

function Validation() {
  const [fold, setFold] = useState(0)
  return (
    <div>
      <div className="grid grid-cols-5 gap-1.5">
        {[0, 1, 2, 3, 4].map((s) => (
          <button key={s} type="button" aria-pressed={s === fold} aria-label={`Hold out session ${s + 1}`} onClick={() => setFold(s)} className={cn('cursor-pointer border px-1 py-5 text-center transition-colors', s === fold ? 'border-[color:var(--signal)] bg-[color:var(--signal)]/20' : 'border-border bg-primary/10 hover:border-foreground/50')}>
            <span className="t-mono block">S{s + 1}</span>
            <span className="mt-1 block text-[0.72rem]">{s === fold ? 'test' : 'train'}</span>
          </button>
        ))}
      </div>
      <p className="t-small mt-3 text-muted-foreground" aria-live="polite">
        Fold {fold + 1}: fit scaling, feature selection and the model on the other four sessions. Score once on session {fold + 1}. Click another session to rotate.
      </p>
      <svg viewBox="0 0 480 92" className="mt-3 h-auto w-full font-mono" role="img" aria-label="Avoided alternative: randomly splitting windows mixes neighboring windows across training and testing.">
        <T x={0} y={14} dim>avoided: random window split</T>
        {Array.from({ length: 30 }, (_, i) => <rect key={i} x={i * 15.7} y={24} width="13" height="22" fill={i % 5 === 2 ? 'var(--signal)' : 'var(--primary)'} fillOpacity=".55" />)}
        <T x={0} y={66} dim size={10}>near-identical neighboring windows end up on both sides,</T>
        <T x={0} y={80} dim size={10}>so accuracy looks better than it will be on a new day</T>
      </svg>
    </div>
  )
}

function Contributions() {
  const rows: [string, string, string][] = [
    ['Permutation chance', 'Neural model', 'Is there any signal?'],
    ['Movement + proximity', 'Neural + covariates', 'Does the brain add anything?'],
    ['One region', 'All regions', 'Do regions complement each other?'],
    ['Full feature set', 'One band removed', 'Which rhythms carry it?'],
    ['Logistic regression', 'Boosted trees', 'Is complexity worth it?'],
  ]
  return (
    <div>
      <p className="t-mono mb-2 text-muted-foreground">Paired comparisons on the same split</p>
      <ul>
        {rows.map(([a, b, q]) => (
          <li key={q} className="border-t border-border py-2.5">
            <p className="t-small text-muted-foreground">{q}</p>
            <p className="mt-1 grid grid-cols-[1fr_2rem_1fr] items-center text-[0.88rem]">
              <span className="bg-secondary px-2 py-1">{a}</span>
              <span className="t-mono text-center text-[color:var(--signal-ink)]">vs</span>
              <span className="bg-primary/15 px-2 py-1">{b}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------------------------------------------------------------- layout */

const STEPS: { title: string; tool: string; when: string; body: string[]; spec: [string, string][]; fig: () => ReactNode }[] = [
  {
    title: 'Score the behavior', tool: 'CinePlex', when: 'Jan 2027', fig: Annotate,
    body: ['I mark the recipient’s behavior frame by frame on the existing videos. Sustained states like grooming get an onset and an offset. Discrete moments like a lever press become single timestamps.'],
    spec: [['To fix first', 'Minimum durations, onset and offset rules, overlapping and ambiguous bouts'], ['Reliability', 'A subset of annotations reviewed for scoring consistency'], ['Continuous', 'Speed, position, orientation and inter-animal distance where available']],
  },
  {
    title: 'Put video and LFP on one clock', tool: 'NeuroExplorer · MATLAB', when: 'Jan 2027', fig: Sync,
    body: ['The video and the neural recording start at different times. I measure that offset and confirm the alignment still holds at the end of the session before aligning anything to an event.'],
    spec: [['Foundation', 'The lab’s MATLAB structures, organized by animal, session, channel and role'], ['My part', 'Functions specific to the recipient’s data and to my two aims']],
  },
  {
    title: 'Clean the signal', tool: 'LFP preprocessing', when: 'Jan 2027', fig: Clean,
    body: ['I inspect each channel and session for quality. Where processed LFP already exists I review how it was made. Where I extract it from wideband data, I filter before downsampling to prevent aliasing.'],
    spec: [['Exclude', 'Artifacts, discontinuities and unusable channels, with one fixed rule set'], ['Watch for', 'Movement contamination, since most of these behaviors involve motion'], ['Output', 'One synchronized dataset with LFP, annotations and metadata']],
  },
  {
    title: 'Describe the spectrum', tool: 'Welch PSD · spectral parameterization', when: 'Feb 2027', fig: Spectrum,
    body: ['Welch’s method splits the signal into overlapping windows and averages their spectra. 8–12 Hz is my starting candidate from earlier lab observations in the helper rat, and I will scan the wider spectrum too.'],
    spec: [['Separate', 'Oscillatory peaks from the aperiodic 1/f background (Donoghue et al., 2020)'], ['Respiration', 'Breathing rhythms can overlap this range, which matters for sniffing (Tort et al., 2018)']],
  },
  {
    title: 'Follow activity around each event', tool: 'Spectrograms or wavelets · coherence', when: 'Feb 2027', fig: TimeFreq,
    body: ['I align the LFP to the onset of each behavior and look before, during and after it. Long bouts are followed across their full duration. Brief events get a window centered on them.'],
    spec: [['Measures', 'Mean amplitude, band power, amplitude variability, change from a reference period'], ['Across regions', 'Frequency-specific coherence where regions were recorded together'], ['Statistics', 'Summaries within session or animal, effect sizes with uncertainty, multiple-comparison correction'], ['Covariates', 'Regression for movement, proximity and elapsed session time']],
  },
  {
    title: 'Build the feature matrix', tool: 'Python', when: 'Mar 2027', fig: Matrix,
    body: ['Each row is one window of neural activity, each column a feature, and the annotated behavior is the label. Short windows catch transitions. Long ones give steadier spectral estimates.'],
    spec: [['Columns', 'Band power per region, amplitude and its variability, change between windows, peak and aperiodic parameters, coherence'], ['Exploration', 'Distributions, correlations, missing data, class balance, PCA and unsupervised clustering']],
  },
  {
    title: 'Decode on unseen sessions', tool: 'Regularized logistic regression → boosted trees', when: 'Apr 2027', fig: Validation,
    body: ['I start by separating two behaviors from the same stage, likely self-grooming and social sniffing. A small, regularized model is the baseline. A nonlinear model stays only if it predicts new sessions better.'],
    spec: [['Continuity', 'Regularized regression for continuous targets such as speed'], ['Tuning', 'Nested session-based cross-validation where sessions allow'], ['Scoring', 'Balanced accuracy, precision, recall, confusion matrices, ROC-AUC'], ['Class imbalance', 'Class weights and a focus on well-represented behaviors']],
  },
  {
    title: 'Find out what the decoder uses', tool: 'Ablations · covariate baselines', when: 'May 2027', fig: Contributions,
    body: ['On identical splits I compare one region with several, drop a band or feature group and retrain, and test whether LFP adds anything beyond movement and proximity.'],
    spec: [['Guard', 'A covariate cannot also be what defines the label'], ['Extension', 'Holding out a whole animal, if coverage across animals is consistent']],
  },
]

export function RangelMethods() {
  return (
    <ol>
      {STEPS.map((s, i) => {
        const F = s.fig
        return (
          <li key={s.title} className="grid gap-x-12 gap-y-8 border-t border-foreground/40 py-10 lg:grid-cols-12 lg:py-14">
            <div className="lg:col-span-6">
              <p className="t-mono flex flex-wrap gap-x-4 text-muted-foreground"><span className="text-[color:var(--signal-ink)]">{String(i + 1).padStart(2, '0')}</span><span className="text-primary">{s.tool}</span><span>{s.when}</span></p>
              <h3 className="t-2 mt-2 !text-[clamp(1.6rem,2.3vw,2.3rem)]">{s.title}</h3>
              {s.body.map((b) => <p key={b} className="t-body mt-3 max-w-[38rem] text-muted-foreground">{b}</p>)}
              <dl className="mt-5 border-b border-border">
                {s.spec.map(([k, v]) => (
                  <div key={k} className="grid gap-x-5 gap-y-0.5 border-t border-border py-2.5 sm:grid-cols-[8rem_1fr]">
                    <dt className="t-small text-muted-foreground">{k}</dt>
                    <dd className="text-[0.93rem] leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="min-w-0 self-center bg-card p-4 sm:p-6 lg:col-span-6"><F /></div>
          </li>
        )
      })}
    </ol>
  )
}

/** A compact illustration of spike sorting, shown only as a possible extension. */
export function SpikeSortSketch() {
  const pts = useMemo(() => {
    const r = rng(3)
    const g = () => (r() + r() + r() - 1.5) * 22
    return Array.from({ length: 90 }, (_, i) => ({ c: i % 3, x: g(), y: g() }))
  }, [])
  const C = ['var(--primary)', 'var(--signal)', 'currentColor']
  const ctr = [[300, 120], [380, 60], [410, 140]]
  const wave = (k: number) => line((t) => { const a = -Math.exp(-((t - 0.35) ** 2) / 0.004) * (1 - k * 0.25) + Math.exp(-((t - 0.6) ** 2) / (0.02 + k * 0.02)) * 0.35; return a }, 20, 190, 80, 90, 70)
  return (
    <Plot label="Illustration of spike sorting: waveform shapes are grouped into clusters, each a candidate neuron." h={200}>
      <T x={20} y={16} size={10}>spike waveforms</T>
      <path d="M20 90H190" stroke="currentColor" strokeOpacity=".2" />
      {C.map((c, k) => <path key={c} d={wave(k)} fill="none" stroke={c} strokeWidth="1.6" strokeOpacity={k === 2 ? 0.5 : 1} />)}
      <path d="M205 100h28m-6-5 6 5-6 5" fill="none" stroke="currentColor" strokeOpacity=".5" />
      <T x={260} y={16} size={10}>clusters in PCA space</T>
      {pts.map((p, i) => <circle key={i} cx={ctr[p.c][0] + p.x} cy={ctr[p.c][1] + p.y} r="2.4" fill={C[p.c]} fillOpacity=".7" />)}
      <T x={20} y={194} dim size={10}>illustrative sketch of a possible extension</T>
    </Plot>
  )
}

const DEMO: [string, string, number][] = [
  ['Sync the clocks', 'January', 1],
  ['Clean the LFP', 'January', 2],
  ['Read the spectrum', 'February', 3],
  ['Test the decoder', 'Spring', 6],
]

/** Homepage demonstration of the Rangel task and planned analysis. */
export function RangelDemo() {
  const [v, setV] = useState(-1)
  const step = v >= 0 ? STEPS[DEMO[v][2]] : null
  const F = step?.fig
  return (
    <div>
      <div className="mb-7 flex flex-wrap border-b border-border pb-1" role="group" aria-label="Rangel demonstration">
        <button type="button" className="seg" aria-pressed={v === -1} onClick={() => setV(-1)}>The task</button>
        {DEMO.map(([l], i) => <button key={l} type="button" className="seg" aria-pressed={v === i} onClick={() => setV(i)}>{l}</button>)}
      </div>
      {step && F ? (
        <div className="grid items-start gap-x-10 gap-y-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="min-w-0 bg-ivory/70 p-4"><F /></div>
          <div>
            <p className="t-mono text-primary">{step.tool} · {DEMO[v][1]}</p>
            <h3 className="t-3 mt-1">{step.title}</h3>
            <p className="t-body mt-2 text-muted-foreground">{step.body[0]}</p>
            <p className="t-small mt-5 text-muted-foreground">Illustration of my planned method using synthetic data. No lab results are shown.</p>
          </div>
        </div>
      ) : <AidExplorer />}
    </div>
  )
}
