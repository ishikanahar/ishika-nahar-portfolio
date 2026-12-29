import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/page-shell'
import { WaterPhoto } from '@/components/about/water-photo'
import { photos } from '@/content/photos'
import { site } from '@/content/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Ishika Nahar grew up in Kolkata and studies Cognitive Science and Neurobiology at UC San Diego. Swimming, travel and the people around the work.',
}

type P = (typeof photos)[keyof typeof photos]
function Photo({ p, className, img }: { p: P; className?: string; img?: string }) {
  return (
    <figure className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" className={cn('h-auto w-full', img)} />
      <figcaption className="t-small mt-2.5 text-muted-foreground">{p.caption}</figcaption>
    </figure>
  )
}

export default function AboutPage() {
  return (
    <PageShell>
      {/* Kolkata to California */}
      <header className="wrap relative grid items-end gap-x-10 gap-y-8 pb-20 pt-10 lg:grid-cols-12 lg:pb-32 lg:pt-16">
        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photos.portrait.src} alt={photos.portrait.alt} width={1024} height={1024} className="aspect-[4/5] w-full object-cover object-[center_20%]" />
        </div>
        <div className="relative z-10 lg:col-span-8 lg:col-start-1 lg:row-start-1 lg:pb-14">
          <h1 className="t-hero rise lg:!text-[clamp(4rem,8.6vw,9rem)]">
            Kolkata
            <br />
            <span className="lg:pl-[0.9em]">to California</span>
          </h1>
          <div className="t-lead mt-8 max-w-[31rem] space-y-4">
            <p>
              I grew up in Kolkata, went to La Martinière for Girls, and moved to San Diego for university. I’m now finishing
              two degrees at UC San Diego and doing honors research in computational neuroscience.
            </p>
            <p>I like questions that need both a brain and a laptop. I also like being near water.</p>
          </div>
        </div>
      </header>

      {/* Why two degrees */}
      <section className="border-y border-border">
        <div className="wrap py-20 lg:py-28">
          <h2 className="t-1">Why two degrees?</h2>
          <div className="mt-12 grid gap-x-14 gap-y-10 lg:grid-cols-[1fr_1fr_0.95fr]">
            <div>
              <h3 className="t-2 text-primary">Neurobiology</h3>
              <p className="t-lead mt-4">asks what the cells and circuits are doing.</p>
            </div>
            <div className="lg:pt-16">
              <h3 className="t-2 text-copper-deep">Cognitive Science</h3>
              <p className="t-lead mt-4">asks what that activity means for behavior, and how you might model it.</p>
            </div>
            <div className="lg:pt-32">
              <p className="t-body text-muted-foreground">
                Most of what I work on sits between those two. To decode a choice, or notice that one mouse is watching
                another, you need to respect the biology and check the statistics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Building things */}
      <section className="wrap grid items-center gap-x-10 gap-y-10 py-20 lg:grid-cols-12 lg:py-32">
        <Photo p={photos.designedToExpire} className="lg:col-span-5" />
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="t-1">Building things</h2>
          <div className="t-lead mt-6 max-w-[34rem] space-y-4">
            <p>
              I understand an idea better once someone can click on it. That has meant a review tool for mouse behavior, an
              evidence card for a pathology model, and an assistant that knows when to interrupt.
            </p>
            <p>
              This one is Designed to Expire, a class project about what a price tag leaves out.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/work/designed-to-expire" className="link">Pull the tag</Link>
            <Link href="/work" className="link">All my work</Link>
          </div>
        </div>
      </section>

      {/* A life in motion */}
      <section id="motion" data-tone="dark" className="scroll-mt-16 bg-background text-foreground">
        <WaterPhoto src={photos.swimming.src} alt={photos.swimming.alt} />
        <div className="wrap grid gap-x-10 gap-y-12 pb-20 pt-12 lg:grid-cols-12 lg:pb-32 lg:pt-16">
          <div className="lg:col-span-7">
            <h2 className="t-1">I’ve spent most of my life swimming.</h2>
            <p className="t-lead mt-6 max-w-[36rem]">
              Somewhere along the way, I also picked up skating, ran marathons, and recently found myself learning to navigate
              ski slopes.
            </p>
            <p className="t-body mt-6 max-w-[36rem] text-muted-foreground">
              Breaststroke is my stroke. I won the 50, 100 and 200 metres at the CISCE Nationals and qualified for the School
              Games Federation of India.
            </p>
          </div>
          <Photo p={photos.swimTeam} className="lg:col-span-5 lg:-mt-32" />
        </div>
      </section>

      {/* Community */}
      <section id="community" className="wrap scroll-mt-16 py-20 lg:py-32">
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-12">
          <Photo p={photos.houseCaptain} className="lg:col-span-8" />
          <div className="lg:col-span-4 lg:pt-10">
            <h2 className="t-1 !text-[clamp(2.3rem,3.7vw,3.8rem)]">The people part</h2>
            <p className="t-body mt-5">
              In Kolkata I was Martin House Captain for 2022 to 2023. That meant flags, drills, and getting a lot of people to
              care about the same thing on the same day.
            </p>
          </div>
          <Photo p={photos.sportsDay} className="lg:col-span-5 lg:col-start-2" />
          <div className="self-end lg:col-span-5 lg:col-start-8">
            <h3 className="t-2">Later, at UC San Diego</h3>
            <p className="t-body mt-4">
              I spent a summer as a Muir College orientation leader, welcoming students who were as new as I had been.
            </p>
          </div>
        </div>
      </section>

      {/* Somewhere outside */}
      <section className="bg-secondary pb-20 pt-20 lg:pb-32 lg:pt-28">
        <div className="wrap">
          <h2 className="t-1">Somewhere outside</h2>
        </div>
        <div className="wrap mt-10 grid items-start gap-x-5 gap-y-12 sm:grid-cols-12 lg:mt-14">
          <Photo p={photos.yosemite} className="sm:col-span-5" />
          <Photo p={photos.skiing} className="ml-auto w-[84%] sm:col-span-4 sm:mt-[13vw] sm:w-full" />
          <Photo p={photos.helicopter} className="w-[72%] sm:col-span-3 sm:mt-[5vw] sm:w-full" />
        </div>
      </section>

      <section className="wrap grid gap-8 py-20 lg:grid-cols-12 lg:py-28">
        <h2 className="t-1 lg:col-span-7">If any of this overlaps with what you do, say hello.</h2>
        <div className="flex flex-wrap items-end gap-4 lg:col-span-5">
          <a href={`mailto:${site.email}`} className="btn btn-solid">{site.email}</a>
          <a href={site.links.resume} target="_blank" rel="noreferrer" className="btn btn-line">Resume (PDF)</a>
        </div>
      </section>
    </PageShell>
  )
}
