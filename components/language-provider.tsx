"use client"

import * as React from "react"
import { type Locale, t as translate } from "@/lib/i18n"

type Ctx = {
  locale: Locale
  setLocale: (l: Locale) => void
  t: (key: string) => string
}

const LanguageContext = React.createContext<Ctx | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>("en")

  React.useEffect(() => {
    const saved = (typeof window !== "undefined" && (localStorage.getItem("locale") as Locale)) || null
    if (saved && ["en", "pt", "fr"].includes(saved)) {
      setLocaleState(saved)
    } else if (typeof navigator !== "undefined") {
      const lang = navigator.language.toLowerCase()
      if (lang.startsWith("pt")) setLocaleState("pt")
      else if (lang.startsWith("fr")) setLocaleState("fr")
    }
  }, [])

  const setLocale = React.useCallback((l: Locale) => {
    setLocaleState(l)
    if (typeof window !== "undefined") localStorage.setItem("locale", l)
    if (typeof document !== "undefined") {
      document.documentElement.lang = l === "pt" ? "pt-PT" : l
    }
  }, [])

  const value = React.useMemo<Ctx>(
    () => ({
      locale,
      setLocale,
      t: (key: string) => translate(locale, key),
    }),
    [locale, setLocale],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = React.useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider")
  return ctx
}
