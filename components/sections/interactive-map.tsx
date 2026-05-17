"use client"

import * as React from "react"
import Image from "next/image"
import { MapPin, TreePine, Waves, Building2, Palmtree } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { cn } from "@/lib/utils"

const ZONES = [
  {
    id: "cidade",
    icon: Building2,
    colorClass: "bg-red-500",
    titleKey: "zone.cidade.title",
    typeKey: "zone.cidade.type",
    descKey: "zone.cidade.desc",
    highlightKeys: ["zone.cidade.h1","zone.cidade.h2","zone.cidade.h3","zone.cidade.h4"],
  },
  {
    id: "norte",
    icon: Waves,
    colorClass: "bg-blue-500",
    titleKey: "zone.norte.title",
    typeKey: "zone.norte.type",
    descKey: "zone.norte.desc",
    highlightKeys: ["zone.norte.h1","zone.norte.h2","zone.norte.h3","zone.norte.h4"],
  },
  {
    id: "sul",
    icon: TreePine,
    colorClass: "bg-green-600",
    titleKey: "zone.sul.title",
    typeKey: "zone.sul.type",
    descKey: "zone.sul.desc",
    highlightKeys: ["zone.sul.h1","zone.sul.h2","zone.sul.h3","zone.sul.h4"],
  },
  {
    id: "principe",
    icon: Palmtree,
    colorClass: "bg-amber-500",
    titleKey: "zone.principe.title",
    typeKey: "zone.principe.type",
    descKey: "zone.principe.desc",
    highlightKeys: ["zone.principe.h1","zone.principe.h2","zone.principe.h3","zone.principe.h4"],
  },
]

export function InteractiveMap() {
  const { t } = useLanguage()
  const [active, setActive] = React.useState(ZONES[0])

  return (
    <section className="bg-foreground py-20 text-background md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Section header */}
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-6 bg-accent" />
            {t("map.eyebrow")}
            <span className="h-px w-6 bg-accent" />
          </span>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
            {t("map.title.1")}
            <em className="not-italic text-accent"> {t("map.title.2")}</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-background/60">{t("map.subtitle")}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_420px]">

          {/* ── Map image ── */}
          <div className="relative flex items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
            <Image
              src="/images/map-stp.webp"
              alt="Mapa de São Tomé e Príncipe"
              width={640}
              height={500}
              className="w-full max-w-lg object-contain drop-shadow-2xl"
              priority
            />
            {/* Zone legend on map */}
            <div className="absolute bottom-4 left-4 flex flex-col gap-1.5">
              {ZONES.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setActive(z)}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold transition backdrop-blur-md",
                    active.id === z.id
                      ? "bg-accent text-accent-foreground shadow-lg scale-105"
                      : "bg-foreground/70 text-background/80 border border-white/15 hover:bg-white/15"
                  )}
                >
                  <span className={cn("h-2 w-2 rounded-full flex-shrink-0", z.colorClass)} />
                  {t(z.titleKey)}
                </button>
              ))}
            </div>
          </div>

          {/* ── Info panel ── */}
          <div className="flex flex-col gap-4">
            {/* Active zone */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <div className="mb-4 flex items-center gap-3">
                <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl text-white flex-shrink-0", active.colorClass)}>
                  <active.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">{t(active.typeKey)}</p>
                  <h3 className="font-serif text-xl leading-tight">{t(active.titleKey)}</h3>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-background/70">{t(active.descKey)}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {active.highlightKeys.map((k) => (
                  <span key={k} className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[11px] text-background/75">
                    <span className={cn("h-1.5 w-1.5 rounded-full flex-shrink-0", active.colorClass)} />
                    {t(k)}
                  </span>
                ))}
              </div>
            </div>

            {/* Other zones */}
            <div className="flex flex-col gap-2">
              {ZONES.filter((z) => z.id !== active.id).map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setActive(z)}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left transition hover:bg-white/10 hover:border-white/20"
                >
                  <span className={cn("flex h-8 w-8 items-center justify-center rounded-lg text-white flex-shrink-0", z.colorClass)}>
                    <z.icon className="h-4 w-4" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-accent">{t(z.typeKey)}</p>
                    <p className="truncate text-sm font-medium text-background/85">{t(z.titleKey)}</p>
                  </div>
                  <MapPin className="h-4 w-4 flex-shrink-0 text-background/30" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
