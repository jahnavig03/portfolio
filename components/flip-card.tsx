"use client"

import { useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react"
import { BadgeCheckIcon, ImageIcon, MaximizeIcon, RotateCcwIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { ImageLightbox } from "@/components/image-lightbox"

interface FlipCardProps {
  front: ReactNode
  title: string
  issuer: string
  /** Path to an IMAGE in public/ (e.g. "/certificates/mlsa.png"). "#" = not provided yet. */
  certificateUrl?: string
  /** What the back shows — "certificate" (default) or e.g. "photo". */
  label?: string
  className?: string
}

/**
 * 3D flip card: the front shows the role/achievement; clicking flips it to
 * reveal the image itself (certificate or photo, no external link).
 */
export function FlipCard({
  front,
  title,
  issuer,
  certificateUrl,
  label = "certificate",
  className,
}: FlipCardProps) {
  const [flipped, setFlipped] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const [broken, setBroken] = useState(false)
  const hasImage = Boolean(certificateUrl && certificateUrl !== "#") && !broken
  const alt = `${title} — ${issuer}`
  const capLabel = label.charAt(0).toUpperCase() + label.slice(1)

  const toggle = () => setFlipped((f) => !f)
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      toggle()
    }
  }
  const openZoom = (event: MouseEvent) => {
    event.stopPropagation()
    setZoomed(true)
  }

  return (
    <div className={cn("h-full min-h-[300px] [perspective:1400px]", className)}>
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={flipped ? `Hide ${label} for ${title}` : `Show ${label} for ${title}`}
        onClick={toggle}
        onKeyDown={onKeyDown}
        className={cn(
          "grid h-full cursor-pointer transition-transform duration-700 [transform-style:preserve-3d]",
          flipped && "[transform:rotateY(180deg)]",
        )}
      >
        {/* ---- Front face ---- */}
        <div className="flex h-full flex-col rounded border border-border bg-card p-6 transition-colors hover:border-accent [backface-visibility:hidden] [grid-area:1/1]">
          {front}
          <div className="mt-auto flex items-center gap-1.5 border-t border-border pt-4 font-mono text-[11px] text-muted-foreground">
            <BadgeCheckIcon className="h-3.5 w-3.5 text-accent" />
            {hasImage ? `click to view ${label}` : `${label} coming soon`}
          </div>
        </div>

        {/* ---- Back face: the image itself ---- */}
        <div className="h-full overflow-hidden rounded border-2 border-accent bg-card [backface-visibility:hidden] [grid-area:1/1] [transform:rotateY(180deg)]">
          {hasImage ? (
            <div className="relative flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-border px-3 py-1.5 font-mono text-[10px] text-muted-foreground">
                <span className="flex items-center gap-1.5 truncate">
                  <BadgeCheckIcon className="h-3.5 w-3.5 shrink-0 text-accent" />
                  <span className="truncate">{title}</span>
                </span>
                <span className="flex shrink-0 items-center gap-1">
                  <RotateCcwIcon className="h-3 w-3" /> flip back
                </span>
              </div>
              <button
                onClick={openZoom}
                aria-label={`Enlarge ${label} for ${title}`}
                className="group/cert relative min-h-0 w-full flex-1 overflow-hidden bg-secondary/40"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={certificateUrl}
                  alt={alt}
                  onError={() => setBroken(true)}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover/cert:scale-[1.03]"
                />
                <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded bg-background/80 px-2 py-1 font-mono text-[10px] text-muted-foreground opacity-0 backdrop-blur-sm transition-opacity group-hover/cert:opacity-100">
                  <MaximizeIcon className="h-3 w-3" /> enlarge
                </span>
              </button>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2.5 p-6 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed border-accent/60 text-accent">
                <ImageIcon className="h-6 w-6" />
              </span>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {label}
              </p>
              <h4 className="font-semibold leading-snug">{title}</h4>
              <p className="font-mono text-xs text-muted-foreground">{issuer}</p>
              <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-muted-foreground">
                {capLabel} coming soon — it will appear right here.
              </p>
              <p className="mt-1 flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
                <RotateCcwIcon className="h-3 w-3" /> click to flip back
              </p>
            </div>
          )}
        </div>
      </div>

      {zoomed && hasImage && certificateUrl && (
        <ImageLightbox src={certificateUrl} alt={alt} onClose={() => setZoomed(false)} />
      )}
    </div>
  )
}
