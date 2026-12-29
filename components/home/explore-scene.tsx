'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { photos } from '@/content/photos'
import { mind } from '@/lib/mind/store'
import { BrainGrab, PauseButton } from '@/components/mind/brain-controls'
import { cn } from '@/lib/utils'

interface Theme {
  id: string
  label: string
  /** decorative pathways to light, and how far to turn (degrees) */
  lines: number[]
  yaw: number
  pitch: number
  title: string
  text: string
  region?: string
  href?: string
  link?: string
  photo?: { src: string; alt: string; width: number; height: number }
}

const RESEARCH: Theme[] = [
  {
    id: 'dynamics', label: 'Neural dynamics', lines: [1, 15, 10, 24], yaw: 50, pitch: 30,
    title: 'Receiving prosocial aid',
    region: 'Research regions: anterior cingulate and insula are two candidates in my proposal.',
    text: 'How do neural rhythms change in a restrained rat while another rat learns to free it? Honors thesis with Dr. Lara Rangel.',
    href: '/work/rangel-prosocial-aid', link: 'Research design',
  },
  {
    id: 'health', label: 'Healthcare intelligence', lines: [0, 14, 4, 18], yaw: 40, pitch: 6,
    title: 'Evaluating a pharmacy assistant',
    region: 'Analogy: prefrontal cortex, linked to monitoring and checking decisions.',
    text: 'At Luveo Health I built the evaluation pipeline that traces a wrong answer from Pip back to its scenario.',
    href: '/work/luveo-compliance-copilot', link: 'Luveo case study',
  },
  {
    id: 'behavior', label: 'Behavioral modeling', lines: [6, 20, 8, 22], yaw: 0, pitch: -12,
    title: 'Social observation in mice',
    region: 'Analogy: superior temporal sulcus, linked to reading other animals’ movements.',
    text: 'Pose tracking, movement features and an XGBoost classifier that detects when one mouse is watching another.',
    href: '/work/sternson-behavioral-ml', link: 'Sternson Lab work',
  },
  {
    id: 'decoding', label: 'Neural decoding', lines: [9, 23, 11, 25], yaw: -20, pitch: 24,
    title: 'Predicting a choice',
    region: 'Analogy: motor and parietal areas, since the mouse responds by turning a wheel.',
    text: 'Predicting an animal’s decision from 1,557 neurons, checked against 200 shuffled-label runs.',
    href: '/work/neural-decoder-steinmetz', link: 'Decoding study',
  },
  {
    id: 'imaging', label: 'Biomedical imaging', lines: [13, 27, 5, 19], yaw: -80, pitch: 6,
    title: 'What does a pathology model rely on?',
    region: 'Analogy: visual cortex, which pulls structure out of images.',
    text: 'K-Scope tests whether a tissue model’s prediction depends on the features it should. First place at the Owkin hackathon in San Francisco.',
    href: '/work/owkin-foundation-model-evaluation', link: 'K-Scope case study',
  },
  {
    id: 'hci', label: 'Human-computer interaction', lines: [7, 21, 12, 26], yaw: -24, pitch: -8,
    title: 'MOMentum and Designed to Expire',
    region: 'Analogy: temporal-parietal paths, which connect what we see to what we do.',
    text: 'An assistant that speaks first at the right moment, and smart-glasses cues that show how long a product will last.',
    href: '/work#projects', link: 'See both projects',
  },
]

const OUTSIDE: Theme[] = [
  {
    id: 'movement', label: 'Movement', lines: [0, 4, 11], yaw: 20, pitch: 10,
    title: 'Learning to ski',
    text: 'I used to skate and run marathons. Ski slopes are the newest thing I’m learning to navigate.',
    photo: photos.skiing,
  },
  {
    id: 'swimming', label: 'Swimming', lines: [6, 7, 10], yaw: -10, pitch: -10,
    title: 'Most of my life, in the water',
    text: 'I won the CISCE Nationals in the 50, 100 and 200 m breaststroke before moving to San Diego.',
    href: '/about#motion', link: 'More on swimming', photo: photos.swimming,
  },
  {
    id: 'exploration', label: 'Exploration', lines: [5, 9, 13], yaw: -40, pitch: 8,
    title: 'Camping in Yosemite', text: 'Wet granite, a waterfall and no laptop.', photo: photos.yosemite,
  },
  {
    id: 'leadership', label: 'Leadership', lines: [0, 1, 15], yaw: 34, pitch: 14,
    title: 'House captain', text: 'I led Martin House at La Martinière for Girls in Kolkata, 2022 to 2023.',
    href: '/about#community', link: 'School days', photo: photos.houseCaptain,
  },
  {
    id: 'travel', label: 'Travel', lines: [3, 12], yaw: -30, pitch: 18,
    title: 'Above Boston', text: 'A helicopter ride at sunset.', photo: photos.helicopter,
  },
  {
    id: 'community', label: 'Community', lines: [1, 2, 16], yaw: 8, pitch: 28,
    title: 'The year we won Sports Day',
    text: 'In Kolkata it was house teams. At UC San Diego I welcomed new students as a Muir College orientation leader.',
    href: '/about#community', link: 'More on community', photo: photos.sportsDay,
  },
  {
    id: 'projects', label: 'Personal projects', lines: [6, 8, 11], yaw: -14, pitch: 0,
    title: 'Things I wanted to exist',
    text: 'A personal assistant that knows when to speak up, and smart glasses that show how long a product lasts.',
    href: '/work#glance', link: 'See all projects', photo: photos.designedToExpire,
  },
]

