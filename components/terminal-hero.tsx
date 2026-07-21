"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { TextPlugin } from "gsap/TextPlugin"

type Line =
  | { kind: "cmd"; text: string }
  | { kind: "out"; text: string; className?: string }

const lines: Line[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "jahnavi_gundakaram · AI Engineer & Researcher" },
  { kind: "cmd", text: "cat ./current_role.txt" },
  { kind: "out", text: "AI Engineer @ Yellow.ai — enterprise conversational AI" },
  { kind: "cmd", text: "python -m interests" },
  {
    kind: "out",
    text: "['GenAI', 'Machine Learning', 'NLP', 'Data Engineering']",
    className: "text-primary",
  },
  { kind: "cmd", text: "grep -c '@article' research.bib" },
  { kind: "out", text: "4 publications" },
  { kind: "cmd", text: "./status --availability" },
  { kind: "out", text: "[ok] open to opportunities & collaborations", className: "text-accent" },
]

export function TerminalHero() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(TextPlugin)

    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>("[data-term-line]")
      const prompt = rootRef.current?.querySelector("[data-term-prompt]")
      const tl = gsap.timeline({ delay: 0.6 })

      rows.forEach((row) => {
        const target = row.querySelector<HTMLElement>("[data-term-text]")
        if (!target) return
        const fullText = target.dataset.termText || ""

        tl.set(row, { display: "flex" })
        if (row.dataset.termLine === "cmd") {
          tl.set(target, { className: "typing" })
          tl.to(target, {
            text: fullText,
            duration: Math.max(0.35, fullText.length * 0.035),
            ease: "none",
          })
          tl.set(target, { className: "" })
          tl.to({}, { duration: 0.15 })
        } else {
          tl.set(target, { text: fullText })
          tl.from(row, { opacity: 0, duration: 0.25 })
          tl.to({}, { duration: 0.3 })
        }
      })

      if (prompt) {
        tl.set(prompt, { display: "flex" })
      }
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={rootRef}
      className="w-full overflow-hidden rounded-lg border border-border bg-[hsl(var(--terminal))] font-mono text-[13px] leading-relaxed sm:text-sm"
    >
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          <span className="h-3 w-3 rounded-full bg-yellow-500" />
          <span className="h-3 w-3 rounded-full bg-green-500" />
        </div>
        <span className="text-xs text-muted-foreground">jahnavi@portfolio: ~/intro</span>
        <span className="w-12" />
      </div>

      {/* Body */}
      <div className="min-h-[320px] space-y-1.5 p-4 sm:p-5">
        {lines.map((line, index) => (
          <div
            key={index}
            data-term-line={line.kind}
            className="hidden items-start gap-2"
          >
            {line.kind === "cmd" ? (
              <span className="shrink-0 text-accent">❯</span>
            ) : (
              <span className="w-3 shrink-0" />
            )}
            <span
              data-term-text={line.text}
              className={line.kind === "out" ? (line.className ?? "text-muted-foreground") : ""}
            />
          </div>
        ))}
        <div data-term-prompt className="hidden items-center gap-2">
          <span className="text-accent">❯</span>
          <span className="terminal-cursor" />
        </div>
      </div>
    </div>
  )
}
