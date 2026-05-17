"use client"

import Link from "next/link"
import { Check, Sparkles, Clock, Users, Plane } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import { SectionHeading } from "./section-heading"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

const packages = [
  {
    name: "Descobrir",
    price: "1.290",
    duration: "5 noites · 6 dias",
    persons: "por pessoa",
    desc: "O essencial de STP — perfeito para primeira visita.",
    includes: [
      "Hotel de praia 4★",
      "Pequeno-almoço diário e 2 jantares",
      "Guia local português/inglês",
      "Transferes aeroporto",
      "Visita à roça de cacau",
      "Dia de snorkeling na Lagoa Azul",
    ],
  },
  {
    name: "Duas Ilhas",
    price: "2.190",
    duration: "8 noites · 9 dias",
    persons: "por pessoa",
    desc: "A nossa viagem ex libris — São Tomé + Príncipe.",
    includes: [
      "4★ + eco-lodge boutique",
      "Voo inter-ilhas incluído",
      "Meia-pensão (pequeno-almoço e jantar)",
      "Guia privado e 4x4",
      "Trilho do Pico Cão Grande",
      "Barco dia inteiro à Praia Banana",
      "Jantar com chef local",
    ],
    badge: "popular",
  },
  {
    name: "Eco-Luxo",
    price: "4.490",
    duration: "10 noites · 11 dias",
    persons: "por pessoa",
    desc: "Estadias 5★, experiências privadas, sem compromisso.",
    includes: [
      "Sundy Praia 5★ & Roça Sundy",
      "Todas as refeições e bebidas premium",
      "Barco privado (dia inteiro)",
      "Transfere helicóptero para Príncipe",
      "Personal trip designer 24/7",
      "Avistamento de baleias (época)",
      "Sessões de spa e meditação",
    ],
    badge: "best",
  },
]

function PackageCard({ p, featured }: { p: (typeof packages)[0]; featured: boolean }) {
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-2xl border p-6 transition h-full",
        featured
          ? "border-accent bg-background text-foreground shadow-2xl"
          : "border-white/15 bg-white/5 backdrop-blur-md hover:border-white/30",
      )}
    >
      {p.badge && (
        <span
          className={cn(
            "absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider shadow-md",
            featured
              ? "bg-destructive text-destructive-foreground"
              : "bg-accent text-accent-foreground",
          )}
        >
          <Sparkles className="h-3 w-3" />
          {featured ? "Mais Popular" : "Melhor Valor"}
        </span>
      )}
      <h3 className={cn("font-serif text-2xl", featured ? "text-foreground" : "text-background")}>
        {p.name}
      </h3>
      <p className={cn("mt-1 text-sm", featured ? "text-muted-foreground" : "text-background/65")}>
        {p.desc}
      </p>

      <div className="mt-5 flex items-baseline gap-1">
        <span className={cn("text-xs uppercase tracking-wider", featured ? "text-muted-foreground" : "text-background/60")}>
          a partir de
        </span>
        <span className={cn("font-serif text-5xl leading-none", featured ? "text-foreground" : "text-background")}>
          €{p.price}
        </span>
      </div>

      <div className="mt-2 flex flex-wrap gap-3">
        <span className={cn("inline-flex items-center gap-1 text-xs", featured ? "text-muted-foreground" : "text-background/55")}>
          <Clock className="h-3.5 w-3.5" />{p.duration}
        </span>
        <span className={cn("inline-flex items-center gap-1 text-xs", featured ? "text-muted-foreground" : "text-background/55")}>
          <Users className="h-3.5 w-3.5" />{p.persons}
        </span>
      </div>

      <ul className={cn("mt-6 flex flex-col gap-2.5", featured ? "text-foreground/85" : "text-background/85")}>
        {p.includes.map((line) => (
          <li key={line} className="flex items-start gap-2 text-sm">
            <Check className={cn("mt-0.5 h-4 w-4 flex-shrink-0", featured ? "text-primary" : "text-accent")} />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      <Button
        asChild
        size="lg"
        className={cn(
          "mt-8 w-full rounded-full",
          featured
            ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
            : "bg-accent text-accent-foreground hover:bg-accent/90",
        )}
      >
        <Link href="#plan">Reservar Agora</Link>
      </Button>
    </div>
  )
}

export function Packages() {
  const { t } = useLanguage()
  return (
    <section id="packages" className="relative overflow-hidden bg-foreground py-20 text-background md:py-28">
      <div aria-hidden className="absolute inset-0 bg-grain opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          eyebrow={t("pack.eyebrow")}
          title={
            <>
              {t("pack.title.1")}
              <br />
              <em className="not-italic text-accent">{t("pack.title.2")}</em>
            </>
          }
          subtitle={t("pack.subtitle")}
          inverse
          align="center"
          className="mx-auto"
        />

        {/* Desktop grid */}
        <div className="mt-12 hidden gap-6 md:grid md:grid-cols-3">
          {packages.map((p) => {
            const featured = p.badge === "popular"
            return (
              <div key={p.name} className={cn(featured ? "md:-translate-y-3 md:scale-[1.02]" : "")}>
                <PackageCard p={p} featured={featured} />
              </div>
            )
          })}
        </div>

        {/* Mobile carousel */}
        <div className="mt-10 md:hidden">
          <Carousel opts={{ align: "center", loop: true }} className="w-full">
            <CarouselContent className="-ml-3">
              {packages.map((p) => {
                const featured = p.badge === "popular"
                return (
                  <CarouselItem key={p.name} className="pl-3 basis-[88%]">
                    <PackageCard p={p} featured={featured} />
                  </CarouselItem>
                )
              })}
            </CarouselContent>
            <div className="mt-5 flex items-center justify-center gap-3">
              <CarouselPrevious className="static translate-y-0" />
              <span className="text-xs text-background/50">Deslize para ver pacotes</span>
              <CarouselNext className="static translate-y-0" />
            </div>
          </Carousel>
        </div>

        <p className="mt-8 text-center text-xs text-background/50">
          Preços em EUR · Voos internacionais não incluídos · Cancelamento gratuito até 30 dias antes
        </p>
      </div>
    </section>
  )
}
