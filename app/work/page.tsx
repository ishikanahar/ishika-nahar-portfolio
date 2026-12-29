import type { Metadata } from 'next'
import { PageShell } from '@/components/page-shell'
import { WorkIndex } from '@/components/work-index'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Research and projects by Ishika Nahar in computational neuroscience, behavioral machine learning, neural decoding and healthcare AI.',
}

export default function WorkPage() {
  return (
    <PageShell>
      <header className="wrap grid gap-4 pb-5 pt-8 lg:grid-cols-12 lg:items-end lg:pb-4 lg:pt-10">
        <h1 className="t-hero rise lg:col-span-8 lg:!text-[clamp(3rem,4.2vw,4.4rem)]">Every project started as a question.</h1>
        <div className="rise lg:col-span-4" style={{ '--d': '120ms' } as React.CSSProperties}>
          <p className="t-body text-muted-foreground">Research and builds in computational neuroscience, machine learning and healthcare AI.</p>
          <p className="mt-2 flex gap-6 text-[0.95rem]">
            <a href={site.links.github} target="_blank" rel="noreferrer" className="link">GitHub</a>
            <a href={site.links.resume} className="link">Resume</a>
          </p>
        </div>
      </header>
      <WorkIndex />
    </PageShell>
  )
}
