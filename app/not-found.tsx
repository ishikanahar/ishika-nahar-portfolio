import Link from 'next/link'
import { PageShell } from '@/components/page-shell'

export const metadata = { title: 'No response' }

/** A stimulus, and the response that never came. */
export default function NotFound() {
  const flat = Array.from({ length: 160 }, (_, i) => `${i === 0 ? 'M' : 'L'}${200 + i * 5} ${(200 + Math.sin(i * 1.7) * 2.4 + Math.sin(i * 0.6) * 1.8).toFixed(1)}`).join('')
  return (
    <PageShell>
      <div className="wrap pb-24 pt-14 lg:pt-20">
        <h1 className="t-hero">No response at 404 ms.</h1>
        <figure className="mt-10">
          <svg viewBox="0 0 1000 290" className="w-full" role="img" aria-label="A flat recording where an evoked response was expected">
            <line x1="200" x2="200" y1="20" y2="250" stroke="var(--signal)" strokeWidth="1.5" />
            <text x="190" y="34" textAnchor="end" className="fill-[color:var(--signal)] font-mono text-[14px]">you clicked</text>
            <path d="M0 200 L200 200" stroke="currentColor" strokeWidth="1.6" />
            <path d={flat} fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M330 200C370 200 385 236 415 226S470 60 520 60 590 196 660 200" fill="none" stroke="var(--primary)" strokeDasharray="4 6" strokeWidth="1.5" />
            <text x="565" y="78" className="fill-[color:var(--primary)] font-mono text-[14px]">what we hoped for</text>
            <text x="604" y="236" textAnchor="middle" className="fill-current font-mono text-[14px]">404 ms</text>
          </svg>
        </figure>
        <p className="t-lead mt-4 max-w-[34rem]">
          The stimulus was delivered, but this page doesn’t exist. Probably a dropped synapse in the link.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/" className="btn btn-solid">Back to the start</Link>
          <Link href="/work" className="btn btn-line">See the work</Link>
        </div>
      </div>
    </PageShell>
  )
}
