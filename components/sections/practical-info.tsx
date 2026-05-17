"use client"

import { Calendar, FileCheck, Coins, Plane, ShieldCheck, Bus, Plug, Languages } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { SectionHeading } from "./section-heading"

export function PracticalInfo() {
  const { t } = useLanguage()

  const items = [
    { icon: FileCheck, title: t("practical.visa.title"),   text: t("practical.visa.text")   },
    { icon: Coins,     title: t("practical.money.title"),  text: t("practical.money.text")  },
    { icon: Calendar,  title: t("practical.time.title"),   text: t("practical.time.text")   },
    { icon: Plane,     title: t("practical.arrive.title"), text: t("practical.arrive.text") },
    { icon: Bus,       title: t("practical.around.title"), text: t("practical.around.text") },
    { icon: ShieldCheck,title: t("practical.health.title"),text: t("practical.health.text") },
    { icon: Plug,      title: t("practical.power.title"),  text: t("practical.power.text")  },
    { icon: Languages, title: t("practical.lang.title"),   text: t("practical.lang.text")   },
  ]

  return (
    <section id="plan" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          eyebrow={t("practical.eyebrow")}
          title={
            <>
              {t("practical.title.1")}
              <br />
              <em className="not-italic text-primary">{t("practical.title.2")}</em>
            </>
          }
          subtitle={t("practical.subtitle")}
          align="center"
          className="mx-auto"
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 transition hover:border-primary/40 hover:shadow-lg"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="text-base font-semibold text-foreground">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
