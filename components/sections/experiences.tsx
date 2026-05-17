"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { SectionHeading } from "./section-heading"

export function Experiences() {
  const { t } = useLanguage()

  const experiences = [
    {
      img: "/images/tartarugas.webp",
      titleKey: "exp.item1.title",
      durationKey: "exp.item1.duration",
      descKey: "exp.item1.desc",
    },
    {
      img: "/images/cocoa-history.webp",
      titleKey: "exp.item2.title",
      durationKey: "exp.item2.duration",
      descKey: "exp.item2.desc",
    },
    {
      img: "/images/calulu.jpg",
      titleKey: "exp.item3.title",
      durationKey: "exp.item3.duration",
      descKey: "exp.item3.desc",
    },
    {
      img: "/images/cultura.webp",
      titleKey: "exp.item4.title",
      durationKey: "exp.item4.duration",
      descKey: "exp.item4.desc",
    },
    {
      img: "/images/pico_cao.webp",
      titleKey: "exp.item5.title",
      durationKey: "exp.item5.duration",
      descKey: "exp.item5.desc",
    },
    {
      img: "/images/tunnel.webp",
      titleKey: "exp.item6.title",
      durationKey: "exp.item6.duration",
      descKey: "exp.item6.desc",
    },
  ]

  return (
    <section id="experiences" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          eyebrow={t("exp.eyebrow")}
          title={
            <>
              {t("exp.title.1")}
              <br />
              <em className="not-italic text-primary">{t("exp.title.2")}</em>
            </>
          }
          subtitle={t("exp.subtitle")}
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((e) => (
            <Link
              key={e.titleKey}
              href="/#plan"
              className="group flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-border transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[5/4] overflow-hidden">
                <Image
                  src={e.img}
                  alt={t(e.titleKey)}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-[10px] font-semibold text-foreground backdrop-blur-md">
                  {t(e.durationKey)}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className="font-serif text-xl text-foreground">{t(e.titleKey)}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{t(e.descKey)}</p>
                <div className="mt-auto flex items-center gap-1 pt-3 text-xs font-semibold uppercase tracking-wider text-primary">
                  {t("exp.book")}
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
