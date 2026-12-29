import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageShell } from '@/components/page-shell'
import { AdwaveStudy } from '@/components/case/studies/adwave'
import { DecoderStudy } from '@/components/case/studies/decoder'
import { DteStudy } from '@/components/case/studies/dte'
import { HealthTextStudy } from '@/components/case/studies/health-text'
import { LuveoStudy } from '@/components/case/studies/luveo'
import { MomentumStudy } from '@/components/case/studies/momentum'
import { OwkinStudy } from '@/components/case/studies/owkin'
import { RangelStudy } from '@/components/case/studies/rangel'
import { SkillsoftStudy } from '@/components/case/studies/skillsoft'
import { SternsonStudy } from '@/components/case/studies/sternson'
import { StyleStudy } from '@/components/case/studies/style-adaptive'
import { workIndex } from '@/content/work-index'

const STUDIES: Record<string, React.ComponentType> = {
  'rangel-prosocial-aid': RangelStudy,
  'sternson-behavioral-ml': SternsonStudy,
  'neural-decoder-steinmetz': DecoderStudy,
  'luveo-compliance-copilot': LuveoStudy,
  'owkin-foundation-model-evaluation': OwkinStudy,
  'designed-to-expire': DteStudy,
  'health-text-robustness': HealthTextStudy,
  momentum: MomentumStudy,
  'style-adaptive-extraction': StyleStudy,
  'skillsoft-product-analytics': SkillsoftStudy,
  'adwave-aaf': AdwaveStudy,
}

export function generateStaticParams() {
  return workIndex.map((w) => ({ slug: w.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const e = workIndex.find((w) => w.slug === slug)
  if (!e) return { title: 'Case study not found' }
  const description = `${e.question} ${e.why}`
  const shareTitle = `${e.name} by Ishika Nahar`
  const image = { url: '/share.jpg', width: 1200, height: 630, alt: 'Ishika Nahar beside a 3D brain' }
  return {
    title: e.name,
    description,
    openGraph: { title: shareTitle, description, siteName: 'Ishika Nahar', type: 'article', url: `/work/${slug}/`, images: [image] },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images: [image] },
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const Study = STUDIES[slug]
  if (!Study) notFound()
  return (
    <PageShell>
      <Study />
    </PageShell>
  )
}
