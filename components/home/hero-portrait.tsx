'use client'

import { useEffect, useRef } from 'react'

/**
 * Genuine portrait with its background removed, so it can share the page with
 * the brain. Leaves the frame as the reader starts to scroll.
 */
export function HeroPortrait({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const run = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const t = Math.min(1, window.scrollY / (window.innerHeight * 0.75))
      el.style.transform = `translate3d(${t * 9}%, ${t * 14}%, 0)`
      el.style.opacity = String(1 - Math.max(0, t - 0.35) * 1.5)
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(run)
    }
    window.addEventListener('scroll', on, { passive: true })
    run()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
    }
  }, [])

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute right-[-7%] top-[14svh] w-[74vw] max-w-[24rem] will-change-transform sm:right-[4%] lg:bottom-0 lg:right-[max(0.5vw,calc(50vw-46rem))] lg:top-auto lg:w-[min(41vw,72svh)] lg:max-w-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={1024}
        height={1024}
        fetchPriority="high"
        className="h-auto w-full [mask-image:linear-gradient(to_bottom,black_70%,transparent_99%)] lg:[mask-image:none]"
      />
    </div>
  )
}
