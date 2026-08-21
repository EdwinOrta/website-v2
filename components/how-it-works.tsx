"use client"

import { CalendarDays, Wallet, Music2 } from "lucide-react"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"

type StepTheme = "primary" | "secondary" | "accent"

const steps: {
  icon: typeof CalendarDays
  number: string
  title: string
  description: string
  theme: StepTheme
}[] = [
  {
    icon: CalendarDays,
    number: "01",
    title: "Elige tu horario",
    description:
      "Cuatro talleres por semana entre Mixcoac y Azcapotzalco: sabados, domingos y dias de semana.",
    theme: "primary",
  },
  {
    icon: Wallet,
    number: "02",
    title: "Aparta tu lugar",
    description:
      "Paga como prefieras: en Oxxo, por transferencia bancaria, con tarjeta de credito o directo en sucursal.",
    theme: "secondary",
  },
  {
    icon: Music2,
    number: "03",
    title: "Y a bailar",
    description:
      "No necesitas pareja ni experiencia previa, y no hay limite de edad. Solo trae buen animo y calzado comodo.",
    theme: "accent",
  },
]

const themes: Record<StepTheme, {
  glow: string
  ring: string
  icon: string
  number: string
  label: string
  bar: string
}> = {
  primary: {
    glow: "bg-primary/20",
    ring: "ring-primary/25",
    icon: "text-primary",
    number: "text-primary/15",
    label: "text-primary",
    bar: "bg-gradient-to-r from-primary via-accent to-secondary",
  },
  secondary: {
    glow: "bg-secondary/20",
    ring: "ring-secondary/25",
    icon: "text-secondary",
    number: "text-secondary/15",
    label: "text-secondary",
    bar: "bg-gradient-to-r from-secondary via-accent to-primary",
  },
  accent: {
    glow: "bg-accent/20",
    ring: "ring-accent/25",
    icon: "text-accent",
    number: "text-accent/15",
    label: "text-gold",
    bar: "bg-gradient-to-r from-accent via-secondary to-primary",
  },
}

export default function HowItWorks() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { containerRef: cardsRef, visibleItems } = useStaggerReveal(steps.length)

  return (
    <section
      id="como-funciona"
      className="relative scroll-mt-24 overflow-hidden bg-card py-20 md:py-28"
    >
      {/* Colored glows */}
      <div className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute top-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-secondary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-32 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-14 md:mb-16 transition-all duration-700 ease-out ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Así de fácil
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground text-balance md:text-5xl">
            Tu primer paso, en{" "}
            <span className="font-dancing text-4xl md:text-6xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              tres movimientos
            </span>
          </h2>
        </div>

        {/* Steps */}
        <div ref={cardsRef} className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => {
            const t = themes[step.theme]
            return (
              <div
                key={step.title}
                className={`group relative overflow-hidden rounded-3xl border border-foreground/10 bg-background p-8 transition-all duration-700 ease-out hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-black/10 ${
                  visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                {/* Per-card glow */}
                <div
                  className={`pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full ${t.glow} opacity-70 blur-3xl transition-opacity duration-500 group-hover:opacity-100`}
                />

                <span
                  className={`pointer-events-none absolute -top-5 right-4 select-none font-serif text-8xl font-bold ${t.number}`}
                >
                  {step.number}
                </span>

                <div className="relative">
                  <div
                    className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 ring-1 ${t.ring}`}
                  >
                    <step.icon size={26} className={t.icon} />
                  </div>
                  <p className={`mb-2 text-xs font-bold uppercase tracking-[0.2em] ${t.label}`}>
                    Paso {index + 1}
                  </p>
                  <h3 className="mb-3 text-xl font-bold text-foreground">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </div>

                {/* Bottom color bar */}
                <div className={`absolute bottom-0 left-0 h-1 w-full ${t.bar}`} />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}