"use client"

import { useState } from "react"
import { Calendar, CreditCard, MapPin, MessageCircle, Sparkles } from "lucide-react"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"
import { PROMO_DISCOUNT, isPromoActive } from "@/lib/promo"
import PaymentForm from "@/components/payment-form"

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
  /** Identificador para compra en línea. Debe coincidir con CATALOG en functions/index.ts */
  productId?: string
  prices: PriceTier[]
  /** Sucursal de la fila: "Mixcoac". */
  branch?: string
  /** Subgrupo dentro de una tarjeta (ej. día de la semana: "Lunes y Miércoles"). */
  group?: string
  /** Etiqueta de precio del subgrupo (ej. "Costo mensual"). */
  groupPriceLabel?: string
}

interface Program {
  id: string
  isNew?: boolean
  location?: string
  /** Si es true, la promo del 30% no aplica a este programa (ej. plan en pareja). */
  noPromo?: boolean
  /** Si es true, la tarjeta se oculta en la cartelera (programa pausado, sin borrar datos). */
  hidden?: boolean
  title: string
  subtitle: string
  description: string
  priceLabel: string
  rows: ScheduleRow[]
}

const TALLER_PRICES: PriceTier[] = [
  { label: "Individual", value: 1400 },
  { label: "En pareja", value: 2400 },
]

const programs: Program[] = [
  {
    id: "talleres",
    isNew: true,
    title: "Talleres para Principiantes",
    subtitle: "Desde cero, solo o en pareja",
    description:
      "Empieza desde cero, sin experiencia previa. Planes mensuales con clases súper dinámicas, solo o en pareja, en Mixcoac: elige el horario que mejor te quede.",
    priceLabel: "Costo mensual",
    rows: [
      // Mixcoac (ordenados por fecha de inicio: de la más cercana a la más lejana)
      {
        days: "Sábados",
        time: "12:00 PM – 1:30 PM",
        branch: "Mixcoac",
        startDate: "14 nov 2026",
        productId: "prin-sabados",
        prices: [
          { label: "Individual", value: 1200 },
          { label: "Dos personas", value: 2200 },
        ],
        group: "Sábados",
        groupPriceLabel: "Costo mensual",
      },
      {
        days: "Domingos",
        time: "11:00 AM – 12:30 PM",
        branch: "Mixcoac",
        startDate: "15 nov 2026",
        productId: "tall-domingos",
        prices: [
          { label: "Individual", value: 1200 },
          { label: "Dos personas", value: 2200 },
        ],
        group: "Domingos",
        groupPriceLabel: "Costo mensual",
      },

      {
        days: "Lunes y Miércoles",
        time: "8:00 PM – 9:30 PM",
        branch: "Mixcoac",
        startDate: "16 nov 2026",
        productId: "tall-lunes",
        prices: TALLER_PRICES,
        group: "Lunes y Miércoles",
        groupPriceLabel: "Costo mensual",
      },
      {
        days: "Martes y Jueves",
        time: "8:00 PM – 9:30 PM",
        branch: "Mixcoac",
        startDate: "17 nov 2026",
        productId: "tall-martes",
        prices: TALLER_PRICES,
        group: "Martes y Jueves",
        groupPriceLabel: "Costo mensual",
      },
      // Azcapotzalco
      {
        days: "Martes y Jueves",
        time: "8:00 PM – 9:30 PM",
        branch: "Azcapotzalco",
        productId: "azca-martes8",
        prices: TALLER_PRICES,
        group: "Martes y Jueves",
        groupPriceLabel: "Costo mensual",
      },
    ],
  },
  {
    id: "fiestas",
    isNew: true,
    title: "Baile para Fiestas",
    subtitle: "Lunes y Miércoles",
    description:
      "Aprende a bailar en fiestas: pasos, giros y musicalidad para moverte entre la gente, solo o en pareja, en Mixcoac.",
    priceLabel: "Costo mensual",
    rows: [
      {
        days: "Lunes y Miércoles",
        time: "7:00 PM – 8:00 PM",
        branch: "Mixcoac",
        productId: "fiestas-lunes",
        prices: [
          { label: "Individual", value: 1300 },
          { label: "En pareja", value: 2200 },
        ],
        group: "Lunes y Miércoles",
        groupPriceLabel: "Costo mensual",
      },
    ],
  },
  {
    id: "cubana",
    isNew: true,
    location: "Mixcoac",
    noPromo: true,
    hidden: true,
    title: "Salsa Cubana en Pareja ''OTRO NIVEL''",
    subtitle: "Otro Nivel",
    description:
      "Lleva a tu pareja (amig@, herman@, espos@, etc) y mejora lo aprendido, a través del entendimiento musical, y sus diferentes géneros.",
    priceLabel: "Costo mensual",
    rows: [
      {
        days: "Lunes y Miércoles",
        time: "7:00 PM – 8:00 PM",
        branch: "Mixcoac",
        productId: "cub-lunes7",
        prices: [{ label: "Pareja", value: 1400, accent: true }],
        group: "Lunes y Miércoles",
        groupPriceLabel: "Costo mensual",
      },
      {
        days: "Lunes y Miércoles",
        time: "9:30 PM – 10:30 PM",
        branch: "Mixcoac",
        productId: "cub-lunes9",
        prices: [{ label: "Pareja", value: 1400, accent: true }],
        group: "Lunes y Miércoles",
        groupPriceLabel: "Costo mensual",
      },
      {
        days: "Viernes",
        time: "7:00 PM – 8:00 PM",
        branch: "Mixcoac",
        productId: "cub-viernes",
        prices: [{ label: "Pareja", value: 1200, accent: true }],
        group: "Viernes",
        groupPriceLabel: "Costo mensual",
      },
      {
        days: "Domingos",
        time: "1:00 PM – 2:00 PM",
        branch: "Mixcoac",
        productId: "cub-domingo",
        prices: [{ label: "Pareja", value: 1200, accent: true }],
        group: "Domingos",
        groupPriceLabel: "Costo mensual",
      },
    ],
  },
]

