"use client"

import { useLanguage } from "@/components/language-provider"

export function StatsBar() {
  const { t } = useLanguage()
  const stats = [
    { num: "2", label: t("stats.islands") },
    { num: "30+", label: t("stats.beaches") },
    { num: "150+", label: t("stats.species") },
    { num: "100%", label: t("stats.unesco") },
  ]
  return (
    <section className="bg-primary text-primary-foreground" aria-label="Highlights">
      <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`px-4 py-7 text-center md:px-6 md:py-9 ${
              i < stats.length - 1 ? "md:border-r" : ""
            } ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b md:border-b-0" : ""} border-primary-foreground/15`}
          >
            <div className="font-serif text-4xl leading-none text-accent md:text-5xl">{s.num}</div>
            <div className="mt-2 text-[10px] font-medium uppercase tracking-[0.18em] text-primary-foreground/70 md:text-xs">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
