"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { X, ZoomIn, ArrowLeft, MapPin, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const categories = ["Todas", "Praias", "Natureza", "Cultura", "Fauna", "Alojamento"]

const photos = [
  {
    src: "/images/praia-banana.webp",
    alt: "Praia Banana, Ilha do Príncipe",
    title: "Praia Banana",
    location: "Ilha do Príncipe",
    category: "Praias",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/images/pico-cao-grande.webp",
    alt: "Pico Cão Grande, São Tomé",
    title: "Pico Cão Grande",
    location: "Sul de São Tomé",
    category: "Natureza",
  },
  {
    src: "/images/cultura.webp",
    alt: "Cultura santomense",
    title: "Cultura Viva",
    location: "São Tomé",
    category: "Cultura",
  },
  {
    src: "/images/tartarugas.webp",
    alt: "Tartarugas marinhas em São Tomé",
    title: "Tartarugas Marinhas",
    location: "Praia Jalé, São Tomé",
    category: "Fauna",
  },
  {
    src: "/images/roca-agostinho.webp",
    alt: "Roça Agostinho Neto",
    title: "Roça Agostinho Neto",
    location: "Norte de São Tomé",
    category: "Cultura",
    span: "col-span-2",
  },
  {
    src: "/images/principe.webp",
    alt: "Vista aérea do Príncipe",
    title: "Ilha do Príncipe",
    location: "Príncipe",
    category: "Natureza",
    span: "col-span-2",
  },
  {
    src: "/images/cacao.webp",
    alt: "Cacau de São Tomé",
    title: "Cacau Fresco",
    location: "Roça Diogo Vaz",
    category: "Cultura",
  },
  {
    src: "/images/tunnel.webp",
    alt: "Túnel de Santa Catarina",
    title: "Túnel de Santa Catarina",
    location: "São Tomé",
    category: "Natureza",
  },
  {
    src: "/images/hotel-sundy.webp",
    alt: "Hotel Sundy Príncipe",
    title: "Roça Sundy",
    location: "Ilha do Príncipe",
    category: "Alojamento",
  },
  {
    src: "/images/hotel-miramar.webp",
    alt: "Hotel Miramar, São Tomé",
    title: "Hotel Miramar",
    location: "São Tomé",
    category: "Alojamento",
  },
  {
    src: "/images/cocoa-history.webp",
    alt: "História do cacau em São Tomé",
    title: "A História do Cacau",
    location: "São Tomé",
    category: "Cultura",
  },
  {
    src: "/images/roca-diogo-vaz.webp",
    alt: "Roça Diogo Vaz",
    title: "Roça Diogo Vaz",
    location: "São Tomé",
    category: "Cultura",
    span: "col-span-2",
  },
  {
    src: "/images/city.webp",
    alt: "Cidade de São Tomé",
    title: "Cidade de São Tomé",
    location: "Capital",
    category: "Cultura",
  },
  {
    src: "/images/como-chegar.webp",
    alt: "Aeroporto de São Tomé",
    title: "Chegar a STP",
    location: "São Tomé",
    category: "Cultura",
  },
]

export function GalleryGrid() {
  const [active, setActive] = React.useState("Todas")
  const [lightbox, setLightbox] = React.useState<(typeof photos)[0] | null>(null)

  const filtered = active === "Todas" ? photos : photos.filter((p) => p.category === active)

  // Close lightbox on Escape
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(null) }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  return (
    <>
      {/* Hero banner */}
      <div className="relative flex min-h-[40vh] items-end overflow-hidden bg-foreground pt-20">
        <Image
          src="/images/principe.webp"
          alt="Galeria Visit STP"
          fill
          priority
          className="object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/50 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 md:px-8">
          <Button asChild variant="ghost" size="sm" className="mb-4 text-background/70 hover:text-background -ml-2">
            <Link href="/"><ArrowLeft className="mr-1 h-4 w-4" />Voltar ao início</Link>
          </Button>
          <h1 className="font-serif text-4xl text-background md:text-6xl">
            Galeria <em className="not-italic text-accent">&amp; Histórias</em>
          </h1>
          <p className="mt-3 max-w-xl text-base text-background/70">
            Imagens autênticas de São Tomé e Príncipe — praias, floresta, cultura e pessoas que tornam estas ilhas únicas.
          </p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="sticky top-16 z-30 bg-background/90 backdrop-blur border-b border-border">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="flex gap-2 overflow-x-auto py-3 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition",
                  active === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-16">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[220px]">
          {filtered.map((photo) => (
            <div
              key={photo.src}
              className={cn("group relative overflow-hidden rounded-xl cursor-pointer", photo.span ?? "")}
              onClick={() => setLightbox(photo)}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 flex flex-col justify-between p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex justify-end">
                  <span className="rounded-full bg-background/20 backdrop-blur-md p-1.5">
                    <ZoomIn className="h-4 w-4 text-white" />
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-accent">{photo.category}</p>
                  <p className="font-serif text-sm text-white leading-tight">{photo.title}</p>
                  <p className="flex items-center gap-1 text-[10px] text-white/70 mt-0.5">
                    <MapPin className="h-2.5 w-2.5" />{photo.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="text-muted-foreground">Nenhuma fotografia nesta categoria ainda.</p>
          </div>
        )}
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/95 backdrop-blur-xl p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-background/10 p-2 text-background hover:bg-background/20"
            onClick={() => setLightbox(null)}
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video w-full">
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                className="object-cover"
                sizes="90vw"
              />
            </div>
            <div className="bg-foreground px-5 py-4">
              <div className="flex items-center gap-2 mb-1">
                <Tag className="h-3.5 w-3.5 text-accent" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-accent">{lightbox.category}</span>
              </div>
              <h3 className="font-serif text-xl text-background">{lightbox.title}</h3>
              <p className="flex items-center gap-1 text-sm text-background/60 mt-1">
                <MapPin className="h-3.5 w-3.5" />{lightbox.location}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
