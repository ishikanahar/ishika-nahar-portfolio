'use client'

import { useEffect, useState } from 'react'
import { useMind } from '@/lib/mind/store'

/** Steps through 0..n-1 unless motion is paused or reduced. */
export function useCycle(n: number, ms = 2400, start = 0, held = false) {
  const [i, setI] = useState(start)
  const paused = useMind((s) => s.paused)
  useEffect(() => {
    if (held || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setI((v) => (v + 1) % n), ms)
    return () => window.clearInterval(id)
  }, [n, ms, held, paused])
  return [i, setI] as const
}
