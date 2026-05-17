import { cn } from "@/lib/utils"

type Props = {
  eyebrow: string
  title: React.ReactNode
  subtitle?: string
  align?: "left" | "center"
  inverse?: boolean
  className?: string
}

export function SectionHeading({ eyebrow, title, subtitle, align = "left", inverse, className }: Props) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em]",
          inverse ? "text-accent" : "text-primary",
        )}
      >
        <span className={cn("h-px w-6", inverse ? "bg-accent" : "bg-primary")} />
        {eyebrow}
        <span className={cn("h-px w-6", inverse ? "bg-accent" : "bg-primary")} />
      </span>
      <h2
        className={cn(
          "font-serif text-3xl leading-[1.05] tracking-tight text-balance md:text-5xl",
          inverse ? "text-background" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed text-pretty md:text-lg",
            inverse ? "text-background/70" : "text-muted-foreground",
            align === "center" && "mx-auto",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