function formatCurrency(value: number) {
  return `$${value.toLocaleString("es-MX")}`
}

/** getDay(): 0 = domingo ... 6 = sábado */
const DAYS_OF_WEEK_ES: Record<string, number> = {
  lunes: 1, martes: 2, miercoles: 3, jueves: 4, viernes: 5, sabado: 6, domingo: 0,
}

function normalizeEs(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
}

/** Días de la semana (getDay) a los que cae un horario, p. ej. "Lunes y Miércoles" -> [1, 3]. */
function weekdaysFromLabel(days: string): number[] {
  const label = normalizeEs(days)
  const found = new Set<number>()
  for (const [name, dow] of Object.entries(DAYS_OF_WEEK_ES)) {
    if (label.includes(name)) found.add(dow)
  }
  return [...found]
}

/**
 * Etiqueta con el número de clases del plan para un horario:
 * fines de semana (sábados / domingos) -> 5 clases; entre semana -> 8 clases.
 */
function classesCountLabel(days: string): string | null {
  const dows = weekdaysFromLabel(days)
  if (dows.length === 0) return null
  return dows.every((d) => d === 0 || d === 6) ? "5 clases" : "8 clases"
}

export default function PricingSection() {
  const { ref: asideRef, isVisible: asideVisible } = useScrollReveal()
  const visiblePrograms = programs.filter((p) => !p.hidden)
  const { containerRef: listRef, visibleItems } = useStaggerReveal(visiblePrograms.length, {
    threshold: 0.1,
  })
  const promoOn = isPromoActive()
  const [payTarget, setPayTarget] = useState<Program | null>(null)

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
            {visiblePrograms.map((program, index) => (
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
                        ¡Nuevo Taller!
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
                    {promoOn && !program.noPromo && (
                      <span className="inline-flex items-center rounded-full bg-[hsl(45,90%,55%,0.25)] px-2 py-0.5 text-[10px] font-bold tracking-wide text-[hsl(35,90%,32%)]">
                        {Math.round(PROMO_DISCOUNT * 100)}% DESC
                      </span>
                    )}
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {program.description}
                  </p>
                </div>

                {/* Cartelera: horarios agrupados por día */}
                <div className="divide-y divide-dashed divide-foreground/10">
                  {program.rows.map((row, index) => {
                    const prev = index > 0 ? program.rows[index - 1] : null
                    const showBranch = !!row.branch && (!prev || prev.branch !== row.branch)
                    const showGroupHeader =
                      !!row.group &&
                      (!prev || prev.branch !== row.branch || prev.group !== row.group)
                    const groupStartDate = row.group
                      ? program.rows.find(
                          (r) => r.group === row.group && r.branch === row.branch && r.startDate,
                        )?.startDate
                      : undefined
                    const classesLabel = classesCountLabel(row.days)
                    return (
                      <div key={`${row.branch ?? ""} ${row.days} ${row.time}`}>
                        {showBranch && (
                          <div className="flex items-center gap-2 pt-5">
                            <MapPin size={15} className="shrink-0 text-primary" />
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">
                              {row.branch}
                            </p>
                          </div>
                        )}
                        {showGroupHeader && (
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 pt-4">
                            <div className="flex flex-wrap items-baseline gap-x-3">
                              <p className="font-dancing text-3xl leading-none text-primary">
                                {row.group}
                              </p>
                              {groupStartDate && (
                                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-secondary">
                                  <Calendar size={13} className="shrink-0" />
                                  Inicia {groupStartDate}
                                </span>
                              )}
                            </div>
                            {row.groupPriceLabel && (
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                {row.groupPriceLabel}
                              </span>
                            )}
                          </div>
                        )}
                        <div
                          className={`flex flex-col gap-2 md:flex-row md:items-center md:gap-6 ${
                            showGroupHeader ? "pb-4 pt-3" : "py-4"
                          }`}
                        >
                      <div className="shrink-0 md:w-56">
                        <p className="font-dancing text-2xl leading-none text-foreground">
                          {row.group === row.days ? row.time : row.days}
                        </p>
                        {classesLabel && (
                          <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            <Calendar size={12} className="shrink-0 text-secondary" />
                            {classesLabel}
                          </p>
                        )}
                      </div>
                      <div className="shrink-0 md:w-52">
                        {row.group !== row.days && (
                          <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">
                            {row.time}
                          </p>
                        )}
                        {row.location && (
                          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <MapPin size={11} className="shrink-0 text-primary" />
                              {row.location}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col gap-1 md:items-end">
                        {row.prices.map((price) => (
                          <div key={price.label} className="flex items-baseline gap-2">
                            <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                              {price.label}
                            </span>
                            {promoOn && !program.noPromo && (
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
                                promoOn && !program.noPromo
                                  ? Math.round(price.value * (1 - PROMO_DISCOUNT))
                                  : price.value
                              )}
                            </span>
                          </div>
                        ))}
                      </div>
                      </div>
                    </div>
                    )
                  })}
                </div>

                {/* CTA único del programa */}
                <div className="flex flex-col gap-3 border-t border-dashed border-foreground/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    ¿Tienes dudas? Escríbenos y te ayudamos a apartar tu lugar.
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                {/*   <button
                      onClick={() => setPayTarget(program)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-secondary px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-secondary/25 transition-all hover:brightness-110"
                    >
                      <CreditCard size={14} />
                      Pagar con Mercado Pago
                    </button>  */}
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
              </div>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-lg text-center text-sm leading-relaxed text-muted-foreground">
          Todos los planes son mensuales. Todos los precios son en MXN.{" "}
          Puedes apartar tu lugar pagando en Oxxo, realizando una transferencia bancaria, con
          tarjetas de crédito o pagando directo en nuestra sucursal.
        </p>
      </div>

      {/* Modal de pago con Mercado Pago (todos los cursos) */}
      <PaymentForm
        key={payTarget?.id}
        open={!!payTarget}
        onClose={() => setPayTarget(null)}
        rows={payTarget?.rows ?? []}
        title={payTarget?.title}
        noPromo={payTarget?.noPromo}
        location={payTarget?.location}
      />
    </section>
  )
}