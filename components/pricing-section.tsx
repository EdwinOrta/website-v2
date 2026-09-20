"use client"

import { Calendar, MapPin, MessageCircle, Sparkles } from "lucide-react"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"
import { PROMO_DISCOUNT, isPromoActive } from "@/lib/promo"

interface PriceTier {
  label: string
  value: number
  accent?: boolean
}

interface ScheduleRow {
  days: string
  time: string
  location?: string
  startDate?: string
  prices: PriceTier[]
}

interface Program {
  id: string
  isNew?: boolean
  location?: string
  title: string
  subtitle: string
  description: string
  priceLabel: string
  rows: ScheduleRow[]
}

const TALLER_PRICES: PriceTier[] = [
  { label: "Individual", value: 1300 },
  { label: "En pareja", value: 2200 },
]

const programs: Program[] = [
  {
    id: "talleres",
    title: "Talleres de 5 Semanas",
    subtitle: "Solo o en pareja",
    description:
      "Talleres de 5 semanas para principiantes, solo o en pareja. Cuatro horarios para que elijas el que mejor te quede.",
    priceLabel: "Por taller",
    rows: [
      {
        days: "Sábados",
        time: "12:00 PM – 2:00 PM",
        location: "Mixcoac",
        startDate: "03 oct 2026",
        prices: TALLER_PRICES,
      },
      {
        days: "Domingos",
        time: "11:00 AM – 1:00 PM",
        location: "Mixcoac",
        startDate: "04 oct 2026",
        prices: TALLER_PRICES,
      },
      {
        days: "Lunes y Miércoles",
        time: "8:00 PM – 9:30 PM",
        location: "Mixcoac",
        startDate: "05 oct 2026",
        prices: TALLER_PRICES,
      },
      {
        days: "Martes y Jueves",
        time: "8:00 PM – 9:30 PM",
        location: "Mixcoac y Azcapotzalco",
        startDate: "06 oct 2026",
        prices: TALLER_PRICES,
      },
    ],
  },
  {
    id: "principiantes",
    isNew: true,
    location: "Mixcoac",
    title: "Solo Principiantes",
    subtitle: "Desde CERO",
    description:
      "Empieza desde cero, sin experiencia previa. Grupos pensados para que des tus primeros pasos con confianza y disfrutes el proceso.",
    priceLabel: "Costo mensual",
    rows: [
      {
        days: "Lunes y Miércoles",
        time: "7:00 PM – 8:00 PM",
        prices: [
          { label: "Individual", value: 1100 },
          { label: "Dos personas", value: 2000 },
        ],
      },
      {
        days: "Sábados",
        time: "12:00 PM – 1:30 PM",
        prices: [
          { label: "Individual", value: 1000 },
          { label: "Dos personas", value: 1800 },
        ],
      },
      {
        days: "Domingos",
        time: "12:30 PM – 2:00 PM",
        prices: [
          { label: "Individual", value: 1000 },
          { label: "Dos personas", value: 1800 },
        ],
      },
    ],
  },
  {
    id: "cubana",
    isNew: true,
    location: "Mixcoac",
    title: "Salsa Cubana en Pareja ''OTRO NIVEL''",
    subtitle: "Otro Nivel",
    description:
      "Lleva a tu pareja (amig@, herman@, espos@, etc) y mejora lo aprendido, a través del entendimiento musical, y sus diferentes géneros.",
    priceLabel: "Costo mensual",
    rows: [
      {
        days: "Lunes y Miércoles",
        time: "7:00 PM – 8:00 PM",
        prices: [{ label: "Pareja", value: 2800, accent: true }],
      },
      {
        days: "Lunes y Miércoles",
        time: "9:30 PM – 10:30 PM",
        prices: [{ label: "Pareja", value: 2800, accent: true }],
      },
      {
        days: "Viernes",
        time: "7:00 PM – 8:00 PM",
        prices: [{ label: "Pareja", value: 2400, accent: true }],
      },
      {
        days: "Domingos",
        time: "1:00 PM – 2:00 PM",
        prices: [{ label: "Pareja", value: 2400, accent: true }],
      },
    ],
  },
]

function formatCurrency(value: number) {
  return `$${value.toLocaleString("es-MX")}`
}

