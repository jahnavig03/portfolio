"use client"

import { useEffect, useState } from "react"
import {
  AwardIcon,
  BookOpenIcon,
  BriefcaseIcon,
  CpuIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MenuIcon,
  TerminalIcon,
  UserIcon,
  UsersIcon,
  XIcon,
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { MediumIcon } from "@/components/medium-icon"
import { cn } from "@/lib/utils"

const sections = [
  { id: "home", label: "home", icon: TerminalIcon },
  { id: "about", label: "about", icon: UserIcon },
  { id: "experience", label: "experience", icon: BriefcaseIcon },
  { id: "community", label: "community", icon: UsersIcon },
  { id: "publications", label: "publications", icon: BookOpenIcon },
  { id: "skills", label: "skills", icon: CpuIcon },
  { id: "awards", label: "awards", icon: AwardIcon },
  { id: "contact", label: "contact", icon: MailIcon },
]

export function SideNav({
  github = "https://github.com/",
  linkedin = "https://www.linkedin.com/",
  medium = "https://medium.com/",
}: {
  github?: string
  linkedin?: string
  medium?: string
}) {
  const [active, setActive] = useState("home")
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    sections.forEach((section) => {
      const el = document.getElementById(section.id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(section.id)
        },
        { rootMargin: "-45% 0px -45% 0px" },
      )
      observer.observe(el)
      observers.push(observer)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  const socials = [
    { href: github, label: "GitHub", Icon: GithubIcon },
    { href: linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: medium, label: "Medium", Icon: MediumIcon },
  ]

  return (
    <>
      {/* ===== Desktop: fixed icon rail (constant width, labels as tooltips) ===== */}
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-16 flex-col border-r border-border bg-background/80 backdrop-blur-sm md:flex">
        <a
          href="#home"
          aria-label="Home"
          className="flex h-16 shrink-0 items-center justify-center border-b border-border"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded border-2 border-primary font-mono text-sm font-bold text-primary transition-transform hover:scale-110">
            J
          </span>
        </a>

        <nav className="flex flex-1 flex-col items-center gap-1 py-4">
          {sections.map((section, index) => {
            const Icon = section.icon
            const isActive = active === section.id
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-label={section.label}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "group/nav relative flex h-11 w-11 items-center justify-center rounded transition-colors",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "absolute left-[-8px] top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-full bg-primary transition-all duration-300",
                    isActive ? "opacity-100" : "h-0 opacity-0",
                  )}
                />
                <Icon className="h-[18px] w-[18px]" />
                {/* Tooltip */}
                <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded border border-border bg-popover px-2.5 py-1 font-mono text-xs text-popover-foreground opacity-0 shadow-lg transition-all duration-150 group-hover/nav:translate-x-0 group-hover/nav:opacity-100 -translate-x-1">
                  <span className="text-accent">{String(index).padStart(2, "0")}</span> ./
                  {section.label}
                </span>
              </a>
            )
          })}
        </nav>

        <div className="flex shrink-0 flex-col items-center gap-2 border-t border-border py-3">
          <ThemeToggle />
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="group/nav relative flex h-9 w-9 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              <Icon className="h-[18px] w-[18px]" />
              <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded border border-border bg-popover px-2.5 py-1 font-mono text-xs text-popover-foreground opacity-0 shadow-lg transition-all duration-150 group-hover/nav:translate-x-0 group-hover/nav:opacity-100 -translate-x-1">
                {label.toLowerCase()}
              </span>
            </a>
          ))}
        </div>
      </aside>

      {/* ===== Mobile: slim top bar + full-screen overlay ===== */}
      <header className="fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-sm md:hidden">
        <a href="#home" className="flex items-center gap-2 font-mono text-sm">
          <span className="flex h-7 w-7 items-center justify-center rounded border-2 border-primary text-xs font-bold text-primary">
            J
          </span>
          <span className="text-muted-foreground">jahnavi@portfolio:~$</span>
        </a>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-9 w-9 items-center justify-center rounded border border-border text-muted-foreground"
          >
            {menuOpen ? <XIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 pt-20 backdrop-blur-sm md:hidden">
          <nav className="flex flex-col gap-1 px-6">
            {sections.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded px-3 py-3 font-mono text-sm transition-colors",
                  active === section.id
                    ? "bg-secondary text-primary"
                    : "text-muted-foreground hover:bg-secondary",
                )}
              >
                <span className="text-accent">{String(index).padStart(2, "0")}</span>
                ./{section.label}
              </a>
            ))}
          </nav>
          <div className="mt-6 flex items-center gap-3 px-6">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
