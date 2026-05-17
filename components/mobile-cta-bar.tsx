"use client"

import * as React from "react"
import Link from "next/link"
import { Calendar, Compass } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function MobileCtaBar() {
  const { t } = useLanguage()
  const [show, setShow] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <div className="mx-3 mb-3 flex items-center gap-2 rounded-full border border-border bg-foreground/95 p-1.5 shadow-2xl backdrop-blur-xl">
        <Link
          href="#plan"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-destructive px-4 py-3 text-sm font-semibold text-destructive-foreground"
        >
          <Calendar className="h-4 w-4" />
          {t("nav.bookNow")}
        </Link>
        <Link
          href="#destinations"
          className="flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-background"
        >
          <Compass className="h-4 w-4" />
          {t("nav.destinations")}
        </Link>
      </div>
    </div>
  )
}