export default function PricingSection() {
  const { ref: asideRef, isVisible: asideVisible } = useScrollReveal()
  const { containerRef: listRef, visibleItems } = useStaggerReveal(programs.length, {
    threshold: 0.1,
  })
  const promoOn = isPromoActive()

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
              Horarios y costos
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground text-balance md:text-5xl">
              Elige el horario de tu  {" "}
              <span className="font-dancing text-4xl md:text-6xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                preferencia
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Talleres mensuales, con clases súper dinámicas, divertidas y una metodología que no falla. 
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
          <div ref={listRef} className="flex flex-col gap-8 lg:col-span-8">
            {programs.map((program, index) => (
              <div
                key={program.id}
                className={`group relative overflow-hidden rounded-3xl border border-foreground/10 bg-card/60 p-6 shadow-xl shadow-black/5 backdrop-blur-sm transition-all duration-700 ease-out md:p-8 ${
                  visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary via-accent to-secondary transition-transform duration-500 group-hover:scale-x-100" />

                {/* Encabezado del programa */}
                <div className="border-b border-dashed border-foreground/15 pb-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-dancing text-3xl leading-tight text-foreground md:text-4xl">
                      {program.title}
                    </h3>
                    {program.isNew && (
                      <span className="inline-flex animate-pulse items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-white shadow-lg shadow-accent/40">
                        <Sparkles size={13} />
                        ¡Nuevos horarios!
                      </span>
                    )}
                    {program.location && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-secondary ring-1 ring-secondary/30">
                        <MapPin size={13} />
                        Solo en {program.location}
                      </span>
                    )}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                      {program.subtitle}
                    </p>
                    <span className="text-foreground/25">•</span>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {program.priceLabel}
                    </p>
                    {promoOn && (
                      <span className="inline-flex items-center rounded-full bg-[hsl(45,90%,55%,0.25)] px-2 py-0.5 text-[10px] font-bold tracking-wide text-[hsl(35,90%,32%)]">
                        50% DESC
                      </span>
                    )}
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {program.description}
                  </p>
                </div>

                {/* Cartelera: una fila por día */}
                <div className="divide-y divide-dashed divide-foreground/10">
                  {program.rows.map((row) => (
                    <div
                      key={`${row.days} ${row.time}`}
                      className="flex flex-col gap-2 py-4 md:flex-row md:items-center md:gap-6"
                    >
                      <div className="shrink-0 md:w-56">
                        <p className="font-dancing text-2xl leading-none text-foreground">
                          {row.days}
                        </p>
                      </div>
                      <div className="shrink-0 md:w-52">
                        <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">
                          {row.time}
                        </p>
                        {(row.location || row.startDate) && (
                          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-muted-foreground">
                            {row.location && (
                              <span className="flex items-center gap-1">
                                <MapPin size={11} className="shrink-0 text-primary" />
                                {row.location}
                              </span>
                            )}
                            {row.startDate && (
                              <span className="flex items-center gap-1">
                                <Calendar size={11} className="shrink-0 text-primary" />
                                Inicia{" "}
                                <span className="font-semibold text-foreground">
                                  {row.startDate}
                                </span>
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col gap-1 md:items-end">
                        {row.prices.map((price) => (
                          <div key={price.label} className="flex items-baseline gap-2">
                            <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                              {price.label}
                            </span>
                            {promoOn && (
                              <span className="text-xs font-semibold text-muted-foreground line-through opacity-60">
                                {formatCurrency(price.value)}
                              </span>
                            )}
                            <span
                              className={`font-serif text-lg font-bold ${
                                price.accent ? "text-secondary" : "text-primary"
                              }`}
                            >
                              {formatCurrency(
                                promoOn
                                  ? Math.round(price.value * (1 - PROMO_DISCOUNT))
                                  : price.value
                              )}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA único del programa */}
                <div className="flex flex-col gap-3 border-t border-dashed border-foreground/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    ¿Tienes dudas? Escríbenos y te ayudamos a apartar tu lugar.
                  </p>
                  <a
                    href="https://wa.me/525579388566"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-primary/25 transition-all hover:brightness-110"
                  >
                    <MessageCircle size={14} />
                    Reservar
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-lg text-center text-sm leading-relaxed text-muted-foreground">
          Los talleres tienen costo por curso y los planes son mensuales. Todos los precios son
          en MXN.{" "}
          {promoOn && (
            <span className="font-semibold text-foreground">
              El 50% de descuento es válido hasta el 30 de septiembre del 2026.
            </span>
          )}{" "}
          Puedes apartar tu lugar pagando en Oxxo, realizando una transferencia bancaria, con
          tarjetas de crédito o pagando directo en nuestra sucursal.
        </p>
      </div>
    </section>
  )
}