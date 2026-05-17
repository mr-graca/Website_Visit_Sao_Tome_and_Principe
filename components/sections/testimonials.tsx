"use client"

import Image from "next/image"
import { Star, Quote } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { SectionHeading } from "./section-heading"

const testimonials = [
  {
    name: "Camille Dubois",
    location: "Paris, França",
    avatar: "/images/cultura.webp",
    text: "A melhor viagem que já fizemos. Os guias fizeram-nos sentir em família — e a Praia Banana é algo saído de um sonho. Valeu cada cêntimo.",
    package: "Duas Ilhas · 8 dias",
    rating: 5,
  },
  {
    name: "James Carter",
    location: "Londres, Reino Unido",
    avatar: "/images/city.webp",
    text: "Visitei mais de 40 países e STP está no meu top 3. Sem multidões, natureza incrível e uma hospitalidade genuína. Recomendo a toda a gente.",
    package: "Eco-Luxo · 10 dias",
    rating: 5,
  },
  {
    name: "Helena Costa",
    location: "Lisboa, Portugal",
    avatar: "/images/principe-island.webp",
    text: "A equipa local pensou em tudo. As roças, o cacau, a Praia das Sete Ondas — voltaria amanhã. 10/10.",
    package: "Descobrir · 5 dias",
    rating: 5,
  },
  {
    name: "Marco Ferreira",
    location: "Porto, Portugal",
    avatar: "/images/roca-diogo-vaz.webp",
    text: "São Tomé superou todas as expectativas. A floresta do Obô, os mergulhos na Lagoa Azul e o acolhimento do povo são inesquecíveis.",
    package: "Duas Ilhas · 8 dias",
    rating: 5,
  },
  {
    name: "Sophie Martin",
    location: "Lyon, França",
    avatar: "/images/praia-banana.webp",
    text: "Un paradis méconnu. Les plages, les roças et la gastronomie locale m'ont conquise. Je reviens l'an prochain avec toute la famille.",
    package: "Descobrir · 5 dias",
    rating: 5,
  },
  {
    name: "Carlos Mendes",
    location: "Luanda, Angola",
    avatar: "/images/cocoa-history.webp",
    text: "Uma ilha que guarda memórias de África com toda a sua magia. O Pico Cão Grande ao amanhecer é simplesmente impossível de descrever.",
    package: "Eco-Luxo · 10 dias",
    rating: 5,
  },
]

const press = [
  "Lonely Planet",
  "National Geographic",
  "Condé Nast Traveller",
  "The Guardian",
  "Le Monde",
  "Travel + Leisure",
]

function ReviewCard({ rev }: { rev: (typeof testimonials)[0] }) {
  return (
    <figure className="relative flex w-80 shrink-0 flex-col rounded-2xl bg-card p-6 ring-1 ring-border">
      <Quote className="absolute right-5 top-5 h-7 w-7 text-primary/15" />
      <div className="flex">
        {Array.from({ length: rev.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-accent text-accent" />
        ))}
      </div>
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground/85">
        &ldquo;{rev.text}&rdquo;
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
        <div className="relative h-9 w-9 overflow-hidden rounded-full bg-secondary shrink-0">
          <Image src={rev.avatar} alt={rev.name} fill className="object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-foreground truncate">{rev.name}</div>
          <div className="text-xs text-muted-foreground">{rev.location}</div>
        </div>
      </figcaption>
    </figure>
  )
}

export function Testimonials() {
  const { t } = useLanguage()
  // Duplicate for seamless loop
  const doubled = [...testimonials, ...testimonials]

  return (
    <section className="bg-secondary py-20 md:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={t("social.eyebrow")}
            title={
              <>
                {t("social.title.1")}
                <br />
                <em className="not-italic text-primary">{t("social.title.2")}</em>
              </>
            }
          />
          <div className="flex items-center gap-3 rounded-full border border-border bg-card px-5 py-3 shrink-0">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-sm font-semibold text-foreground">{t("social.rating")}</span>
          </div>
        </div>
      </div>

      {/* Infinite marquee — full bleed */}
      <div className="mt-12 w-full overflow-hidden">
        <div
          className="flex gap-5 w-max animate-marquee"
          style={{ paddingLeft: "1.25rem" }}
        >
          {doubled.map((rev, i) => (
            <ReviewCard key={`${rev.name}-${i}`} rev={rev} />
          ))}
        </div>
      </div>

      {/* Press strip */}
      <div className="mx-auto mt-16 max-w-7xl px-4 md:px-8 flex flex-col items-center gap-5">
        <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
          Mencionado em
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {press.map((p) => (
            <span key={p} className="font-serif text-lg italic text-muted-foreground/70 md:text-xl">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
