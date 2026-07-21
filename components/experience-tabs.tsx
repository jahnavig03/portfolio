"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { MapPinIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface Job {
  title: string
  company: string
  period: string
  location: string
  summary: string
  highlights: string[]
  skills: string[]
}

export function ExperienceTabs({ jobs }: { jobs: Job[] }) {
  const [active, setActive] = useState(0)
  const panelRef = useRef<HTMLDivElement>(null)
  const job = jobs[active]

  useEffect(() => {
    if (!panelRef.current) return
    gsap.fromTo(
      panelRef.current.children,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.35, stagger: 0.06, ease: "power2.out", overwrite: "auto" },
    )
  }, [active])

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr] lg:gap-10">
      {/* Company rail — vertical on desktop, horizontal scroll on mobile */}
      <div
        role="tablist"
        aria-label="Employers"
        className="flex gap-1 overflow-x-auto border-b border-border pb-2 lg:flex-col lg:border-b-0 lg:border-l lg:pb-0"
      >
        {jobs.map((item, index) => {
          const isActive = index === active
          return (
            <button
              key={item.company + item.title}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(index)}
              className={cn(
                "relative shrink-0 px-4 py-3 text-left font-mono text-sm transition-colors lg:w-full",
                isActive
                  ? "bg-secondary text-primary"
                  : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
              )}
            >
              <span
                className={cn(
                  "absolute bottom-0 left-0 right-0 h-0.5 bg-primary transition-opacity lg:bottom-auto lg:left-[-1px] lg:right-auto lg:top-0 lg:h-full lg:w-0.5",
                  isActive ? "opacity-100" : "opacity-0",
                )}
              />
              <span className="block truncate">
                <span className="text-accent">{String(jobs.length - index).padStart(2, "0")}</span>{" "}
                {item.company}
              </span>
              <span className="mt-0.5 block text-[11px] text-muted-foreground">{item.period}</span>
            </button>
          )
        })}
      </div>

      {/* Detail panel */}
      <div
        ref={panelRef}
        role="tabpanel"
        className="min-h-[360px] rounded border border-border bg-card p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold">
              {job.title} <span className="font-mono text-base text-primary">@ {job.company}</span>
            </h3>
            <p className="mt-1 flex items-center gap-3 font-mono text-xs text-muted-foreground">
              <span>{job.period}</span>
              {job.location && (
                <span className="flex items-center gap-1">
                  <MapPinIcon className="h-3 w-3" /> {job.location}
                </span>
              )}
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{job.summary}</p>

        <ul className="mt-4 space-y-2.5">
          {job.highlights.map((point) => (
            <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
              <span className="font-mono text-accent">▹</span>
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
          {job.skills.map((skill) => (
            <span
              key={skill}
              className="rounded border border-border bg-secondary px-2.5 py-1 font-mono text-[11px] text-secondary-foreground"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
