'use client'

import { useEffect, useRef } from 'react'

/** A slow refraction over the pool, strongest at the water line. The swimmer stays sharp. */
export function WaterPhoto({ src, alt }: { src: string; alt: string }) {
  const turb = useRef<SVGFETurbulenceElement>(null)
  const box = useRef<HTMLElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let on = false
    let n = 0
    const run = (t: number) => {
      if (n++ % 3 === 0) {
        const k = 0.011 + 0.0016 * Math.sin(t / 2600)
        turb.current?.setAttribute('baseFrequency', `${k.toFixed(5)} ${(k * 3.1).toFixed(5)}`)
      }
      if (on) raf = requestAnimationFrame(run)
    }
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting
      cancelAnimationFrame(raf)
      if (on) raf = requestAnimationFrame(run)
    })
    io.observe(box.current!)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <figure ref={box} className="relative overflow-hidden">
      <svg className="absolute size-0" aria-hidden="true">
        <filter id="pool-water" x="0" y="0" width="100%" height="100%">
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.011 0.034" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="16" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={1024} height={634} loading="lazy" className="w-full lg:h-[92vh] lg:object-cover lg:object-[center_24%]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        width={1024}
        height={634}
        loading="lazy"
        className="absolute inset-0 size-full lg:object-cover lg:object-[center_24%]"
        style={{ filter: 'url(#pool-water)', maskImage: 'linear-gradient(to bottom, transparent 66%, #000 86%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 66%, #000 86%)' }}
      />
      <div className="absolute inset-x-0 bottom-0 h-[14%] bg-[linear-gradient(transparent,#0b2b24)]" />
    </figure>
  )
}
