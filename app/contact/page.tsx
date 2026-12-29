import type { Metadata } from 'next'
import { PageShell } from '@/components/page-shell'
import { CONTACT_COPY, ContactLines } from '@/components/contact-lines'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Reach Ishika Nahar at ${site.email}. ${site.availability}.`,
}

export default function ContactPage() {
  return (
    <PageShell>
      <div className="wrap grid gap-x-10 gap-y-14 pb-24 pt-14 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:pb-32 lg:pt-24">
        <div className="lg:col-span-6">
          <h1 className="t-hero rise">Say hello.</h1>
          <p className="t-lead mt-8 max-w-[31rem]">{CONTACT_COPY}</p>
          <p className="t-body mt-5 max-w-[31rem] text-muted-foreground">
            Available for opportunities from June 2027. I’m in San Diego, and email is the best way to reach me.
          </p>
        </div>
        <div className="lg:col-span-6 lg:self-end">
          <ContactLines />
        </div>
      </div>
    </PageShell>
  )
}
