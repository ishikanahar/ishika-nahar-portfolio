import Link from 'next/link'
import { site } from '@/content/site'
import { photos } from '@/content/photos'
import { BrainGrab, PauseButton } from '@/components/mind/brain-controls'
import { HeroPortrait } from './hero-portrait'

export function Hero() {
  return (
    <section
      data-scene="hero"
      className="relative -mt-16 min-h-[100svh] pt-16 lg:-mt-[4.5rem] lg:h-[100svh] lg:max-h-[1080px] lg:min-h-[700px] lg:pt-[4.5rem]"
    >
      <BrainGrab
        label="Three-dimensional human brain. Drag or use the arrow keys to rotate it."
        className="absolute left-0 top-16 h-[42svh] w-full lg:left-[42%] lg:top-[8%] lg:h-[62%] lg:w-[46%]"
      />

      <div data-brain className="absolute left-[-6%] top-16 h-[37svh] w-[96%] lg:hidden" aria-hidden="true" />

      <a
        href="#explore"
        className="absolute left-[4%] top-[28svh] z-20 inline-flex min-h-10 items-center gap-2 rounded-full border border-foreground/15 bg-background/90 px-3.5 text-[0.92rem] font-medium shadow-[0_10px_28px_rgba(16,40,35,0.1)] backdrop-blur-sm transition-transform hover:-translate-y-0.5 lg:left-[44%] lg:top-[28%]"
      >
        <span className="rec-dot" aria-hidden="true" />
        Explore my brain
      </a>

      {/* portrait: first on phones, beside the text on desktop */}
      <HeroPortrait src={photos.portrait.cutout} alt={photos.portrait.alt} />

      <div className="wrap pointer-events-none relative flex h-full flex-col justify-end pb-10 pt-[46svh] lg:justify-center lg:pb-16 lg:pt-0">
        <div className="pointer-events-auto lg:w-[41%] lg:max-w-[37rem]">
          <p className="rise flex items-center gap-2.5 text-[0.95rem]" style={{ '--d': '60ms' } as React.CSSProperties}>
            <span className="rec-dot" aria-hidden="true" />
            {site.availability}
          </p>
          <h1 className="t-hero mt-4 lg:mt-5">Hi, I’m Ishika.</h1>
          <p className="t-3 mt-4 text-primary lg:mt-5">
            Computational Neuroscience /<br />
            Machine Learning &amp; Healthcare AI
          </p>
          <p className="t-lead mt-4 max-w-[34rem] lg:mt-5">{site.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-7">
            <Link href="/work" className="btn btn-solid">
              Explore my work
            </Link>
            <a href={site.links.resume} download className="link">
              Download resume
            </a>
            <a href="#contact" className="link">
              Contact me
            </a>
          </div>
          <dl className="mt-8 max-w-[35rem] border-t border-foreground/50 pt-4 leading-snug">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <dt className="t-mono text-[color:var(--signal-ink)]">Double major</dt>
              <dd className="t-mono text-muted-foreground">UC San Diego · Class of 2027</dd>
            </div>
            <div className="mt-2.5 grid gap-x-6 gap-y-2 text-[0.95rem] sm:grid-cols-2">
              <dt className="sr-only">Degrees</dt>
              <dd>
                <strong className="font-semibold">B.S. Cognitive Science</strong>
                <span className="block text-[0.85rem] text-muted-foreground">Machine Learning &amp; Neural Computation</span>
              </dd>
              <dd>
                <strong className="font-semibold">B.S. Neurobiology</strong>
              </dd>
            </div>
            <div className="mt-4 flex items-baseline gap-3 text-[0.95rem]">
              <dt className="sr-only">Standing</dt>
              <dd className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <span className="flex items-center gap-2.5">
                  <span className="font-display text-[2.1rem] font-light leading-none tracking-[-0.03em]">3.8</span>
                  <span className="w-[9.5rem] text-[0.82rem] text-muted-foreground">Cognitive Science major GPA</span>
                </span>
                <span className="flex items-center gap-2.5">
                  <span className="font-display text-[2.1rem] font-light leading-none tracking-[-0.03em]">Honors</span>
                  <span className="w-[7rem] text-[0.82rem] text-muted-foreground">Undergraduate student</span>
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="absolute bottom-[9%] left-[calc(50%+1.5vw)] z-10 hidden flex-col items-start lg:flex">
        <a href="#research" className="t-mono py-2 hover:text-primary">
          Follow the signal ↓
        </a>
        <PauseButton />
      </div>
    </section>
  )
}
