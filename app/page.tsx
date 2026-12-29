import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { MindStage } from '@/components/mind/mind-stage'
import { LandingDemos } from '@/components/landing-demos'
import { ContactLines, CONTACT_COPY } from '@/components/contact-lines'
import { ChapterRail } from '@/components/home/chapter-rail'
import { Hero } from '@/components/home/hero'
import { ChapterMark, DecodingScene, RangelScene, SternsonScene } from '@/components/home/research-scenes'
import { CareScene } from '@/components/home/care-scene'
import { ExploreScene } from '@/components/home/explore-scene'
import { ExperienceScene } from '@/components/home/experience-scene'
import { OutsideScene } from '@/components/home/outside-scene'

/**
 * One continuous signal, from first impression to contact.
 * Sections carry `data-scene`; MindStage reads them to drive the canvases.
 */
export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      <SiteHeader />
      <div className="mind">
        <main id="main">
          <MindStage />
          <ChapterRail />
          <Hero />
          <RangelScene />
          <SternsonScene />
          <div data-tone="dark" className="relative my-[22vh]">
            <div className="mind-depth" aria-hidden="true" />
            <DecodingScene />
          </div>
          <div id="building">
            <CareScene />
          </div>
          <div data-scene="demos">
            <LandingDemos />
          </div>
          <ExploreScene />
          <ExperienceScene />
          <OutsideScene />
          <section id="contact" data-scene="contact" data-tone="dark" className="relative">
            <div className="absolute inset-0 -z-[2] bg-background" aria-hidden="true" />
            <div className="wrap py-28 lg:py-40">
              <ChapterMark n="06">Contact</ChapterMark>
              <h2 className="t-hero mt-5">Let’s talk.</h2>
              <p className="t-lead mt-6 max-w-[38rem]">{CONTACT_COPY}</p>
              <p className="t-body mb-10 mt-4 text-[color:var(--signal-ink)]">Available for opportunities from June 2027</p>
              <ContactLines />
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </div>
  )
}
