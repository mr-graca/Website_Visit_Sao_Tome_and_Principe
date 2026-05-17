"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import { LOCALES, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const navItems = [
  { key: "nav.destinations", href: "/#destinations" },
  { key: "nav.experiences",  href: "/#experiences"  },
  { key: "nav.packages",     href: "/#packages"     },
  { key: "nav.plan",         href: "/#plan"         },
  { key: "nav.blog",         href: "/blog"          },
  { key: "nav.gallery",      href: "/gallery"       },
]

export function SiteHeader() {
  const { t, locale, setLocale } = useLanguage()
  const [scrolled, setScrolled]   = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [langOpen, setLangOpen]   = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // close lang dropdown on outside click
  React.useEffect(() => {
    if (!langOpen) return
    const handler = () => setLangOpen(false)
    document.addEventListener("click", handler)
    return () => document.removeEventListener("click", handler)
  }, [langOpen])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-foreground/90 backdrop-blur-xl border-b border-white/10 shadow-lg"
          : "bg-gradient-to-b from-foreground/50 to-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-8">

        {/* ── Logo ── */}
        <Link href="/" aria-label="Visit STP — Início" className="flex items-center gap-2 shrink-0">
          <Image
            src="/images/logo.png"
            alt="Visit STP Logo"
            width={120}
            height={60}
            className="h-12 w-auto object-contain rounded-full"
            priority
          />
        </Link>

        {/* ── Desktop nav ── */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Principal">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="rounded-full px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-background/80 transition hover:bg-white/10 hover:text-background"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        {/* ── Right side ── */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Lang picker */}
          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setLangOpen((o) => !o) }}
              className="flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-background/90 transition hover:border-white/40 hover:bg-white/10"
            >
              {locale.toUpperCase()}
              <ChevronDown className="h-3 w-3" />
            </button>
            {langOpen && (
              <div
                className="absolute right-0 mt-2 w-32 overflow-hidden rounded-xl border border-white/10 bg-foreground/95 backdrop-blur-xl shadow-xl"
                onClick={(e) => e.stopPropagation()}
              >
                {LOCALES.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => { setLocale(l.code as Locale); setLangOpen(false) }}
                    className={cn(
                      "flex w-full items-center justify-between px-4 py-2.5 text-xs font-medium text-background/80 transition hover:bg-white/10",
                      locale === l.code && "text-accent",
                    )}
                  >
                    <span>{l.label}</span>
                    <span className="text-sm">{l.flag}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Button
            asChild
            size="sm"
            className="hidden rounded-full bg-destructive px-5 text-sm font-semibold text-destructive-foreground hover:bg-destructive/90 md:inline-flex"
          >
            <Link href="/#plan">{t("nav.bookNow")}</Link>
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-md p-2 text-background lg:hidden"
            aria-label="Abrir menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/80 backdrop-blur-md" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-foreground text-background shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 p-5">
              <Image src="/images/logo.png" alt="Visit STP" width={100} height={50} className="h-10 w-auto rounded-full" />
              <button type="button" onClick={() => setMobileOpen(false)} className="rounded-md p-2 hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-4">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3.5 text-sm font-semibold uppercase tracking-wider text-background/85 hover:bg-white/10 transition"
                >
                  {t(item.key)}
                </Link>
              ))}
              <div className="mt-4 flex items-center gap-2 border-t border-white/10 px-4 pt-4">
                {LOCALES.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLocale(l.code as Locale)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-xs font-bold tracking-wider transition",
                      locale === l.code
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-white/20 text-background/70 hover:border-white/40",
                    )}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </nav>
            <div className="border-t border-white/10 p-4">
              <Button asChild className="w-full rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90">
                <Link href="/#plan" onClick={() => setMobileOpen(false)}>{t("nav.bookNow")}</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
