'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { site } from '@/content/site'
import { primaryNav } from '@/content/site-nav'
import { cn } from '@/lib/utils'

/** Underline drawn as a single deflection rather than a rule. */
function Wave() {
  return (
    <svg
      viewBox="0 0 60 10"
      preserveAspectRatio="none"
      className="wave pointer-events-none absolute inset-x-0 -bottom-1.5 h-2.5 w-full overflow-visible"
      aria-hidden="true"
    >
      <path
        className="wave-path"
        d="M0 6H22L25 6 28 1.5 31.5 9.5 34 6H60"
        fill="none"
        stroke="var(--signal)"
        strokeWidth="1.3"
        pathLength="120"
      />
    </svg>
  )
}

/** The bar takes the tone of whatever section is passing beneath it. */
export function SiteHeader() {
  const path = usePathname()
  const [dark, setDark] = useState(false)
  const [moved, setMoved] = useState(false)

  useEffect(() => {
    let raf = 0
    const read = () => {
      raf = 0
      setMoved(window.scrollY > 24)
      const zones = document.querySelectorAll<HTMLElement>('main [data-tone="dark"]')
      let d = false
      zones.forEach((z) => {
        const r = z.getBoundingClientRect()
        if (r.top <= 20 && r.bottom >= 40) d = true
      })
      setDark(d)
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    window.addEventListener('tonechange', on)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      window.removeEventListener('tonechange', on)
    }
  }, [path])

  const active = (href: string) => path.startsWith(href)

  return (
    <header
      data-tone={dark ? 'dark' : undefined}
      className={cn(
        'sticky top-0 z-50 text-foreground transition-colors duration-500',
        moved ? 'bg-background' : 'bg-transparent',
      )}
    >
      <a
        href="#main"
        className="absolute left-4 top-2 z-10 -translate-y-20 bg-foreground px-4 py-2 text-sm text-background focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link href="/" className="font-display text-[1.3rem] tracking-[-0.02em]" aria-label="Ishika Nahar, home">
          {site.fullName}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {primaryNav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active(n.href) ? 'page' : undefined}
              className="relative py-1 text-[0.95rem]"
            >
              {n.label}
              <Wave />
            </Link>
          ))}
          <a href={site.links.resume} target="_blank" rel="noreferrer" className="btn btn-line min-h-10 px-4 py-1.5">
            Resume
          </a>
        </nav>

        <div className="flex items-center gap-5 md:hidden">
          <a href={site.links.resume} target="_blank" rel="noreferrer" className="py-2 text-[0.95rem] font-medium">
            Resume
          </a>
          <details className="group relative" key={path}>
            <summary className="flex min-h-11 cursor-pointer list-none items-center text-[0.95rem] [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Menu</span>
              <span className="hidden group-open:inline">Close</span>
            </summary>
            <nav
              aria-label="Primary"
              className="absolute right-0 top-12 w-[min(78vw,18rem)] bg-background p-6 shadow-[0_24px_60px_-20px_rgb(16_40_35/0.4)]"
            >
              {primaryNav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active(n.href) ? 'page' : undefined}
                  className="block border-b py-3 font-display text-2xl last:border-0 aria-[current=page]:text-primary"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
