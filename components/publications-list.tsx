"use client"

import { useState } from "react"
import { ArrowUpRightIcon, BadgeCheckIcon, NewspaperIcon } from "lucide-react"
import { ImageLightbox } from "@/components/image-lightbox"

interface Publication {
  slug: string
  title: string
  venue: string
  year: string
  type: string
  description: string
  link: string
  blog?: string
  certificate?: string
}

/**
 * Clean, editorial publications index (latest first). Year sits in a quiet
 * left rail; each paper reads as a proper citation with an accent line on
 * hover. Papers with a certificate expose an in-page viewer.
 */
export function PublicationsList({ publications }: { publications: Publication[] }) {
  const [cert, setCert] = useState<{ src: string; alt: string } | null>(null)

  const ordered = [...publications].sort(
    (a, b) => Number(b.year.match(/\d{4}/)?.[0] ?? 0) - Number(a.year.match(/\d{4}/)?.[0] ?? 0),
  )

  return (
    <>
      <ol className="divide-y divide-border border-y border-border">
        {ordered.map((pub, index) => (
          <li key={pub.slug} data-animate="fade-up">
            <div className="group relative grid gap-3 py-8 pl-5 pr-2 transition-colors sm:grid-cols-[110px_1fr] sm:gap-8 sm:pl-6">
              {/* Accent bar that grows on hover */}
              <span className="absolute left-0 top-1/2 h-0 w-[3px] -translate-y-1/2 rounded-full bg-accent transition-all duration-300 group-hover:h-[70%]" />

              {/* Left rail: year + index */}
              <div className="flex items-baseline gap-3 sm:flex-col sm:gap-1">
                <span className="text-2xl font-bold tabular-nums text-foreground/90 transition-colors group-hover:text-accent sm:text-3xl">
                  {pub.year}
                </span>
                <span className="text-xs text-muted-foreground">
                  {String(index + 1).padStart(2, "0")} / {String(ordered.length).padStart(2, "0")}
                </span>
              </div>

              {/* Right: citation */}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                  <span className="font-medium text-primary">{pub.venue}</span>
                  <span className="text-border">•</span>
                  <span className="uppercase tracking-wide">{pub.type}</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight sm:text-xl">
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-primary"
                  >
                    {pub.title}
                  </a>
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {pub.description}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
                  >
                    Read paper
                    <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                  {pub.blog && (
                    <a
                      href={pub.blog}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                    >
                      <NewspaperIcon className="h-4 w-4" />
                      Read blog
                    </a>
                  )}
                  {pub.certificate && pub.certificate !== "#" && (
                    <button
                      onClick={() =>
                        setCert({ src: pub.certificate!, alt: `${pub.title} certificate` })
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                    >
                      <BadgeCheckIcon className="h-4 w-4" />
                      View certificate
                    </button>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {cert && <ImageLightbox src={cert.src} alt={cert.alt} onClose={() => setCert(null)} />}
    </>
  )
}
