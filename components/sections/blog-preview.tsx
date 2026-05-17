"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import { SectionHeading } from "./section-heading"
import { blogPosts } from "@/lib/blog"

export function BlogPreview() {
  const { t } = useLanguage()
  const featured = blogPosts[0]
  const others = blogPosts.slice(1, 4)

  return (
    <section id="blog" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={t("blog.eyebrow")}
            title={
              <>
                {t("blog.title.1")}
                <br />
                <em className="not-italic text-primary">{t("blog.title.2")}</em>
              </>
            }
          />
          <Button asChild variant="outline" className="rounded-full border-foreground/20">
            <Link href="/blog">
              {t("blog.viewAll")} <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Featured */}
          <Link
            href={`/blog/${featured.slug}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-border transition hover:shadow-xl"
          >
            <div className="relative aspect-[4/3] overflow-hidden md:aspect-[5/3]">
              <Image
                src={featured.cover || "/placeholder.svg"}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-destructive px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-destructive-foreground">
                Featured
              </span>
            </div>
            <div className="flex flex-col gap-3 p-6 md:p-8">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <span className="text-primary">{featured.category}</span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {featured.readTime}
                </span>
                <span>·</span>
                <span>{featured.date}</span>
              </div>
              <h3 className="font-serif text-2xl leading-tight text-foreground md:text-3xl">
                {featured.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                {featured.excerpt}
              </p>
              <div className="mt-2 flex items-center gap-1 text-sm font-semibold text-primary">
                {t("blog.read")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>

          {/* Others */}
          <div className="flex flex-col gap-4">
            {others.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex gap-4 overflow-hidden rounded-2xl bg-card p-3 ring-1 ring-border transition hover:shadow-lg"
              >
                <div className="relative aspect-square w-28 flex-shrink-0 overflow-hidden rounded-xl sm:w-36">
                  <Image
                    src={post.cover || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    sizes="150px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center gap-2 py-2 pr-2">
                  <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-primary">
                    {post.category}
                    <span className="text-muted-foreground">· {post.readTime}</span>
                  </div>
                  <h3 className="font-serif text-base leading-snug text-foreground md:text-lg">
                    {post.title}
                  </h3>
                  <p className="line-clamp-2 text-xs text-muted-foreground md:text-sm">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
