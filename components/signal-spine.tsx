'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * One continuous vertical line with a deflection at every [data-beat] inside
 * its parent. It is drawn as far as the reader has scrolled.
 */
export function SignalSpine({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const [d, setD] = useState('')
  const [h, setH] = useState(0)

  useEffect(() => {
    const svg = ref.current!
    const host = svg.parentElement!
    let raf = 0
    const build = () => {
      const top = host.getBoundingClientRect().top
      const H = host.offsetHeight
      const ys = [...host.querySelectorAll('[data-beat]')].map((n) => n.getBoundingClientRect().top - top + 14)
      let p = 'M20 0'
      ys.forEach((y) => {
        p += `L20 ${y - 16}L22 ${y - 10}L18 ${y - 6}L38 ${y}L4 ${y + 7}L23 ${y + 12}L20 ${y + 18}`
      })
      p += `L20 ${H}`
      setD(p)
      setH(H)
    }
    const draw = () => {
      raf = 0
      const r = host.getBoundingClientRect()
      const seen = Math.min(1, Math.max(0, (window.innerHeight * 0.72 - r.top) / r.height))
      svg.style.setProperty('--seen', `${(seen * 100).toFixed(2)}%`)
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }
    build()
    draw()
    const ro = new ResizeObserver(() => {
      build()
      draw()
    })
    ro.observe(host)
    window.addEventListener('scroll', on, { passive: true })
    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
    }
  }, [])

  return (
    <svg ref={ref} width="40" height={h} viewBox={`0 0 40 ${h || 1}`} className={`pointer-events-none absolute left-0 top-0 ${className ?? ''}`} aria-hidden="true">
      <path d={d} fill="none" stroke="var(--border)" strokeWidth="1.4" />
      <path d={d} fill="none" stroke="var(--signal)" strokeWidth="1.7" style={{ clipPath: 'inset(0 -10px calc(100% - var(--seen, 0%)) -10px)', transformBox: 'view-box' } as React.CSSProperties} />
    </svg>
  )
}
