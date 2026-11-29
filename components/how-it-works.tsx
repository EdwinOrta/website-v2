"use client"

import { MessageCircle } from "lucide-react"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"

type StepTheme = "primary" | "secondary" | "accent"

const steps: {
  title: string
  description: string
  theme: StepTheme
}[] = [
  {
    title: "Elige tu horario",
    description:
      "Clases durante toda la semana en Mixcoac: lunes, miércoles, martes, jueves, sábados y domingos.",
    theme: "primary",
  },
  {
    title: "Aparta tu lugar",
    description:
      "Paga como prefieras: en Oxxo, por transferencia bancaria, con tarjeta de crédito o directo en sucursal.",
    theme: "secondary",
  },
  {
    title: "Y a bailar",
    description:
      "No necesitas pareja ni experiencia previa, y no hay límite de edad. Solo trae buen ánimo y calzado cómodo.",
    theme: "accent",
  },
]

const themes: Record<StepTheme, { marker: string; label: string }> = {
  primary: {
    marker: "border-primary text-primary",
    label: "text-primary",
  },
  secondary: {
    marker: "border-secondary text-secondary",
    label: "text-secondary",
  },
  accent: {
    marker: "border-accent text-gold",
    label: "text-gold",
  },
}

export default function HowItWorks() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { containerRef: stepsRef, visibleItems } = useStaggerReveal(steps.length)

  return (
    <section
      id="como-funciona"
      className="relative scroll-mt-24 overflow-hidden bg-card py-20 md:py-28"
    >
      <div className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 lg:grid-cols-12 lg:gap-20">
        {/* Columna narrativa */}
        <div
          ref={headerRef}
          className={`transition-all duration-700 ease-out lg:col-span-5 ${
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
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
            Sin audiciones, sin nivel mínimo y sin pareja. Llegas, conoces gente y sales bailando.
          </p>
          <a
            href="https://wa.me/525579388566"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
          >
            <MessageCircle size={16} />
            Pregunta por WhatsApp
          </a>
        </div>

        {/* Linea de pasos */}
        <div ref={stepsRef} className="lg:col-span-7">
          {steps.map((step, index) => {
            const t = themes[step.theme]
            const isLast = index === steps.length - 1
            return (
              <div
                key={step.title}
                className={`flex gap-6 transition-all duration-700 ease-out md:gap-8 ${
                  visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <div className="flex flex-col items-center">
                  <span
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 bg-card font-serif text-2xl font-bold md:h-16 md:w-16 md:text-3xl ${t.marker}`}
                  >
                    {index + 1}
                  </span>
                  {!isLast && (
                    <span className="my-2 w-0 flex-1 border-l-2 border-dashed border-foreground/20" />
                  )}
                </div>
                <div className={isLast ? "pb-2" : "pb-10"}>
                  <p className={`text-xs font-bold uppercase tracking-[0.2em] ${t.label}`}>
                    Paso {index + 1}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-foreground md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
          <div className="flex items-center gap-3 pl-20 md:pl-24">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            <span className="font-dancing text-3xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              y a la rumba!
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}