"use client"

import Image from "next/image"
import Link from "next/link"
import { Instagram, Facebook, Youtube, Mail, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/components/language-provider"

export function SiteFooter() {
  const { t } = useLanguage()

  const explore = [
    { label: t("nav.destinations"), href: "#destinations" },
    { label: t("nav.experiences"), href: "#experiences" },
    { label: t("nav.itineraries"), href: "#itineraries" },
    { label: t("nav.blog"), href: "/blog" },
  ]
  const plan = [
    { label: t("nav.packages"), href: "#packages" },
    { label: t("nav.plan"), href: "#plan" },
    { label: "Visa & travel info", href: "#" },
    { label: "FAQ", href: "#" },
  ]
  const about = [
    { label: "Our team", href: "#" },
    { label: "Sustainability", href: "#" },
    { label: "Press", href: "#" },
    { label: "Contact", href: "#" },
  ]

  return (
    <footer className="bg-foreground pt-20 text-background">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr_1.5fr]">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <Link 
              href="/" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-3"
            >
              <Image
                src="/images/logo.png"
                alt="Visit STP Logo"
                width={120}
                height={60}
                className="h-12 w-auto object-contain rounded-full"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-background/65">
              {t("footer.tagline")}
            </p>
            <div className="flex items-center gap-2">
              {[Instagram, Facebook, Youtube, Mail].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-background/65 transition hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-3 gap-6">
            <FooterCol title={t("footer.explore")} items={explore} />
            <FooterCol title={t("footer.plan")} items={plan} />
            <FooterCol title={t("footer.about")} items={about} />
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              {t("footer.newsletter")}
            </h3>
            <p className="text-sm leading-relaxed text-background/70">
              {t("footer.newsletter.text")}
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2"
            >
              <Input
                type="email"
                placeholder="you@example.com"
                className="border-white/15 bg-white/10 text-background placeholder:text-background/40"
              />
              <Button
                type="submit"
                size="icon"
                className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
                aria-label={t("footer.subscribe")}
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 py-8 text-xs text-background/50 md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} Visit São Tomé e Príncipe · {t("footer.rights")}</span>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="#" className="hover:text-accent">Privacy</Link>
            <Link href="#" className="hover:text-accent">Terms</Link>
            <Link href="#" className="hover:text-accent">Cookies</Link>
            <Link href="#" className="hover:text-accent">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-background/55">
        {title}
      </h3>
      <ul className="flex flex-col gap-2.5">
        {items.map((i) => (
          <li key={i.label}>
            <Link
              href={i.href}
              className="text-sm text-background/85 transition hover:text-accent"
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
