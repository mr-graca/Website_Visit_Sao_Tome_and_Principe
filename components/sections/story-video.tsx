"use client"

import * as React from "react"
import { Play } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

// ─── Replace VIDEO_ID with your YouTube or Vimeo ID ───────────────────────────
const VIDEO_ID: string = "SECIENkl3mo"   // e.g. "dQw4w9WgXcQ"
const VIDEO_TYPE: "youtube" | "vimeo" = "youtube"

function getEmbedUrl(id: string, type: "youtube" | "vimeo") {
  if (type === "vimeo") return `https://player.vimeo.com/video/${id}?autoplay=1&muted=0`
  return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`
}

export function StoryVideo() {
  const { t } = useLanguage()
  const [playing, setPlaying] = React.useState(false)
  const sectionRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlaying(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative overflow-hidden bg-foreground py-20 text-background md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.4fr]">

          {/* ── Left: Text ── */}
          <div className="flex flex-col gap-5">
            <span className="inline-flex w-fit items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-6 bg-accent" />
              {t("story.eyebrow")}
            </span>

            <h2 className="font-serif text-4xl leading-[1.05] tracking-tight md:text-5xl">
              {t("story.title.1")}
              <br />
              <em className="not-italic text-accent">{t("story.title.2")}</em>
            </h2>

            <p className="text-base leading-relaxed text-background/70 md:text-lg">
              {t("story.desc")}
            </p>

            <blockquote className="mt-2 border-l-2 border-accent pl-5 text-lg italic leading-relaxed text-background/85">
              &ldquo;{t("story.quote")}&rdquo;
              <footer className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] not-italic text-background/50">
                — {t("story.quoteAuthor")}
              </footer>
            </blockquote>
          </div>

          {/* ── Right: Video embed or thumbnail ── */}
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-foreground/60">
            {playing && VIDEO_ID !== "YOUR_YOUTUBE_ID" ? (
              <iframe
                src={getEmbedUrl(VIDEO_ID, VIDEO_TYPE)}
                title="São Tomé e Príncipe — Discover the Islands"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 flex flex-col items-center justify-center gap-5 w-full h-full"
                aria-label="Play São Tomé e Príncipe story video"
              >
                {/* Decorative gradient bg until thumbnail is provided */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-900/60 via-foreground/80 to-ocean-deep/40" />

                {/* Play button */}
                <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-destructive text-destructive-foreground shadow-xl transition-transform duration-300 group-hover:scale-110 md:h-24 md:w-24">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </span>

                {/* Label */}
                <span className="relative rounded-full bg-foreground/70 px-5 py-2 text-[11px] font-semibold uppercase tracking-wider text-background/85 backdrop-blur-md">
                  {t("story.cta")} · {t("story.duration")}
                </span>
              </button>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
