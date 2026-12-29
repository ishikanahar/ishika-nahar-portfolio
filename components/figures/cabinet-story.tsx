'use client'

import { useState } from 'react'
import { useCycle } from '@/lib/use-cycle'
import { cn } from '@/lib/utils'

const DOJ = 'https://www.justice.gov/usao-edca/pr/sutter-facilities-agree-pay-32-million-resolve-alleged-controlled-substances-act'

const BEATS = [
  {
    title: 'Someone opens the cabinet',
    body: 'A nurse slides open a medication drawer. Inside are controlled drugs that every hospital has to track, dose by dose.',
  },
  {
    title: 'A dose is gone, and so is the log',
    body: 'One vial is missing from the drawer. There is no dispense, waste or witness entry anywhere that explains where it went.',
  },
  {
    title: 'Missing records become a federal case',
    body: 'In March 2026, two Sutter Health facilities agreed to pay $3.2 million over at least 628 alleged controlled-substance recordkeeping and security violations.',
  },
]

function Scene({ beat }: { beat: number }) {
  return (
    <svg viewBox="0 0 560 360" className="block h-auto w-full" role="img" aria-label={BEATS[beat].title}>
      <defs>
        <radialGradient id="cabinet-glow" cx="35%" cy="45%" r="60%">
          <stop offset="0" stopColor={beat === 1 ? '#6a4a33' : '#267960'} stopOpacity=".55" style={{ transition: 'stop-color .8s' }} />
          <stop offset="1" stopColor="#113a30" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="560" height="360" fill="#113a30" />
      <rect width="560" height="360" fill="url(#cabinet-glow)" />
      {/* floor */}
      <path d="M0 318H560V360H0Z" fill="#0b2b24" />
      <ellipse cx="165" cy="322" rx="112" ry="6" fill="#061a15" opacity=".6" />
      <ellipse cx="442" cy="324" rx="58" ry="5" fill="#061a15" opacity=".6" />
      {/* room sign */}
      <g opacity={beat === 2 ? 0 : 1} style={{ transition: 'opacity .8s' }}>
        <path d="M522 44h16M530 36v16" stroke="#a9d8c1" strokeWidth="3" strokeLinecap="round" opacity=".45" />
        <path d="M300 60V300M520 80V300" stroke="#a9d8c1" strokeOpacity=".06" strokeWidth="2" />
      </g>

      {/* cabinet */}
      <g opacity={beat === 2 ? 0.25 : 1} style={{ transition: 'opacity .8s' }}>
        <rect x="70" y="36" width="190" height="282" rx="4" fill="#f4f1e8" />
        <rect x="86" y="52" width="118" height="66" rx="3" fill="#0b2b24" />
        <path d="M98 70h64M98 84h86M98 98h48" stroke="#a9d8c1" strokeWidth="4" strokeLinecap="round" opacity=".8" />
        <circle cx="232" cy="70" r="10" fill={beat === 1 ? '#e79a6f' : '#267960'} style={{ transition: 'fill .6s' }} />
        {beat === 1 && <circle cx="232" cy="70" r="16" fill="none" stroke="#e79a6f" strokeOpacity=".6" />}
        <rect x="216" y="96" width="30" height="22" rx="2" fill="#d9d4c6" />
        {[0, 1, 2, 3, 4].map((i) => i !== 1 && (
          <g key={i}>
            <rect x="84" y={134 + i * 36} width="162" height="30" rx="2" fill="#e6e1d3" stroke="#c9c3b2" />
            <path d={`M150 ${149 + i * 36}h30`} stroke="#8a8a7e" strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
        {/* open drawer cavity */}
        <rect x="84" y="170" width="162" height="30" fill="#0b2b24" />
        <g>
          <path d="M100 170H246L340 186H190Z" fill="#efe9da" stroke="#c9c3b2" />
          {[0, 1, 2, 3, 4].map((k) => {
            const x = 196 + k * 26
            const gone = k === 2
            return gone ? (
              <g key={k}>
                <rect x={x} y="140" width="16" height="38" rx="4" fill="#e79a6f" fillOpacity={beat === 1 ? 0.4 : 0} stroke={beat === 1 ? '#e79a6f' : '#b5ad99'} strokeWidth="2" strokeDasharray="4 3" style={{ transition: 'fill-opacity .6s, stroke .6s' }} />
                {beat === 1 && <text x={x + 8} y="164" textAnchor="middle" fontSize="13" fontWeight="600" fill="#98502f">?</text>}
              </g>
            ) : (
              <g key={k}>
                <rect x={x} y="146" width="16" height="32" rx="4" fill="#a9d8c1" stroke="#1f6a54" />
                <rect x={x - 1} y="140" width="18" height="8" rx="2" fill="#1f6a54" />
                <rect x={x + 2} y="158" width="12" height="10" fill="#fbfaf6" />
              </g>
            )
          })}
          <path d="M190 186H340V212H190Z" fill="#e6e1d3" stroke="#c9c3b2" />
          <path d="M100 200L190 212V186L100 170Z" fill="#d6d0c0" stroke="#c9c3b2" />
          <path d="M250 199h30" stroke="#8a8a7e" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* person */}
        <g>
          {/* legs */}
          <path d="M414 226H468L464 314H446L441 250L436 314H418Z" fill="#1c5c49" />
          <path d="M408 314h28v8h-32q0-6 4-8ZM446 314h18v8h-26q0-6 8-8Z" fill="#f4f1e8" />
          {/* far arm */}
          <path d="M466 152Q482 186 478 216" fill="none" stroke="#1f6a54" strokeWidth="15" strokeLinecap="round" />
          <circle cx="477" cy="226" r="7.5" fill="#c48d6d" />
          {/* neck and torso */}
          <rect x="432" y="118" width="16" height="24" fill="#c48d6d" />
          <path d="M410 146Q440 132 470 146L476 234H406Z" fill="#2b8668" />
          <path d="M430 138L440 156L450 138" fill="#c48d6d" />
          {/* badge and stethoscope */}
          <rect x="450" y="170" width="14" height="18" rx="2" fill="#f4f1e8" />
          <path d="M453 176h8" stroke="#b86b48" strokeWidth="2" />
          <path d="M424 142Q418 170 428 182" fill="none" stroke="#0b2b24" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="429" cy="185" r="4" fill="#d9d4c6" />
          {/* reaching arm */}
          <g style={{ opacity: beat === 0 ? 1 : 0, transition: 'opacity .6s' }}>
            <path d="M412 152L378 182L346 196" fill="none" stroke="#2b8668" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="336" cy="199" r="8" fill="#d9a382" />
          </g>
          <g style={{ opacity: beat === 1 ? 1 : 0, transition: 'opacity .6s' }}>
            <path d="M410 152L380 186L356 166" fill="none" stroke="#2b8668" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="350" cy="160" r="8" fill="#d9a382" />
          </g>
          {/* head */}
          <circle cx="440" cy="104" r="24" fill="#d9a382" />
          <ellipse cx="461" cy="108" rx="4" ry="6" fill="#c48d6d" />
          <path d="M414 106Q410 72 442 74Q474 76 468 116Q460 110 458 98Q442 96 428 88Q422 98 414 106Z" fill="#0b2b24" />
          <circle cx="470" cy="88" r="9" fill="#0b2b24" />
          <circle cx="426" cy="108" r="2.3" fill="#0b2b24" />
          <circle cx="440" cy="108" r="2.3" fill="#0b2b24" />
          {beat === 1 ? (
            <g fill="none" stroke="#0b2b24" strokeWidth="1.8" strokeLinecap="round">
              <path d="M421 99q5-4 10 0M436 99q5-4 9 0" />
              <ellipse cx="432" cy="120" rx="3" ry="3.5" fill="#7a3f2c" stroke="none" />
            </g>
          ) : (
            <path d="M427 119q5 3 10 0" fill="none" stroke="#7a3f2c" strokeWidth="1.8" strokeLinecap="round" />
          )}
        </g>
      </g>

      {/* log */}
      <g style={{ opacity: beat === 1 ? 1 : 0, transform: beat === 1 ? 'none' : 'translateY(12px)', transition: 'opacity .7s, transform .7s' }}>
        <rect x="24" y="14" width="244" height="120" rx="4" fill="#fbfaf6" stroke="#e79a6f" strokeWidth="2" />
        <text x="38" y="34" fontSize="12" className="font-mono" fill="#102823">DISPENSE LOG</text>
        {[['13:10', 'dispense logged', '#1f6a54'], ['13:42', 'waste logged', '#1f6a54'], ['----', 'no entry', '#b86b48'], ['15:05', 'count logged', '#1f6a54']].map(([t, v, c], i) => (
          <g key={v} className="font-mono" fontSize="12">
            {i === 2 && <rect x="32" y={43 + i * 21} width="228" height="20" fill="#e79a6f" fillOpacity=".28" />}
            <text x="38" y={57 + i * 21} fill="#5d6b66">{t}</text>
            <text x="90" y={57 + i * 21} fill={i === 2 ? '#98502f' : '#102823'}>{v}</text>
            <circle cx="250" cy={53 + i * 21} r="4" fill={c} />
          </g>
        ))}
      </g>

      {/* case file */}
      <g style={{ opacity: beat === 2 ? 1 : 0, transform: beat === 2 ? 'none' : 'scale(.97)', transformOrigin: '280px 180px', transition: 'opacity .8s, transform .8s' }}>
        <rect x="120" y="34" width="320" height="292" rx="3" fill="#fbfaf6" />
        <text x="280" y="60" textAnchor="middle" fontSize="11.5" className="font-mono" fill="#5d6b66">SUTTER HEALTH FACILITIES · 2026</text>
        <g transform="translate(280 108) scale(.8)" stroke="#102823" strokeWidth="2.8" fill="none" strokeLinecap="round">
          <path d="M0 -34V34M-22 34H22M-48 -22H48" />
          <path d="M-48 -22L-64 12H-32ZM48 -22L32 12H64Z" strokeWidth="1.8" strokeLinejoin="round" />
        </g>
        <text x="280" y="190" textAnchor="middle" fontSize="58" className="font-display" fill="#102823">$3.2M</text>
        <text x="280" y="218" textAnchor="middle" fontSize="13" className="font-mono" fill="#98502f">628+ alleged violations</text>
        {['No record of theft or loss', 'Inaccurate drug records', 'Missing inventories'].map((t, i) => (
          <g key={t}>
            <path d={`M160 ${246 + i * 22}l8 8m0-8l-8 8`} stroke="#b86b48" strokeWidth="2" />
            <text x="180" y={254 + i * 22} fontSize="13" fill="#102823">{t}</text>
          </g>
        ))}
      </g>
    </svg>
  )
}

/** A short illustrated setup for why medication records matter. */
export function CabinetStory() {
  const [held, setHeld] = useState(false)
  const [beat, setBeat] = useCycle(3, 5200, 0, held)
  return (
    <div data-cabinet className="grid items-start gap-x-12 gap-y-6 lg:grid-cols-12">
      <figure className="lg:col-span-7">
        <Scene beat={beat} />
        <figcaption className="t-small mt-2 text-muted-foreground">{beat < 2 ? 'Illustration of a fictional dispensing event.' : 'Illustrative summary of a public U.S. Department of Justice settlement.'}</figcaption>
      </figure>
      <div className="lg:col-span-5 lg:pt-2">
        <ol>
          {BEATS.map((b, i) => (
            <li key={b.title}>
              <button type="button" aria-pressed={i === beat} onClick={() => { setHeld(true); setBeat(i) }} className={cn('grid w-full cursor-pointer grid-cols-[2rem_1fr] border-t py-3.5 text-left transition-colors', i === beat ? 'border-[color:var(--signal)]' : 'border-border text-muted-foreground hover:text-foreground')}>
                <span className="t-mono pt-1.5 text-[color:var(--signal-ink)]">0{i + 1}</span>
                <span>
                  <span className="block font-display text-[1.4rem] leading-tight">{b.title}</span>
                  {i === beat && <span className="t-body mt-1.5 block text-foreground">{b.body}</span>}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="t-small border-t border-border pl-8 pt-3 text-muted-foreground">
          The claims were allegations only, with no finding of liability.{' '}
          <a href={DOJ} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-foreground">U.S. Department of Justice</a>
        </p>
      </div>
    </div>
  )
}
