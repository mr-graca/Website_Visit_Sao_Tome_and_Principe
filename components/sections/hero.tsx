"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Play, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"

export function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-foreground text-background">
      <Image
        src="/images/principe-island.webp"
        alt="Aerial view of Pico Cão Grande rising from the rainforest of São Tomé"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_30%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/30 to-foreground/95"
      />
      <div
        aria-hidden
        className="absolute -left-20 top-1/4 h-[420px] w-[420px] rounded-full bg-ocean/30 blur-[120px] animate-float-slow"
      />
      <div
        aria-hidden
        className="absolute -right-20 bottom-1/4 h-[480px] w-[480px] rounded-full bg-primary/30 blur-[120px] animate-float-slow"
        style={{ animationDelay: "-5s" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 pt-32 md:px-8 md:pb-28 md:pt-40">
        <div className="flex max-w-3xl flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-blink" />
              {t("hero.eyebrow")}
            </span>
            <span className="hidden items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-background/85 backdrop-blur-md sm:inline-flex">
              <Star className="h-3 w-3 fill-accent text-accent" /> 4,9 · 487 avaliações
            </span>
          </div>

          <h1 className="font-serif text-5xl leading-[0.95] tracking-tight text-balance md:text-7xl lg:text-[5.5rem]">
            {t("hero.title.1")}{" "}
            <span className="italic text-accent">{t("hero.title.2")}</span>{" "}
            {t("hero.title.3")}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-background/80 md:text-lg">
            {t("hero.subtitle")}
          </p>

          <div className="mt-2 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="group rounded-full bg-destructive px-7 text-base text-destructive-foreground hover:bg-destructive/90"
            >
              <Link href="#plan">
                {t("hero.cta.primary")}
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/30 bg-white/10 px-7 text-base text-background backdrop-blur-md hover:bg-white/20 hover:text-background"
            >
              <Link href="#story">
                <Play className="mr-1 h-4 w-4 fill-current" />
                {t("hero.cta.secondary")}
              </Link>
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {["hero.pill.1", "hero.pill.2", "hero.pill.3"].map((k) => (
              <span
                key={k}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-background/80 backdrop-blur-md"
              >
                {t(k)}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="text-[10px] uppercase tracking-[0.2em] text-background/50">scroll</span>
        <span className="h-12 w-px bg-gradient-to-b from-background/60 to-transparent" />
      </div>
    </section>
  )
}
