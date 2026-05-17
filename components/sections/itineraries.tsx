"use client"

import Image from "next/image"
import Link from "next/link"
import { Clock, Users, Mountain, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import { SectionHeading } from "./section-heading"

const itineraries = [
  {
    img: "/images/obo-park.jpg",
    days: "5 days",
    level: "Easy",
    title: "Essential São Tomé",
    desc: "A perfect first taste — capital, beaches and a day in the rainforest. Ideal for short escapes.",
    highlights: ["Lagoa Azul", "Obô Park", "Cocoa tasting"],
    price: "1,290",
  },
  {
    img: "/images/praia-banana.jpg",
    days: "8 days",
    level: "Moderate",
    title: "Two Islands, One Story",
    desc: "Both islands, both rhythms. STP's best-selling itinerary, balancing nature, culture and beach.",
    highlights: ["Praia Banana", "Pico Cão Grande", "Roças"],
    price: "2,190",
    badge: "Most popular",
  },
  {
    img: "/images/diving.jpg",
    days: "10 days",
    level: "Adventure",
    title: "Pico, Reef & Roça",
    desc: "For active travellers — summit hikes, scuba diving and immersive plantation stays.",
    highlights: ["Pico hike", "Diving", "Plantation stay"],
    price: "2,890",
  },
]

export function Itineraries() {
  const { t } = useLanguage()
  return (
    <section id="itineraries" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={t("iti.eyebrow")}
            title={
              <>
                {t("iti.title.1")}
                <br />
                <em className="not-italic text-primary">{t("iti.title.2")}</em>
              </>
            }
            subtitle={t("iti.subtitle")}
          />
          <Button
            asChild
            variant="outline"
            className="hidden rounded-full border-foreground/20 md:inline-flex"
          >
            <Link href="#plan">
              Build a custom trip <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {itineraries.map((i) => (
            <article
              key={i.title}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={i.img}
                  alt={`${i.title} — ${i.days} itinerary in São Tomé e Príncipe`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {i.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-destructive px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-destructive-foreground shadow-md">
                    {i.badge}
                  </span>
                )}
                <div className="absolute right-3 top-3 flex gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-foreground/80 px-2.5 py-1 text-[10px] font-medium text-background backdrop-blur-md">
                    <Clock className="h-3 w-3" />
                    {i.days}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-foreground/80 px-2.5 py-1 text-[10px] font-medium text-background backdrop-blur-md">
                    <Mountain className="h-3 w-3" />
                    {i.level}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <h3 className="font-serif text-2xl leading-tight text-foreground">{i.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{i.desc}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {i.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-end justify-between border-t border-border pt-4">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {t("iti.from")}
                    </div>
                    <div className="font-serif text-2xl text-foreground">€{i.price}</div>
                    <div className="text-[10px] text-muted-foreground">{t("iti.perPerson")}</div>
                  </div>
                  <Button
                    asChild
                    size="sm"
                    className="rounded-full bg-foreground text-background hover:bg-foreground/90"
                  >
                    <Link href="#plan">
                      {t("iti.viewDetails")} <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
