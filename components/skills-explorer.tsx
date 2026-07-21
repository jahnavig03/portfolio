"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import gsap from "gsap"
import { ChevronDownIcon, FileCodeIcon, FolderOpenIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { SkillIcon } from "@/components/skill-icon"

interface SkillFile {
  name: string
  label: string
  comment: string
  skills: string[]
}

interface SkillGroup {
  dir: string | null
  accent: string
  files: SkillFile[]
}

export function SkillsExplorer({ groups }: { groups: SkillGroup[] }) {
  const flat = useMemo(
    () =>
      groups.flatMap((group) =>
        group.files.map((file) => ({ ...file, dir: group.dir, accent: group.accent })),
      ),
    [groups],
  )
  const [activeName, setActiveName] = useState(flat[0]?.name)
  const active = flat.find((file) => file.name === activeName) ?? flat[0]
  const chipsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!chipsRef.current) return
    gsap.fromTo(
      chipsRef.current.children,
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, stagger: 0.04, ease: "power2.out", overwrite: "auto" },
    )
  }, [activeName])

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-[hsl(var(--terminal))]">
      {/* Window title bar */}
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          <span className="h-3 w-3 rounded-full bg-yellow-500" />
          <span className="h-3 w-3 rounded-full bg-green-500" />
        </div>
        <span className="font-mono text-xs text-muted-foreground">skills — editor</span>
        <span className="w-12" />
      </div>

      {/* Mobile file pills */}
      <div className="flex gap-1 overflow-x-auto border-b border-border p-2 md:hidden">
        {flat.map((file) => (
          <button
            key={file.name}
            onClick={() => setActiveName(file.name)}
            className={cn(
              "shrink-0 rounded px-3 py-1.5 font-mono text-xs transition-colors",
              file.name === active.name
                ? "bg-secondary text-primary"
                : "text-muted-foreground hover:bg-secondary/60",
            )}
          >
            {file.dir ? `${file.dir}/` : ""}
            {file.name}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-[230px_1fr]">
        {/* File tree */}
        <div className="hidden border-r border-border py-3 font-mono text-[13px] md:block">
          <p className="flex items-center gap-1.5 px-4 pb-2 text-[11px] uppercase tracking-widest text-muted-foreground">
            <ChevronDownIcon className="h-3 w-3" /> skills
          </p>
          {groups.map((group) => (
            <div key={group.dir ?? "root"}>
              {group.dir && (
                <p className="flex items-center gap-2 px-4 py-1 text-muted-foreground">
                  <FolderOpenIcon className="h-3.5 w-3.5 shrink-0" /> {group.dir}/
                </p>
              )}
              {group.files.map((file) => {
                const isActive = file.name === active.name
                return (
                  <button
                    key={file.name}
                    onClick={() => setActiveName(file.name)}
                    className={cn(
                      "relative flex w-full items-center gap-2 py-1.5 pr-3 text-left transition-colors",
                      group.dir ? "pl-10" : "pl-4",
                      isActive
                        ? "bg-secondary text-primary"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "absolute left-0 top-0 h-full w-0.5 bg-primary transition-opacity",
                        isActive ? "opacity-100" : "opacity-0",
                      )}
                    />
                    <FileCodeIcon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{file.name}</span>
                  </button>
                )
              })}
            </div>
          ))}
        </div>

        {/* Editor pane */}
        <div className="flex min-h-[320px] flex-col">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 border-b border-border px-5 py-2 font-mono text-xs text-muted-foreground">
            skills
            {active.dir && (
              <>
                <span className="text-border">›</span> {active.dir}
              </>
            )}
            <span className="text-border">›</span>
            <span className="text-foreground">{active.name}</span>
          </div>

          <div className="flex-1 p-5 sm:p-6">
            <p className="font-mono text-xs text-accent">{active.comment}</p>
            <h3 className="mt-1 text-lg font-semibold">{active.label}</h3>
            <div ref={chipsRef} className="mt-5 flex flex-wrap gap-2.5">
              {active.skills.map((skill) => (
                <span
                  key={skill}
                  className="group/skill inline-flex items-center gap-2 rounded border border-border bg-card px-3 py-1.5 font-mono text-xs transition-all hover:-translate-y-0.5 hover:border-primary"
                >
                  <SkillIcon
                    name={skill}
                    className="h-4 w-4 text-muted-foreground transition-colors group-hover/skill:text-primary"
                  />
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Status bar */}
          <div className="flex items-center justify-between border-t border-border px-5 py-1.5 font-mono text-[11px] text-muted-foreground">
            <span>
              {active.dir ? `${active.dir}/` : ""}
              {active.name}
            </span>
            <span>
              {active.skills.length} skills · UTF-8 · LF
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
