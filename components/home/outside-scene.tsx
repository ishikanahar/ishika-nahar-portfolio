'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { photos } from '@/content/photos'
import { clamp01, smooth } from '@/lib/mind/scenes'

/**
 * One line leaves the brain, becomes a trace, then a ripple, then a ridge.
 * The stage canvas is lifted above the photographs here, so text and photos
 * live in two separate sticky layers on either side of it.
 */
export function OutsideScene() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current!
    let raf = 0
    let wasDark = false
    const run = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = clamp01(-r.top / (r.height - window.innerHeight))
      const water = smooth(0.13, 0.27, p) * (1 - smooth(0.55, 0.66, p))
      const ridge = smooth(0.6, 0.76, p)
      const set = (k: string, v: number) => el.style.setProperty(k, v.toFixed(3))
      set('--open', 1 - smooth(0.12, 0.2, p))
      set('--water', water)
      set('--watertext', smooth(0.27, 0.34, p) * (1 - smooth(0.52, 0.58, p)))
      set('--ridge', ridge)
      set('--ridgetext', smooth(0.7, 0.8, p))
      set('--drift', 1 - smooth(0.6, 1, p))
      const dark = water > 0.5
      if (dark !== wasDark) {
        wasDark = dark
        requestAnimationFrame(() => window.dispatchEvent(new Event('tonechange')))
      }
      el.querySelectorAll('[data-layer]').forEach((n) => {
        if (dark) n.setAttribute('data-tone', 'dark')
        else n.removeAttribute('data-tone')
      })
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(run)
    }
    run()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])

  const peaks = [
    { p: photos.yosemite, c: 'left-[6%] top-[33%] w-[42%] sm:left-[34%] sm:top-[17%] sm:w-[min(22.5vw,38svh)]', d: 9 },
    { p: photos.skiing, c: 'right-[6%] top-[41%] w-[42%] sm:right-auto sm:left-[58%] sm:top-[23%] sm:w-[min(19.5vw,35svh)]', d: 16 },
    { p: photos.helicopter, c: 'hidden sm:block sm:left-[79%] sm:top-[14%] sm:w-[min(16vw,30svh)]', d: 24 },
  ]

  return (
    <section
      ref={ref}
      id="outside"
      data-scene="outside"
      className="relative h-[430vh]"
      style={{ '--open': 1, '--water': 0, '--watertext': 0, '--ridge': 0, '--ridgetext': 0, '--drift': 1 } as React.CSSProperties}
    >
      {/* behind the line */}
      <div className="absolute inset-0">
        <div data-layer data-anchor="ridge" className="sticky top-0 h-[100svh] overflow-hidden">
          <div className="absolute inset-0 bg-[#0b2b24]" style={{ opacity: 'var(--water)' }} />
          <figure
            data-anchor="pool"
            className="absolute left-1/2 top-[49%] aspect-[1024/634] w-[min(100vw,1180px,122svh)] -translate-x-1/2 -translate-y-1/2"
            style={{ opacity: 'var(--water)' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photos.swimming.src}
              alt={photos.swimming.alt}
              width={1024}
              height={634}
              loading="lazy"
              className="size-full object-cover"
            />
          </figure>

          <div
            className="absolute inset-0"
            style={{ opacity: 'var(--ridge)', background: 'linear-gradient(#f7f7f2 0%, #e4ebe1 55%, #9dbbab 78%, #0b2b24 100%)' }}
          >
            {peaks.map(({ p, c, d }) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={p.src}
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                loading="lazy"
                className={`absolute h-auto object-contain ${c}`}
                style={{ transform: `translateY(calc(var(--drift) * ${d}vh))` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* in front of the line */}
      <div className="pointer-events-none absolute inset-0">
        <div data-layer className="sticky top-0 z-[4] h-[100svh]">
          <div className="wrap absolute inset-x-0 top-[17%] lg:top-[19%]" style={{ opacity: 'var(--open)' }}>
            <p className="t-mono uppercase text-muted-foreground">
              <span className="text-copper-deep">05</span> / Outside the lab
            </p>
            <h2 className="t-1 mt-4 max-w-[13em]">The signal doesn&apos;t stop when I leave the lab.</h2>
          </div>

          <div className="wrap absolute inset-x-0 bottom-[7%] lg:bottom-[9%]" style={{ opacity: 'var(--watertext)' }}>
            <p className="t-2 max-w-[17em] [text-shadow:0_1px_28px_rgb(6_30_40/0.75)]">
              I&apos;ve spent most of my life swimming.
            </p>
            <p className="t-body mt-2.5 max-w-[32rem] [text-shadow:0_1px_16px_rgb(6_30_40/0.9)]">
              Somewhere along the way, I also picked up skating, ran marathons, and recently found myself learning to
              navigate ski slopes.
            </p>
          </div>

          <div
            className="wrap absolute inset-x-0 top-[12%] lg:top-[17%]"
            style={{ opacity: 'var(--ridgetext)', visibility: 'visible' }}
          >
            <div className="sm:max-w-[26vw]">
              <h3 className="t-2">These days I look for reasons to be outside.</h3>
              <p className="t-body mt-3">Yosemite, a snowy ridge, the sky over Boston.</p>
              <Link href="/about" className="link pointer-events-auto mt-3">
                More about me
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
