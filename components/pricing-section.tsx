"use client"

import { useState } from "react"
import { CreditCard } from "lucide-react"
import Reveal from "@/components/reveal"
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
        startDate: "9 ene 2027",
        productId: "prin-sabados",
        prices: [
          { label: "Individual", value: 1100 },
          { label: "En pareja", value: 2000 },
        ],
        group: "Sábados",
      },
      {
        days: "Domingos",
        time: "11:00 AM – 12:30 PM",
        branch: "Mixcoac",
        startDate: "10 ene 2027",
        productId: "tall-domingos",
        prices: [
          { label: "Individual", value: 1100 },
          { label: "En pareja", value: 2000 },
        ],
        group: "Domingos",
      },

      {
        days: "Lunes y Miércoles",
        time: "8:00 PM – 9:30 PM",
        branch: "Mixcoac",
        startDate: "11 ene 2027",
        productId: "tall-lunes",
        prices: TALLER_PRICES,
        group: "Lunes y Miércoles",
      },
      {
        days: "Martes y Jueves",
        time: "8:00 PM – 9:30 PM",
        branch: "Mixcoac",
        startDate: "12 ene 2027",
        productId: "tall-martes",
        prices: TALLER_PRICES,
        group: "Martes y Jueves",
      },
      // Azcapotzalco
      {
        days: "Martes y Jueves",
        time: "8:00 PM – 9:30 PM",
        branch: "Azcapotzalco",
        startDate: "12 ene 2027",
        productId: "azca-martes8",
        prices: TALLER_PRICES,
        group: "Martes y Jueves",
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
        startDate: "11 ene 2027",
        productId: "fiestas-lunes",
        prices: [
          { label: "Individual", value: 1300 },
          { label: "En pareja", value: 2200 },
        ],
        group: "Lunes y Miércoles",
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
      },
      {
        days: "Lunes y Miércoles",
        time: "9:30 PM – 10:30 PM",
        branch: "Mixcoac",
        productId: "cub-lunes9",
        prices: [{ label: "En Pareja", value: 1400, accent: true }],
        group: "Lunes y Miércoles",
      },
      {
        days: "Viernes",
        time: "7:00 PM – 8:00 PM",
        branch: "Mixcoac",
        productId: "cub-viernes",
        prices: [{ label: "En Pareja", value: 1200, accent: true }],
        group: "Viernes",
      },
      {
        days: "Domingos",
        time: "1:00 PM – 2:00 PM",
        branch: "Mixcoac",
        productId: "cub-domingo",
        prices: [{ label: "En Pareja", value: 1200, accent: true }],
        group: "Domingos",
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
  const visiblePrograms = programs.filter((p) => !p.hidden)
  const promoOn = isPromoActive()
  const [payTarget, setPayTarget] = useState<Program | null>(null)

  return (
    <section id="precios" className="section">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <Reveal className="text-center">
          <p className="eyebrow">Horarios y costos</p>
          <h2 className="section-title mt-3">
            Elige tu <em>horario</em>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground text-pretty md:mt-6">
            Talleres mensuales con clases dinámicas y divertidas. Todos los precios en MXN.
          </p>
        </Reveal>

        <div className="mt-10 space-y-6 md:mt-14">
          {visiblePrograms.map((program) => {
            const programPromo = promoOn && !program.noPromo
            return (
              <Reveal
                as="article"
                key={program.id}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_18px_40px_-28px_rgba(60,20,10,0.45)]"
              >
                {/* Cabecera de mosaico, como el zócalo de una casa habanera */}
                <div aria-hidden="true" className="bg-mosaico h-5 border-b-[3px] border-primary" />
                <div className="p-5 sm:p-6 md:p-10">
                <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif text-[1.75rem] leading-tight sm:text-3xl md:text-4xl">{program.title}</h3>
                      {program.isNew && (
                        <span className="sticker -rotate-6 px-3 py-0.5 text-base">
                          ¡Nuevo!
                        </span>
                      )}
                      {programPromo && (
                        <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
                          {Math.round(PROMO_DISCOUNT * 100)}% desc.
                        </span>
                      )}
                    </div>
                    <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-sm">
                      {program.description}
                    </p>
                  </div>
                  <a
                    href="https://wa.me/525579388566"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary hidden shrink-0 sm:inline-flex"
                  >
                    Reservar
                  </a>
                </header>

                <ul className="mt-6 divide-y divide-border border-t border-border sm:mt-8">
                  {program.rows.map((row, index) => {
                    const prev = index > 0 ? program.rows[index - 1] : null
                    const showBranch = !!row.branch && (!prev || prev.branch !== row.branch)
                    const startDate =
                      row.startDate ??
                      (row.group
                        ? program.rows.find(
                            (r) => r.group === row.group && r.branch === row.branch && r.startDate,
                          )?.startDate
                        : undefined)
                    const meta = [classesCountLabel(row.days), startDate && `Inicia ${startDate}`]
                      .filter(Boolean)
                      .join(" · ")
                    return (
                      <li key={`${row.branch ?? ""} ${row.days} ${row.time}`}>
                        {showBranch && (
                          <p className="pb-1 pt-5 font-brush text-lg text-secondary">
                            {row.branch}
                          </p>
                        )}
                        <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <p className="font-medium">
                              {row.days}
                              <span className="font-normal text-muted-foreground"> · {row.time}</span>
                            </p>
                            {meta && <p className="mt-0.5 text-[13px] text-muted-foreground sm:text-xs">{meta}</p>}
                          </div>
                          {/* Móvil: los precios van en fichas del mismo ancho, fáciles de comparar.
                              Desde sm vuelven a la columna derecha de la fila. */}
                          <div className="grid grid-cols-2 gap-2 sm:flex sm:gap-6 sm:text-right">
                            {row.prices.map((price) => (
                              <div
                                key={price.label}
                                className="flex items-baseline justify-between gap-2 rounded-xl bg-muted/70 px-3.5 py-2.5 sm:block sm:rounded-none sm:bg-transparent sm:p-0"
                              >
                                <p className="text-xs text-muted-foreground">{price.label}</p>
                                <p className="font-serif text-lg tabular-nums text-primary">
                                  {programPromo && (
                                    <span className="mr-1.5 text-xs font-normal text-muted-foreground line-through">
                                      {formatCurrency(price.value)}
                                    </span>
                                  )}
                                  {formatCurrency(
                                    programPromo
                                      ? Math.round(price.value * (1 - PROMO_DISCOUNT))
                                      : price.value,
                                  )}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>

                {/* En móvil, la acción llega después de ver horarios y precios */}
                <a
                  href="https://wa.me/525579388566"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-3 w-full sm:hidden"
                >
                  Reservar
                </a>

                {/* <button onClick={() => setPayTarget(program)} className="btn-outline mt-6">
                  <CreditCard size={15} />
                  Pagar con Mercado Pago
                </button> */}
                </div>
              </Reveal>
            )
          })}
        </div>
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
