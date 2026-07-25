"use client"

import { useEffect, useRef } from "react"

/**
 * Dynamic hero backdrop: a base blueprint grid, an always-on glow spotlight
 * that drifts across it, and a second spotlight of glowing grid lines that
 * follows the cursor. Cursor tracking is skipped on touch devices; the drift
 * animation honors prefers-reduced-motion via CSS.
 */
export function AnimatedGrid() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(pointer: coarse)").matches) return

    let raf = 0
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${x}px`)
        el.style.setProperty("--my", `${y}px`)
        el.style.setProperty("--active", "1")
      })
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Base grid */}
      <div className="bg-blueprint absolute inset-0 opacity-60" />
      {/* Ambient drifting glow of grid lines */}
      <div className="bg-blueprint-glow grid-ambient-mask absolute inset-0" />
      {/* Cursor-following glow of grid lines */}
      <div className="bg-blueprint-glow grid-cursor-mask absolute inset-0" />
    </div>
  )
}
