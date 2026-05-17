"use client"

import Image from "next/image"
import Link from "next/link"
import { Waves, Leaf, Heart, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"

export function WhyStp() {
  const { t } = useLanguage()
  const features = [
    { icon: Waves, title: t("why.feat1.title"), text: t("why.feat1.text") },
    { icon: Leaf, title: t("why.feat2.title"), text: t("why.feat2.text") },
    { icon: Heart, title: t("why.feat3.title"), text: t("why.feat3.text") },
  ]

  return (
    <section className="relative bg-foreground py-20 text-background md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="relative order-last lg:order-first">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="/images/ilheu_das_rolas.webp"
              alt="Aerial view of Príncipe Island volcanic peaks and turquoise bay"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden aspect-[3/2] w-1/2 overflow-hidden rounded-xl border-4 border-foreground shadow-2xl sm:block">
            <Image
              src="/images/pico-cao-grande.webp"
              alt="Fresh cocoa pod from a São Tomé plantation"
              fill
              sizes="25vw"
              className="object-cover"
            />
          </div>
          <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-accent-foreground shadow-lg">
            UNESCO Biosphere
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <span className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-6 bg-accent" />
            {t("why.eyebrow")}
          </span>
          <h2 className="font-serif text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl">
            {t("why.title.1")}
            <br />
            <em className="not-italic text-accent">{t("why.title.2")}</em>
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-background/70 md:text-lg">
            {t("why.text")}
          </p>

          <ul className="mt-4 flex flex-col gap-5">
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-background/65 leading-relaxed">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-2">
            <Button
              asChild
              variant="outline"
              className="group rounded-full border-white/30 bg-white/5 px-6 text-background hover:bg-white/10 hover:text-background"
            >
              <Link href="#destinations">
                {t("why.exploreBtn")}
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
