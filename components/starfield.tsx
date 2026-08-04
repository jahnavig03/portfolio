"use client"

import { useEffect, useRef } from "react"

// Star palettes per theme — light stars on dark space, deep ink tones on light
const DARK_STARS = ["#ffffff", "#bfdbfe", "#60a5fa", "#a5f3fc", "#c4b5fd", "#cbd5e1"]
const LIGHT_STARS = ["#475569", "#4f46e5", "#7c3aed", "#0f766e", "#1e3a8a", "#64748b"]

// Nebula cloud hues (rgb triplets) shared across themes; alpha differs per theme
const NEBULA_HUES = ["99, 102, 241", "16, 185, 129", "168, 85, 247"]

// Depth layers — far stars are small, dim, and scroll slowest (parallax)
const LAYERS = [
  { density: 16000, rMin: 0.3, rMax: 0.8, alpha: 0.45, parallax: 0.04, drift: 0.008 },
  { density: 22000, rMin: 0.6, rMax: 1.3, alpha: 0.65, parallax: 0.1, drift: 0.018 },
  { density: 42000, rMin: 1.0, rMax: 1.9, alpha: 0.9, parallax: 0.2, drift: 0.03 },
]

interface Star {
  x: number
  y: number
  r: number
  colorIndex: number
  alpha: number
  twinkleSpeed: number
  phase: number
  drift: number
  parallax: number
  glow: boolean
}

interface Meteor {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
}

/**
 * Fixed full-viewport galaxy background rendered behind the page content:
 * three parallax star layers, drifting nebula clouds, glowing bright stars,
 * and occasional shooting stars. Theme-aware (repaints on light/dark switch),
 * honors prefers-reduced-motion (static field, no meteors), and pauses when
 * the tab is hidden.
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
    let isDark = document.documentElement.classList.contains("dark")
    let stars: Star[] = []
    let meteors: Meteor[] = []
    let nextMeteorAt = 0
    let raf = 0
    let w = 0
    let h = 0

    const init = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      stars = LAYERS.flatMap((layer) => {
        const count = Math.min(220, Math.floor((w * h) / layer.density))
        return Array.from({ length: count }, (): Star => {
          const r = layer.rMin + Math.random() * (layer.rMax - layer.rMin)
          return {
            x: Math.random() * w,
            y: Math.random() * h,
            r,
            colorIndex: Math.floor(Math.random() * DARK_STARS.length),
            alpha: layer.alpha * (0.6 + Math.random() * 0.4),
            twinkleSpeed: Math.random() * 1.5 + 0.4,
            phase: Math.random() * Math.PI * 2,
            drift: layer.drift * (0.7 + Math.random() * 0.6),
            parallax: layer.parallax,
            glow: r > 1.5 && Math.random() < 0.5,
          }
        })
      })
    }

    const drawNebulae = (time: number) => {
      const t = reduced ? 0 : time / 1000
      const peak = isDark ? 0.08 : 0.05
      // Slowly orbiting soft color clouds for galactic depth
      const clouds = [
        { x: w * (0.78 + 0.06 * Math.sin(t * 0.05)), y: h * (0.18 + 0.05 * Math.cos(t * 0.04)), r: Math.max(w, h) * 0.55, color: NEBULA_HUES[0] },
        { x: w * (0.15 + 0.05 * Math.cos(t * 0.045)), y: h * (0.82 + 0.05 * Math.sin(t * 0.06)), r: Math.max(w, h) * 0.5, color: NEBULA_HUES[1] },
        { x: w * (0.45 + 0.07 * Math.sin(t * 0.035)), y: h * (0.5 + 0.06 * Math.cos(t * 0.05)), r: Math.max(w, h) * 0.6, color: NEBULA_HUES[2] },
      ]
      for (const cloud of clouds) {
        const grad = ctx.createRadialGradient(cloud.x, cloud.y, 0, cloud.x, cloud.y, cloud.r)
        grad.addColorStop(0, `rgba(${cloud.color}, ${peak})`)
        grad.addColorStop(0.5, `rgba(${cloud.color}, ${peak * 0.4})`)
        grad.addColorStop(1, "rgba(0, 0, 0, 0)")
        ctx.fillStyle = grad
        ctx.fillRect(0, 0, w, h)
      }
    }

    const drawMeteors = (time: number) => {
      if (time > nextMeteorAt && meteors.length < 2) {
        meteors.push({
          x: Math.random() * w * 0.8,
          y: Math.random() * h * 0.35,
          vx: 4 + Math.random() * 3,
          vy: 2 + Math.random() * 1.5,
          life: 0,
          maxLife: 60 + Math.random() * 30,
        })
        nextMeteorAt = time + 5000 + Math.random() * 7000
      }
      const streak = isDark ? "255, 255, 255" : "71, 85, 105"
      meteors = meteors.filter((m) => m.life < m.maxLife)
      for (const m of meteors) {
        const fade = 1 - m.life / m.maxLife
        const tailX = m.x - m.vx * 14
        const tailY = m.y - m.vy * 14
        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY)
        grad.addColorStop(0, `rgba(${streak}, ${0.8 * fade})`)
        grad.addColorStop(1, `rgba(${streak}, 0)`)
        ctx.strokeStyle = grad
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.moveTo(m.x, m.y)
        ctx.lineTo(tailX, tailY)
        ctx.stroke()
        m.x += m.vx
        m.y += m.vy
        m.life++
      }
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h)
      drawNebulae(time)

      const palette = isDark ? DARK_STARS : LIGHT_STARS
      const scroll = window.scrollY
      for (const star of stars) {
        const twinkle = reduced
          ? 1
          : 0.55 + 0.45 * Math.sin((time / 1000) * star.twinkleSpeed + star.phase)
        // Parallax: deeper layers trail the scroll less
        const y = (((star.y - scroll * star.parallax) % h) + h) % h
        const color = palette[star.colorIndex]
        ctx.globalAlpha = star.alpha * twinkle
        ctx.fillStyle = color
        if (star.glow) {
          ctx.shadowBlur = 8
          ctx.shadowColor = color
        }
        ctx.beginPath()
        ctx.arc(star.x, y, star.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
        if (!reduced) {
          star.y -= star.drift
          if (star.y < -2) {
            star.y = h + 2
            star.x = Math.random() * w
          }
        }
      }
      ctx.globalAlpha = 1
      if (!reduced) {
        drawMeteors(time)
        raf = requestAnimationFrame(draw)
      }
    }

    const restart = () => {
      cancelAnimationFrame(raf)
      // Paint one frame immediately so theme/size changes never show a stale field
      draw(performance.now())
    }

    // Repaint with the matching palette when next-themes flips the class
    const themeObserver = new MutationObserver(() => {
      const dark = document.documentElement.classList.contains("dark")
      if (dark !== isDark) {
        isDark = dark
        restart()
      }
    })

    const onResize = () => {
      init()
      restart()
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduced) raf = requestAnimationFrame(draw)
    }

    init()
    restart()
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    window.addEventListener("resize", onResize)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      themeObserver.disconnect()
      window.removeEventListener("resize", onResize)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      {/* Deep-space wash for depth behind the canvas */}
      <div className="absolute inset-0 opacity-60 dark:opacity-100 [background:radial-gradient(60rem_40rem_at_80%_10%,hsl(var(--primary)/0.07),transparent_60%),radial-gradient(50rem_40rem_at_10%_90%,hsl(var(--accent)/0.07),transparent_60%),radial-gradient(70rem_50rem_at_50%_50%,hsl(270_60%_50%/0.05),transparent_65%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 opacity-70 dark:opacity-100" />
    </div>
  )
}
