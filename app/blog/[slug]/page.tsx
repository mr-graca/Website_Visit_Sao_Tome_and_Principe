import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Clock, Calendar, ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { blogPosts, getPost } from "@/lib/blog"

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return { title: "Story not found" }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.cover, width: 1200, height: 630, alt: post.title }],
      publishedTime: post.date,
      authors: [post.author.name],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.cover],
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    image: [post.cover],
    datePublished: post.date,
    author: { "@type": "Person", name: post.author.name },
    publisher: {
      "@type": "Organization",
      name: "Visit STP",
    },
    description: post.excerpt,
  }

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <SiteHeader />
      <main className="bg-background">
        {/* Hero */}
        <article>
          <header className="relative">
            <div className="relative aspect-[4/3] w-full md:aspect-[2.4/1]">
              <Image
                src={post.cover || "/placeholder.svg"}
                alt={post.title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-transparent to-foreground/95" />
            </div>
            <div className="relative mx-auto -mt-32 max-w-4xl px-4 pb-10 md:-mt-40 md:px-8">
              <div className="rounded-2xl bg-background p-8 shadow-xl ring-1 ring-border md:p-12">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-primary"
                >
                  <ArrowLeft className="h-3 w-3" />
                  Back to journal
                </Link>
                <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>
                <h1 className="mt-5 font-serif text-3xl leading-tight tracking-tight md:text-5xl">
                  {post.title}
                </h1>
                <p className="mt-4 text-base text-muted-foreground md:text-lg">{post.excerpt}</p>
                <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-serif">
                    {post.author.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{post.author.name}</div>
                    <div className="text-xs text-muted-foreground">{post.author.role}</div>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-3xl px-4 py-10 md:px-8 md:py-16">
            <div className="flex flex-col gap-6 text-base leading-relaxed text-foreground/85 md:text-lg md:leading-[1.7]">
              {post.content.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-12 rounded-2xl bg-secondary p-8 text-center">
              <h3 className="font-serif text-2xl">Want to live the story?</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Our local team turns articles into journeys. Get a custom proposal in 24h.
              </p>
              <Button
                asChild
                className="mt-5 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                <Link href="/#plan">
                  Plan my trip <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </article>

        {/* Related */}
        <section className="bg-secondary py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <h2 className="font-serif text-3xl md:text-4xl">More stories</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((post) => (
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
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                      {post.category}
                    </span>
                    <h3 className="font-serif text-lg">{post.title}</h3>
                    <p className="line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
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
