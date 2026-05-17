import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Clock, ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { blogPosts } from "@/lib/blog"

export const metadata: Metadata = {
  title: "Stories & Travel Guides — São Tomé e Príncipe",
  description:
    "Travel guides, itineraries, food and culture stories from São Tomé and Príncipe — written by people who live and travel here.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Stories & Travel Guides — São Tomé e Príncipe",
    description:
      "Travel guides, itineraries, food and culture stories from São Tomé and Príncipe.",
    images: ["/blog/best-time.jpg"],
  },
}

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Visit STP Stories",
  description: "Travel guides and stories from São Tomé e Príncipe.",
  blogPost: blogPosts.map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    image: p.cover,
    datePublished: p.date,
    author: { "@type": "Person", name: p.author.name },
    description: p.excerpt,
  })),
}

export default function BlogPage() {
  const [featured, ...others] = blogPosts

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <SiteHeader />
      <main className="bg-background">
        {/* Header */}
        <section className="relative overflow-hidden bg-foreground pb-16 pt-32 text-background md:pb-20 md:pt-40">
          <div
            aria-hidden
            className="absolute -left-20 top-1/4 h-[300px] w-[300px] rounded-full bg-primary/40 blur-[100px]"
          />
          <div className="relative mx-auto max-w-7xl px-4 md:px-8">
            <span className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-6 bg-accent" />
              Journal
            </span>
            <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl">
              Stories <em className="not-italic text-accent">from</em> the islands
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-background/75 md:text-lg">
              Travel guides, food rituals, plantation tales and slow itineraries — written by people
              who live and travel São Tomé e Príncipe daily.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            {/* Featured */}
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid gap-8 overflow-hidden rounded-2xl bg-card p-3 ring-1 ring-border transition hover:shadow-xl md:grid-cols-2 md:p-0"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl md:rounded-none">
                <Image
                  src={featured.cover || "/placeholder.svg"}
                  alt={featured.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-destructive px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-destructive-foreground">
                  Featured
                </span>
              </div>
              <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
                <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  <span className="text-primary">{featured.category}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {featured.readTime}
                  </span>
                </div>
                <h2 className="font-serif text-3xl leading-tight md:text-4xl">{featured.title}</h2>
                <p className="text-muted-foreground">{featured.excerpt}</p>
                <div className="mt-2 flex items-center gap-1 text-sm font-semibold text-primary">
                  Read article
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>

            {/* Grid */}
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {others.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-border transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[5/4] overflow-hidden">
                    <Image
                      src={post.cover || "/placeholder.svg"}
                      alt={post.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-primary">
                      {post.category}
                      <span className="text-muted-foreground">· {post.readTime}</span>
                    </div>
                    <h3 className="font-serif text-xl leading-snug text-foreground">{post.title}</h3>
                    <p className="line-clamp-3 text-sm text-muted-foreground">{post.excerpt}</p>
                    <div className="mt-auto flex items-center gap-1 pt-3 text-xs font-semibold uppercase tracking-wider text-primary">
                      Read article
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
