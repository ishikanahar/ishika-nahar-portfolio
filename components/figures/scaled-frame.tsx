'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/** Renders a live site at a fixed desktop width and scales it down to fit its column. */
export function ScaledFrame({
  src,
  title,
  width = 1280,
  className,
  frameClass,
}: {
  src: string
  title: string
  width?: number
  className?: string
  frameClass?: string
}) {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // On narrow screens the embedded site uses its own mobile layout.
  const scale = size && size.w >= 640 && size.w < width ? size.w / width : 1
  return (
    <div ref={box} className={cn('relative overflow-hidden', className)}>
      {size && (
        <iframe
          title={title}
          src={src}
          loading="lazy"
          className={cn('absolute left-0 top-0 origin-top-left border-0', frameClass)}
          style={{ width: size.w / scale, height: size.h / scale, transform: scale < 1 ? `scale(${scale})` : undefined }}
        />
      )}
    </div>
  )
}
