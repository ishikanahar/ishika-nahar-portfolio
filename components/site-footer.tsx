import Link from 'next/link'
import { site } from '@/content/site'
import { primaryNav } from '@/content/site-nav'

/** Quiet colophon. Always on deep green, so every page ends in the same place. */
export function SiteFooter() {
  return (
    <footer data-tone="dark" className="relative">
      <div className="absolute inset-0 -z-[2] bg-background" aria-hidden="true" />
      <div className="wrap pb-8 pt-10">
        <div data-anchor="baseline" className="mb-9 h-4 w-full" aria-hidden="true" />
        <div className="flex flex-col gap-7 md:flex-row md:items-baseline md:justify-between">
          <p className="font-display text-xl tracking-[-0.015em]">{site.fullName}</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2 text-[0.95rem]">
            {primaryNav.map((n) => (
              <Link key={n.href} href={n.href} className="py-1 text-muted-foreground hover:text-foreground">
                {n.label}
              </Link>
            ))}
            <a
              href={site.links.resume}
              target="_blank"
              rel="noreferrer"
              className="py-1 text-muted-foreground hover:text-foreground"
            >
              Resume
            </a>
          </nav>
        </div>
        <p className="t-small mt-9 max-w-[75ch] text-muted-foreground">
          The brain on this site is a modified version of the FreeSurfer <i>fsaverage</i> cortical surface, a group
          average rather than anyone&apos;s scan.{' '}
          <a href="/brain/LICENSE.txt" className="underline underline-offset-4 hover:text-foreground">
            Credits and licence
          </a>
          . Its activity is decorative.
        </p>
      </div>
    </footer>
  )
}
