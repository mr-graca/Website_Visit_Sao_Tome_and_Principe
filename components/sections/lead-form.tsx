"use client"

import * as React from "react"
import Image from "next/image"
import { Send, CheckCircle2, ShieldCheck, Clock3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useLanguage } from "@/components/language-provider"

export function LeadForm() {
  const { t } = useLanguage()
  const [submitted, setSubmitted] = React.useState(false)
  const [loading, setLoading] = React.useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    // Simulate request — replace with real endpoint
    await new Promise((r) => setTimeout(r, 800))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <section id="plan" className="relative overflow-hidden bg-foreground py-20 text-background md:py-28">
      <Image
        src="/images/obo-park.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-25"
        aria-hidden
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-foreground via-foreground/95 to-primary/40" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 md:px-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-6 bg-accent" />
            {t("lead.eyebrow")}
          </span>
          <h2 className="font-serif text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl">
            {t("lead.title")}
          </h2>
          <p className="max-w-md text-base leading-relaxed text-background/75 md:text-lg">
            {t("lead.subtitle")}
          </p>

          <ul className="mt-4 flex flex-col gap-4">
            <li className="flex items-start gap-3">
              <Clock3 className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
              <div>
                <div className="font-semibold">Reply within 24 hours</div>
                <div className="text-sm text-background/65">
                  Real local trip designers — no chatbots, no automated quotes.
                </div>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
              <div>
                <div className="font-semibold">No commitment</div>
                <div className="text-sm text-background/65">
                  Get a tailored proposal first. Decide once you love it.
                </div>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
              <div>
                <div className="font-semibold">100% on the ground</div>
                <div className="text-sm text-background/65">
                  We're based in São Tomé. We see what we sell.
                </div>
              </div>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-background p-6 text-foreground shadow-2xl md:p-8">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 py-12 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <CheckCircle2 className="h-8 w-8" />
              </span>
              <h3 className="font-serif text-2xl">Obrigado! We've received your request.</h3>
              <p className="max-w-sm text-sm text-muted-foreground">
                One of our local trip designers will be in touch within 24 hours with a tailored
                proposal. Check your inbox (and spam folder, just in case).
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="name">{t("lead.name")}</Label>
                  <Input id="name" name="name" required placeholder="Your name" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="email">{t("lead.email")}</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="travelers">{t("lead.travelers")}</Label>
                  <Input
                    id="travelers"
                    name="travelers"
                    type="number"
                    min="1"
                    defaultValue={2}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="dates">{t("lead.dates")}</Label>
                  <Input id="dates" name="dates" placeholder="e.g. Sept 2026, 8 nights" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="message">{t("lead.message")}</Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Beach? Adventure? Family-friendly? Cocoa? Tell us anything that helps us craft the perfect trip."
                />
              </div>
              <Button
                type="submit"
                size="lg"
                disabled={loading}
                className="mt-2 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {loading ? "A enviar..." : (
                  <>
                    {t("lead.submit")}
                    <Send className="ml-1 h-4 w-4" />
                  </>
                )}
              </Button>
              <p className="text-center text-xs text-muted-foreground">{t("lead.privacy")}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