const RAD = Math.PI / 180

export function ExploreScene() {
  const [mode, setMode] = useState<'research' | 'outside'>('research')
  const [id, setId] = useState<string | null>(null)
  const list = mode === 'research' ? RESEARCH : OUTSIDE
  const t = list.find((x) => x.id === id) ?? null

  useEffect(() => {
    mind.set({ focus: t ? t.lines : null, focusYaw: t ? t.yaw * RAD : 0, focusPitch: t ? t.pitch * RAD : 0 })
    return () => mind.set({ focus: null, focusYaw: 0, focusPitch: 0 })
  }, [t])

  return (
    <section id="explore" data-scene="explore" className="relative lg:h-[170vh]">
      <div className="scene-hold flex items-center">
        <BrainGrab
          label="Brain explorer. Drag or use the arrow keys to rotate."
          className="absolute left-0 top-0 h-[46svh] w-full lg:left-[30%] lg:top-[14%] lg:h-[74%] lg:w-[41%]"
        />
        <div data-brain className="absolute inset-x-0 top-4 h-[42svh] lg:hidden" aria-hidden="true" />
        <div className="wrap pointer-events-none grid w-full gap-8 pb-20 pt-[48svh] lg:grid-cols-12 lg:pb-0 lg:pt-14">
          <div className="pointer-events-auto lg:col-span-4">
            <h2 className="t-1">Pick a thought.</h2>
            <p className="t-body mt-3 max-w-[22rem] text-muted-foreground">
              Turn the brain, or choose a theme to see the work behind it.
            </p>
            <div className="mt-5" role="group" aria-label="Explorer mode">
              {(
                [
                  ['research', 'Research'],
                  ['outside', 'Outside the lab'],
                ] as const
              ).map(([m, l]) => (
                <button
                  key={m}
                  type="button"
                  className="seg"
                  aria-pressed={mode === m}
                  onClick={() => {
                    setMode(m)
                    setId(null)
                  }}
                >
                  {l}
                </button>
              ))}
            </div>
            <ul className="mt-3">
              {list.map((x) => (
                <li key={x.id}>
                  <button
                    type="button"
                    aria-pressed={id === x.id}
                    onClick={() => setId(id === x.id ? null : x.id)}
                    className={cn(
                      'group flex min-h-11 w-full max-w-[22rem] cursor-pointer items-center gap-3 text-left font-display text-[1.45rem] leading-tight tracking-[-0.01em] transition-colors',
                      id && id !== x.id ? 'text-muted-foreground' : 'text-foreground',
                    )}
                  >
                    <span
                      className={cn(
                        'h-px bg-copper transition-[width] duration-500',
                        id === x.id ? 'w-9' : 'w-0 group-hover:w-4',
                      )}
                      aria-hidden="true"
                    />
                    {x.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div aria-live="polite" className="pointer-events-auto min-h-[15rem] lg:col-span-3 lg:col-start-10 lg:self-center">
            {t ? (
              <div key={t.id} className="rise">
                {t.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={t.photo.src}
                    alt={t.photo.alt}
                    width={t.photo.width}
                    height={t.photo.height}
                    className="mb-5 max-h-[42vh] w-full object-cover"
                  />
                )}
                <h3 className="t-2">{t.title}</h3>
                <p className="t-body mt-3">{t.text}</p>
                {t.region && <p className="t-small mt-4 border-l-2 border-copper pl-3 text-muted-foreground">{t.region}</p>}
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
                  {t.href && (
                    <Link href={t.href} className="link">
                      {t.link}
                    </Link>
                  )}
                  <button type="button" onClick={() => setId(null)} className="min-h-10 cursor-pointer text-muted-foreground hover:text-foreground">
                    Back to overview
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <p className="t-small text-muted-foreground">
                  Each research theme lights a path near a related region. Rangel’s come from my proposal; the others are analogies.
                </p>
                <PauseButton className="mt-3" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
