"use client"

import { MapPin, Calendar, MessageCircle } from "lucide-react"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"

const courses = [
  {
    day: "Sábados",
    schedule: "12:00 PM – 2:00 PM",
    location: "Mixcoac",
    startDate: "29 ago 2026",
    individual: 1300,
    pair: 2200,
  },
  {
    day: "Domingos",
    schedule: "11:00 AM – 1:00 PM",
    location: "Mixcoac",
    startDate: "30 ago 2026",
    individual: 1300,
    pair: 2200,
  },
  {
    day: "Lunes y Miércoles",
    schedule: "8:00 PM – 9:30 PM",
    location: "Mixcoac",
    startDate: "31 ago 2026",
    individual: 1300,
    pair: 2200,
  },
  {
    day: "Martes y Jueves",
    schedule: "8:00 PM – 9:30 PM",
    location: "Mixcoac y Azcapotzalco",
    startDate: "01 sep 2026",
    individual: 1300,
    pair: 2200,
  },
]

function formatCurrency(value: number) {
  return `$${value.toLocaleString("es-MX")}`
}

export default function PricingSection() {
  const { ref: asideRef, isVisible: asideVisible } = useScrollReveal()
  const { containerRef: listRef, visibleItems } = useStaggerReveal(courses.length, {
    threshold: 0.1,
  })

  return (
    <section id="precios" className="relative scroll-mt-24 overflow-hidden bg-background py-20 md:py-28">
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -top-24 -right-32 h-96 w-96 rounded-full bg-secondary/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Columna informativa */}
          <div
            ref={asideRef}
            className={`transition-all duration-700 ease-out lg:sticky lg:top-24 lg:col-span-4 lg:self-start ${
              asideVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">
              Cartelera · Agosto — Septiembre
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground text-balance md:text-5xl">
              Elige tu{" "}
              <span className="font-dancing text-4xl md:text-6xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                función
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Talleres de 5 semanas para principiantes, solo o en pareja.
            </p>

            <a
              href="https://wa.me/525579388566"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
            >
              <MessageCircle size={16} />
              ¿No sabes cuál elegir? Pregunta
            </a>
          </div>

          {/* Cartelera de horarios */}
          <div ref={listRef} className="flex flex-col gap-4 lg:col-span-8">
            {courses.map((course, index) => (
              <div
                key={course.day}
                className={`group relative overflow-hidden rounded-2xl border border-foreground/10 bg-card p-6 transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 md:p-7 ${
                  visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary via-accent to-secondary transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex flex-col gap-6 md:flex-row md:items-center">
                  <div className="shrink-0 md:w-52">
                    <p className="font-dancing text-3xl leading-tight text-foreground md:text-4xl">
                      {course.day}
                    </p>
                    <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                      {course.schedule}
                    </p>
                  </div>

                  <div className="hidden h-16 border-l-2 border-dashed border-foreground/15 md:block" />

                  <div className="flex flex-1 flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <MapPin size={15} className="shrink-0 text-primary" />
                      {course.location}
                    </span>
                    <span className="flex items-center gap-2">
                      <Calendar size={15} className="shrink-0 text-primary" />
                      Inicia <span className="font-semibold text-foreground">{course.startDate}</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-foreground/15 pt-5 md:border-l-2 md:border-t-0 md:pl-6 md:pt-0">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-baseline justify-end gap-2">
                        <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                          Individual
                        </span>
                        <span className="font-serif text-lg font-bold text-primary">
                          {formatCurrency(course.individual)}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-end gap-2">
                        <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                          En pareja
                        </span>
                        <span className="font-serif text-lg font-bold text-secondary">
                          {formatCurrency(course.pair)}
                        </span>
                      </div>
                    </div>
                    <a
                      href="https://wa.me/525579388566"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-primary/25 transition-all hover:brightness-110"
                    >
                      <MessageCircle size={14} />
                      Reservar
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-lg text-center text-sm leading-relaxed text-muted-foreground">
          Todos los precios son en MXN. Puedes apartar tu lugar pagando en Oxxo, realizando una
          transferencia bancaria, con tarjetas de credito o pagando directo en nuestra sucursal.
        </p>
      </div>
    </section>
  )
}