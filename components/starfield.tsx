"use client"

import { useEffect, useRef } from "react"

const STAR_COLORS = ["#60a5fa", "#34d399", "#94a3b8", "#cbd5e1"]

interface Star {
  x: number
  y: number
  r: number
  color: string
  alpha: number
  twinkleSpeed: number
  phase: number
  driftY: number
}

/**
 * Fixed full-viewport canvas starfield rendered behind the page content.
 * Stars twinkle and drift slowly upward; honors prefers-reduced-motion
 * (renders a static field) and pauses when the tab is hidden.
 */
export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let stars: Star[] = []
    let raf = 0

    const init = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(160, Math.floor((w * h) / 9000))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.4,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        alpha: Math.random() * 0.5 + 0.25,
        twinkleSpeed: Math.random() * 1.5 + 0.4,
        phase: Math.random() * Math.PI * 2,
        driftY: Math.random() * 0.06 + 0.015,
      }))
    }

    const draw = (time: number) => {
      const w = canvas.width / dpr
      const h = canvas.height / dpr
      ctx.clearRect(0, 0, w, h)
      for (const star of stars) {
        const twinkle = reduced
          ? 1
          : 0.55 + 0.45 * Math.sin((time / 1000) * star.twinkleSpeed + star.phase)
        ctx.globalAlpha = star.alpha * twinkle
        ctx.fillStyle = star.color
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2)
        ctx.fill()
        if (!reduced) {
          star.y -= star.driftY
          if (star.y < -2) {
            star.y = h + 2
            star.x = Math.random() * w
          }
        }
      }
      ctx.globalAlpha = 1
      if (!reduced) raf = requestAnimationFrame(draw)
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduced) raf = requestAnimationFrame(draw)
    }

    init()
    if (reduced) {
      draw(0)
    } else {
      raf = requestAnimationFrame(draw)
    }
    window.addEventListener("resize", init)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", init)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      {/* Subtle nebula wash for depth */}
      <div className="absolute inset-0 opacity-60 dark:opacity-100 [background:radial-gradient(60rem_40rem_at_80%_10%,hsl(var(--primary)/0.06),transparent_60%),radial-gradient(50rem_40rem_at_10%_90%,hsl(var(--accent)/0.06),transparent_60%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 opacity-50 dark:opacity-90" />
    </div>
  )
}
