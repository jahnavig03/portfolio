"use client"

import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

/**
 * Global GSAP scroll animations driven by data attributes:
 *   data-animate="fade-up" | "fade-left" | "fade-right" | "fade"  — single element reveal
 *   data-stagger — children of this element reveal with a stagger
 *   data-counter="42" — number counts up from 0 when scrolled into view
 *
 * Uses set() + to() with explicit end values (rather than from()) so the
 * resolved end state is always visible — safe under React strict-mode
 * double-mounting and hot reloads.
 */
export function GsapAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const mm = gsap.matchMedia()

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const hiddenStates: Record<string, gsap.TweenVars> = {
        "fade-up": { y: 40, opacity: 0 },
        "fade-left": { x: -40, opacity: 0 },
        "fade-right": { x: 40, opacity: 0 },
        fade: { opacity: 0 },
      }

      gsap.utils.toArray<HTMLElement>("[data-animate]").forEach((el) => {
        const type = el.dataset.animate || "fade-up"
        gsap.set(el, hiddenStates[type])
        gsap.to(el, {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        })
      })

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.set(group.children, { y: 32, opacity: 0 })
        gsap.to(group.children, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: group,
            start: "top 85%",
            once: true,
          },
        })
      })

      gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((el) => {
        const target = Number(el.dataset.counter || "0")
        const counter = { value: 0 }
        gsap.to(counter, {
          value: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(counter.value))
          },
        })
      })
    })

    return () => mm.revert()
  }, [])

  return null
}
