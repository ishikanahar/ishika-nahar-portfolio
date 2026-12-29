'use client'

import { openHomeDemo, type HomeDemoId } from '@/lib/open-home-demo'

export function DemoLink({ demo, children, className }: { demo: HomeDemoId; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={`/#demos-${demo}`}
      className={className ?? 'link'}
      onClick={(e) => {
        e.preventDefault()
        openHomeDemo(demo)
      }}
    >
      {children}
    </a>
  )
}
