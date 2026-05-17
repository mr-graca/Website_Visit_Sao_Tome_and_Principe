"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, MapPin, ArrowRight, Images } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { SectionHeading } from "./section-heading"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export function Destinations() {
  const { t } = useLanguage()

  const destinations = [
    {
      img: "/images/pico-cao-grande.webp",
      titleKey: "dest.item1.title",
      typeKey: "dest.item1.type",
      locationKey: "dest.item1.location",
      descKey: "dest.item1.desc",
      span: "lg:col-span-2 lg:row-span-2",
    },
    {
      img: "/images/praia-banana.webp",
      titleKey: "dest.item2.title",
      typeKey: "dest.item2.type",
      locationKey: "dest.item2.location",
      descKey: "dest.item2.desc",
    },
    {
      img: "/images/roca-agostinho.webp",
      titleKey: "dest.item3.title",
      typeKey: "dest.item3.type",
      locationKey: "dest.item3.location",
      descKey: "dest.item3.desc",
    },
    {
      img: "/images/tunnel.webp",
      titleKey: "dest.item4.title",
      typeKey: "dest.item4.type",
      locationKey: "dest.item4.location",
      descKey: "dest.item4.desc",
    },
    {
      img: "/images/principe.webp",
      titleKey: "dest.item5.title",
      typeKey: "dest.item5.type",
      locationKey: "dest.item5.location",
      descKey: "dest.item5.desc",
    },
  ]

  function DestCard({ d }: { d: (typeof destinations)[0] }) {
    return (
      <article className="group relative h-full overflow-hidden rounded-2xl bg-foreground">
        <Image
          src={d.img}
          alt={t(d.titleKey)}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/95 via-foreground/30 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-between p-5 text-background">
          <div className="flex items-start justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md">
              {t(d.typeKey)}
            </span>
            <span className="rounded-full bg-accent p-1.5 text-accent-foreground opacity-0 transition group-hover:opacity-100">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
          <div>
            <div className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-background/70">
              <MapPin className="h-3 w-3" />
              {t(d.locationKey)}
            </div>
            <h3 className="mt-1 font-serif text-xl leading-tight md:text-2xl">{t(d.titleKey)}</h3>
            <p className="mt-2 line-clamp-2 max-w-md text-xs text-background/75 md:text-sm">{t(d.descKey)}</p>
          </div>
        </div>
      </article>
    )
  }

  return (
    <section id="destinations" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          eyebrow={t("dest.eyebrow")}
          title={
            <>
              {t("dest.title.1")}
              <br />
              <em className="not-italic text-primary">{t("dest.title.2")}</em>
            </>
          }
          subtitle={t("dest.subtitle")}
        />

        {/* Desktop grid */}
        <div className="mt-12 hidden gap-4 lg:grid lg:grid-cols-4 lg:auto-rows-[260px]">
          {destinations.map((d) => (
            <div key={d.titleKey} className={d.span ?? ""}>
              <DestCard d={d} />
            </div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="mt-10 lg:hidden">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className="-ml-3">
              {destinations.map((d) => (
                <CarouselItem key={d.titleKey} className="pl-3 basis-[82%] sm:basis-[48%]">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                    <DestCard d={d} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-4 flex items-center justify-center gap-3">
              <CarouselPrevious className="static translate-y-0" />
              <span className="text-xs text-muted-foreground">{t("dest.swipe")}</span>
              <CarouselNext className="static translate-y-0" />
            </div>
          </Carousel>
        </div>

        {/* Gallery button */}
        <div className="mt-10 flex justify-center">
          <Button asChild size="lg" className="group rounded-full gap-2 px-8">
            <Link href="/gallery">
              <Images className="h-4 w-4" />
              {t("dest.galleryBtn")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
