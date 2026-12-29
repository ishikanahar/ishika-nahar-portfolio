'use client'

import { useEffect, useRef } from 'react'
import { loadCortex, loadPathways } from '@/lib/mind/cortex'
import { mind, spin, stepSpin, useMind } from '@/lib/mind/store'
import { POSES, clamp01, mixPose, poseUnit, smooth, type SceneId } from '@/lib/mind/scenes'
import { SignalEngine, type Box } from '@/lib/mind/signal-engine'
import { BrainFallback } from './brain-fallback'

/**
 * Persistent background stage. Renders nothing the page depends on: all text,
 * links and photos are ordinary HTML in front of it.
 */
export function MindStage() {
  const glRef = useRef<HTMLCanvasElement>(null)
  const lineRef = useRef<HTMLCanvasElement>(null)
  const flatRef = useRef<HTMLDivElement>(null)
  const mode = useMind((s) => s.mode)

  useEffect(() => {
    const gl = glRef.current!
    const line = lineRef.current!
    const root = gl.closest<HTMLElement>('.mind')!
    const signal = new SignalEngine(line)
    const abort = new AbortController()
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let engine: import('@/lib/mind/brain-engine').BrainEngine | null = null
    let dead = false
    let raf = 0

    /* ---------------- layout ---------------- */
    let W = 1
    let H = 1
    let tops: { id: SceneId; top: number; height: number }[] = []
    const anchors = new Map<string, HTMLElement>()
    let homes: HTMLElement[] = []
    let dirty = true

    const small = () => W < 768
    // stacked layouts: the brain sits in its own space and scrolls with the page
    const stacked = () => W < 1024
    const lineDpr = () => Math.min(window.devicePixelRatio || 1, 2)
    let glDpr = Math.min(window.devicePixelRatio || 1, 2)

    const measure = () => {
      const y = window.scrollY
      tops = [...root.querySelectorAll<HTMLElement>('[data-scene]')].map((el) => {
        const r = el.getBoundingClientRect()
        return { id: el.dataset.scene as SceneId, top: r.top + y, height: r.height }
      })
      anchors.clear()
      root.querySelectorAll<HTMLElement>('[data-anchor]').forEach((el) => anchors.set(el.dataset.anchor!, el))
      homes = [...root.querySelectorAll<HTMLElement>('[data-brain]')]
      dirty = true
    }
    const resize = () => {
      const nw = document.documentElement.clientWidth
      // canvases use the large viewport, so mobile toolbars do not resize them
      const nh = line.clientHeight || window.innerHeight
      if (nw !== W || nh !== H) {
        W = nw
        H = nh
        if (small()) glDpr = Math.min(glDpr, 1.75)
        engine?.resize(W, H, glDpr)
        signal.resize(W, H, lineDpr())
      }
      measure()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(root)
    window.addEventListener('resize', resize)

    /* ---------------- loading ---------------- */
    const fail = (why: unknown) => {
      if (dead) return
      console.info('[mind] using the drawn brain:', why)
      engine?.dispose()
      engine = null
      mind.set({ mode: 'fallback' })
      dirty = true
    }
    const boot = async () => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2')
        if (!probe) throw new Error('WebGL2 unavailable')
        probe.getExtension('WEBGL_lose_context')?.loseContext()
        const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
        const light =
          small() || (nav.deviceMemory ?? 8) < 4 || (nav.hardwareConcurrency ?? 8) < 4 || !!nav.connection?.saveData
        const [{ BrainEngine }, mesh] = await Promise.all([
          import('@/lib/mind/brain-engine'),
          loadCortex(light ? 'low' : 'high', abort.signal),
        ])
        if (dead) return
        engine = new BrainEngine(gl)
        engine.setMesh(mesh)
        engine.resize(W, H, glDpr)
        mind.set({ mode: 'webgl' })
        fade = 0
        dirty = true
      } catch (e) {
        if (!abort.signal.aborted) fail(e)
      }
    }
    const lost = (e: Event) => {
      e.preventDefault()
      fail('context lost')
    }
    gl.addEventListener('webglcontextlost', lost)

    /* ---------------- frame ---------------- */
    let sEase = -1
    let clock = 0
    let last = performance.now()
    let fade = 0
    let fYaw = 0
    let fPitch = 0
    let slow = 0
    let px = 0
    let py = 0
    let mx = 0
    let my = 0
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      mx = e.clientX / W - 0.5
      my = e.clientY / H - 0.5
      dirty = true
    }
    const onScroll = () => {
      dirty = true
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    const unsub = mind.subscribe(() => {
      dirty = true
    })

    const prog = (id: SceneId) => {
      const s = tops.find((t) => t.id === id)
      if (!s) return 0
      return clamp01((window.scrollY - s.top) / Math.max(1, s.height - H))
    }
    const box = (name: string): Box | null => {
      const el = anchors.get(name)
      if (!el) return null
      const r = el.getBoundingClientRect()
      return r.width ? r : null
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const raw = (now - last) / 1000
      last = now
      const dt = Math.min(raw, 0.05)
      const st = mind.get()
      const moving = !still.matches && !st.paused
      if (moving) clock += dt

      // where are we between sections?
      const vc = window.scrollY + H / 2
      const band = H * 0.34
      let s = 0
      for (let i = 1; i < tops.length; i++) s += smooth(tops[i].top - band, tops[i].top + band, vc)
      if (sEase < 0 || still.matches) sEase = s
      else sEase += (s - sEase) * (1 - Math.exp(-9 * dt))
      if (Math.abs(s - sEase) < 0.0005) sEase = s
      const settling = sEase !== s

      const i0 = Math.min(tops.length - 1, Math.floor(sEase))
      const i1 = Math.min(tops.length - 1, i0 + 1)
      if (i0 < 0) return
      const mix = sEase - i0
      const from = tops[i0].id
      const to = tops[i1].id
      const here = mix > 0.5 ? to : from
      if (here !== st.chapter) mind.set({ chapter: here })

      stepSpin(dt)
      const ez = 1 - Math.exp(-3.2 * dt)
      const inExplore = here === 'explore'
      fYaw += ((inExplore ? st.focusYaw : 0) - fYaw) * ez
      fPitch += ((inExplore ? st.focusPitch : 0) - fPitch) * ez
      px += (mx - px) * (1 - Math.exp(-3 * dt))
      py += (my - py) * (1 - Math.exp(-3 * dt))
      if (engine && fade < 1) fade = still.matches ? 1 : Math.min(1, fade + dt / 1.1)

      const busy =
        moving || settling || fade < 1 || spin.held || Math.abs(spin.vy) > 0.01 || Math.abs(spin.yaw) > 0.002
      if (!busy && !dirty) return
      dirty = false

      const side = stacked() ? 'mob' : 'desk'
      const base = mixPose(POSES[from][side], POSES[to][side], mix)
      const sway = still.matches ? 0 : 1
      base.yaw += spin.yaw + fYaw + (Math.sin(clock * 0.16) * 0.13 + px * 0.24) * sway
      base.pitch += spin.pitch + fPitch + (Math.sin(clock * 0.11 + 1) * 0.035 + py * 0.12) * sway
      let size = base.s * poseUnit(W, H)
      if (stacked()) {
        base.a = 0
        let best = 0
        for (const el of homes) {
          const r = el.getBoundingClientRect()
          const seen = (Math.min(H, r.bottom) - Math.max(0, r.top)) / Math.max(1, r.height)
          if (seen <= best) continue
          best = seen
          base.x = (r.left + r.width / 2) / W
          base.y = (r.top + r.height / 2) / H
          size = Math.min(r.width * 1.04, r.height * 1.28)
          base.a = smooth(0.08, 0.45, seen)
          base.glass = Math.min(base.glass, 0.35)
        }
      }
      const shown = base.a
      base.a *= fade * fade * (3 - 2 * fade)

      const focus = inExplore ? st.focus : null
      if (moving) signal.stepImpulses(clock, dt, focus)
      const outside = from === 'outside' || to === 'outside'
      line.style.zIndex = outside && tops.some((t) => t.id === 'outside') && here === 'outside' ? '3' : '-1'

      engine?.render(base, size, signal.slots)
      signal.render({
        time: clock + 4,
        dt,
        from,
        to,
        mix,
        pose: base,
        px: size,
        dark: base.dark,
        progress: prog,
        box,
        focus,
        moving,
        showCortex: !!engine,
      })

      if (!engine && flatRef.current) {
        const el = flatRef.current
        el.style.transform = `translate(${base.x * W}px, ${base.y * H}px) translate(-50%,-50%) scale(${size / 1000})`
        el.style.opacity = String(st.mode === 'fallback' ? shown : 0)
      }

      // drop resolution before dropping frames
      if (engine && base.a > 0.2 && raw < 0.2) {
        slow = slow * 0.96 + raw * 0.04
        if (slow > 0.026 && engine.dpr > 1) {
          glDpr = Math.max(1, engine.dpr * 0.75)
          engine.resize(W, H, glDpr)
          slow = 0.016
        }
      }
    }

    const vis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }
    document.addEventListener('visibilitychange', vis)

    resize()
    loadPathways(abort.signal)
      .then((p) => {
        if (dead) return
        signal.setPaths(p)
        if (still.matches) signal.posedImpulses()
        dirty = true
      })
      .catch(() => {})
    // let text and portrait paint first
    const start = window.setTimeout(boot, 60)
    raf = requestAnimationFrame(frame)

    return () => {
      dead = true
      abort.abort()
      window.clearTimeout(start)
      cancelAnimationFrame(raf)
      ro.disconnect()
      unsub()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', vis)
      gl.removeEventListener('webglcontextlost', lost)
      engine?.dispose()
      mind.set({ mode: 'loading', focus: null, focusYaw: 0, focusPitch: 0 })
    }
  }, [])

  return (
    <div aria-hidden="true">
      <canvas ref={glRef} className="mind-canvas" />
      <canvas ref={lineRef} className="mind-canvas" />
      {mode === 'fallback' && (
        <div className="mind-canvas overflow-hidden">
          <div ref={flatRef} className="absolute left-0 top-0 w-[1000px] origin-center">
            <BrainFallback />
          </div>
        </div>
      )}
    </div>
  )
}
