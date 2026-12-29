import Link from 'next/link'
import { getEntry, nextEntry } from '@/content/work-index'
import { cn } from '@/lib/utils'

/** Small shared vocabulary. Each study arranges these differently. */

export function Crumb({ slug }: { slug: string }) {
  const e = getEntry(slug)
  return (
    <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[0.95rem] text-muted-foreground">
      <Link href="/work" className="link text-foreground">
        All work
      </Link>
      <span>{e.name}</span>
    </p>
  )
}

export function Facts({ rows, className }: { rows: [string, React.ReactNode][]; className?: string }) {
  return (
    <dl className={cn('grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4', className)}>
      {rows.map(([k, v]) => (
        <div key={k} className="border-t border-foreground/60 pt-2.5">
          <dt className="t-small text-muted-foreground">{k}</dt>
          <dd className="mt-0.5 text-[0.98rem] leading-snug">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Full-bleed deep green passage. */
export function Band({ children, id, className }: { children: React.ReactNode; id?: string; className?: string }) {
  return (
    <section id={id} data-tone="dark" className={cn('scroll-mt-16 bg-background text-foreground', className)}>
      {children}
    </section>
  )
}

export function Row({
  title,
  id,
  children,
  aside,
  wide,
}: {
  title: string
  id?: string
  children: React.ReactNode
  aside?: React.ReactNode
  wide?: boolean
}) {
  return (
    <section id={id} className="wrap grid scroll-mt-20 gap-x-10 gap-y-7 py-14 lg:grid-cols-12 lg:py-20">
      <div className="lg:col-span-4">
        <h2 className="t-2 max-w-[11em]">{title}</h2>
        {aside && <div className="t-body mt-4 max-w-[24rem] text-muted-foreground">{aside}</div>}
      </div>
      <div className={wide ? 'lg:col-span-8' : 'lg:col-span-7 lg:col-start-6'}>{children}</div>
    </section>
  )
}

export function Prose({ children, lead }: { children: React.ReactNode; lead?: boolean }) {
  return <div className={cn('max-w-[40rem] space-y-5', lead ? 't-lead' : 't-body')}>{children}</div>
}

export function Lines({ items }: { items: readonly string[] }) {
  return (
    <ul className="max-w-[44rem] border-b border-border">
      {items.map((t) => (
        <li key={t} className="t-body border-t border-border py-3.5">
          {t}
        </li>
      ))}
    </ul>
  )
}

export function Depth({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="disclosure border-t border-border last:border-b">
      <summary className="t-3">{title}</summary>
      <div className="t-body max-w-[42rem] space-y-3 pb-6 text-muted-foreground">{children}</div>
    </details>
  )
}

export function Fig({
  src,
  alt,
  w,
  h,
  children,
  className,
  imgClass,
}: {
  src: string
  alt: string
  w: number
  h: number
  children?: React.ReactNode
  className?: string
  imgClass?: string
}) {
  return (
    <figure className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={w} height={h} loading="lazy" className={cn('h-auto w-full', imgClass)} />
      {children && <figcaption className="t-small mt-3 max-w-[40rem] text-muted-foreground">{children}</figcaption>}
    </figure>
  )
}

/** Large result with its denominator attached. */
export function Figure({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-foreground/60 pt-3">
      <p className="font-display text-[clamp(2.7rem,5vw,4.8rem)] font-light leading-none tracking-[-0.045em]">{value}</p>
      <p className="t-small mt-2.5 max-w-[17rem] text-muted-foreground">{children}</p>
    </div>
  )
}

export function NextCase({ slug }: { slug: string }) {
  const n = nextEntry(slug)
  return (
    <Link href={`/work/${n.slug}`} className="group block border-t border-border">
      <span className="wrap grid gap-4 py-14 lg:grid-cols-12 lg:py-20">
        <span className="t-body text-muted-foreground lg:col-span-4">
          Next project
          <br />
          {n.name}
        </span>
        <span className="t-1 block transition-transform duration-700 group-hover:translate-x-3 lg:col-span-8">{n.question}</span>
      </span>
    </Link>
  )
}

/** Tools and outside links for a project. */
export function Stack({ slug, className }: { slug: string; className?: string }) {
  const e = getEntry(slug)
  return (
    <div className={cn('flex flex-wrap items-center gap-x-8 gap-y-4', className)}>
      {e.stack && (
        <ul aria-label="Tools and methods" className="flex flex-wrap gap-1.5">
          {e.stack.map((s) => <li key={s} className="border border-border px-2.5 py-1 font-mono text-[0.74rem] text-muted-foreground">{s}</li>)}
        </ul>
      )}
      {(e.code || e.live) && (
        <span className="flex gap-6 text-[0.95rem]">
          {e.live && <a href={e.live} target="_blank" rel="noreferrer" className="link">Live demo ↗</a>}
          {e.code && <a href={e.code} target="_blank" rel="noreferrer" className="link">Code on GitHub ↗</a>}
        </span>
      )}
    </div>
  )
}

export function Metrics({ rows, className }: { rows: [string, string][]; className?: string }) {
  return (
    <dl className={cn('grid grid-cols-2 gap-x-8 gap-y-7 lg:grid-cols-4', className)}>
      {rows.map(([v, l]) => (
        <div key={l} className="flex flex-col-reverse justify-end border-t border-foreground/60 pt-3">
          <dt className="t-small mt-2 max-w-[16rem] text-muted-foreground">{l}</dt>
          <dd className="font-display text-[clamp(2.1rem,3.4vw,3.2rem)] font-light leading-none tracking-[-0.035em]">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/** In-page outline, so a case study can be walked through while screen sharing. */
export function Outline({ items }: { items: [string, string][] }) {
  return (
    <nav aria-label="On this page" className="wrap">
      <ol className="no-bar flex gap-6 overflow-x-auto border-y border-border py-3 text-[0.88rem]">
        {items.map(([id, l], i) => (
          <li key={id} className="shrink-0">
            <a href={`#${id}`} className="text-muted-foreground hover:text-foreground"><span className="t-mono mr-1.5 text-[color:var(--signal-ink)]">{String(i + 1).padStart(2, '0')}</span>{l}</a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** A wide labeled section with a heading on top. */
export function Section({ id, kicker, title, lead, children, className, inner }: { id?: string; kicker: string; title: string; lead?: React.ReactNode; children: React.ReactNode; className?: string; inner?: string }) {
  return (
    <section id={id} className={cn('scroll-mt-20', className)}>
      <div className={cn('wrap py-16 lg:py-24', inner)}>
        <div className="mb-10 grid gap-5 lg:mb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="t-mono uppercase text-[color:var(--signal-ink)]">{kicker}</p>
            <h2 className="t-1 mt-3 !text-[clamp(2.1rem,3.4vw,3.4rem)]">{title}</h2>
          </div>
          {lead && <div className="t-body text-muted-foreground lg:col-span-5">{lead}</div>}
        </div>
        {children}
      </div>
    </section>
  )
}

export function Points({ items, cols = 3 }: { items: readonly (readonly [string, string])[]; cols?: 2 | 3 }) {
  return (
    <div className={cn('grid gap-x-10 gap-y-9 sm:grid-cols-2', cols === 3 && 'lg:grid-cols-3')}>
      {items.map(([t, d]) => (
        <div key={t} className="border-t border-foreground/50 pt-3.5">
          <h3 className="t-3">{t}</h3>
          <p className="t-body mt-2 text-muted-foreground">{d}</p>
        </div>
      ))}
    </div>
  )
}
