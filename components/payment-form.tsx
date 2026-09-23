"use client"

import { Fragment, useState, type FormEvent } from "react"
import { CreditCard, Loader2, MapPin, MessageCircle, X } from "lucide-react"
import { PROMO_DISCOUNT, isPromoActive } from "@/lib/promo"
import { MP_FUNCTIONS_BASE, WHATSAPP_URL } from "@/lib/mp-config"

/** Precio de una variante de curso (viene de las filas de pricing-section). */
export interface PayablePrice {
  label: string
  value: number
  accent?: boolean
}

/** Fila de curso comprable (viene de los programas de pricing-section). */
export interface PayableRow {
  productId?: string
  days: string
  time: string
  location?: string
  startDate?: string
  prices: PayablePrice[]
  /** Sucursal de la fila para agrupar en el modal (ej. "Mixcoac" / "Azcapotzalco"). */
  branch?: string
  /** Subgrupo de la fila (ej. día de la semana) para agrupar en el modal. */
  group?: string
}

interface PaymentFormProps {
  open: boolean
  onClose: () => void
  rows: PayableRow[]
  /** Nombre del programa (ej. "Talleres para Principiantes") para contexto en el modal. */
  title?: string
  /** Si es true, la promo del 50% no aplica a este programa (ej. plan en pareja). */
  noPromo?: boolean
  /** Si el programa solo se imparte en una sucursal, se muestra una nota en el modal. */
  location?: string
}

/** Sufijo estable para el ID del curso (ej. "En pareja" -> "par"). Debe
 *  coincidir con las claves del CATALOG en functions/index.ts. */
function variantSlug(label: string): string {
  const known: Record<string, string> = {
    Individual: "ind",
    "En pareja": "par",
    "Dos personas": "dos",
    Pareja: "par",
  }
  if (known[label]) return known[label]
  return label
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

function formatMXN(value: number) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(value)
}

export default function PaymentForm({ open, onClose, rows, title, noPromo, location }: PaymentFormProps) {
  const [productId, setProductId] = useState(rows[0]?.productId ?? "")
  const [tierIdx, setTierIdx] = useState(0)
  const [nombre, setNombre] = useState("")
  const [email, setEmail] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const promoOn = isPromoActive()

  if (!open) return null

  const row = rows.find((r) => r.productId === productId) ?? rows[0]
  const tier = row?.prices[tierIdx] ?? row?.prices[0]
  const rowPromo = promoOn && !noPromo
  const total = tier ? (rowPromo ? Math.round(tier.value * (1 - PROMO_DISCOUNT)) : tier.value) : 0

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!row || !tier) return
    setError(null)
    if (nombre.trim().length < 3) {
      setError("Escribe tu nombre completo.")
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Escribe un correo válido: ahí te enviaremos tu comprobante.")
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch(`${MP_FUNCTIONS_BASE}/createPreference`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombre.trim(),
          email: email.trim(),
          cursoId: `${row.productId ?? "curso"}-${variantSlug(tier.label)}`,
        }),
      })
      const data = (await res.json().catch(() => null)) as {
        initPoint?: string
        error?: string
      } | null
      if (!res.ok || !data?.initPoint) {
        throw new Error(data?.error || "No se pudo iniciar el pago. Intenta de nuevo.")
      }
      // Redirige al checkout seguro de Mercado Pago
      window.location.href = data.initPoint
    } catch (err) {
      setSubmitting(false)
      setError(err instanceof Error ? err.message : "Ocurrió un error. Intenta de nuevo.")
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Apartar tu lugar con Mercado Pago"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative h-[85dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-foreground/10 bg-card p-5 shadow-2xl sm:h-auto sm:max-h-[92vh] md:p-8">
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-foreground/10 bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
        >
          <X size={16} />
        </button>

        <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
          Apartar tu lugar
        </p>
        <h3 className="mt-1 font-serif text-2xl font-bold text-foreground md:text-3xl">
          Paga con{" "}
          <span className="font-dancing text-3xl md:text-4xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Mercado Pago
          </span>
        </h3>
        {title && (
          <p className="mt-1.5 text-sm font-medium text-muted-foreground">{title}</p>
        )}
        {location && (
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-bold text-primary">
            <MapPin size={13} className="shrink-0" />
            Solo en la sucursal de {location}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
          {/* Curso */}
          <fieldset>
            <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Elige tu curso
            </legend>
            <div className="flex flex-col gap-2">
              {rows.map((r, i) => {
                const prev = i > 0 ? rows[i - 1] : null
                const showBranch = !!r.branch && (!prev || prev.branch !== r.branch)
                const showGroup =
                  !!r.group &&
                  (!prev || prev.branch !== r.branch || prev.group !== r.group)
                const groupStartDate = r.group
                  ? rows.find(
                      (x) => x.group === r.group && x.branch === r.branch && x.startDate,
                    )?.startDate
                  : undefined
                const dayGrouped = r.group === r.days
                const subLabel = dayGrouped
                  ? ""
                  : `${r.location ?? ""}${r.startDate ? ` · Inicia ${r.startDate}` : ""}`
                return (
                  <Fragment key={r.productId}>
                    {showBranch && (
                      <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary first:mt-0">
                        {r.branch}
                      </p>
                    )}
                    {showGroup && (
                      <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground first:mt-0">
                        {r.group}
                        {groupStartDate ? ` · Inicia ${groupStartDate}` : ""}
                      </p>
                    )}
                    <label
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 transition-all ${
                    r.productId === productId
                      ? "border-primary bg-primary/10"
                      : "border-foreground/10 bg-background hover:border-primary/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="curso"
                    value={r.productId ?? ""}
                    checked={r.productId === productId}
                    onChange={() => {
                      setProductId(r.productId ?? "")
                      setTierIdx(0)
                    }}
                    className="h-4 w-4 shrink-0 accent-[hsl(355,75%,48%)]"
                  />
                  <span className="text-sm">
                    <span
                      className={`font-semibold ${
                        r.productId === productId ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {dayGrouped
                        ? `${r.time}${r.location ? ` · ${r.location}` : ""}`
                        : `${r.days} · ${r.time}`}
                    </span>
                    {subLabel && (
                      <span className="block text-xs text-muted-foreground">{subLabel}</span>
                    )}
                  </span>
                </label>
                  </Fragment>
                )
              })}
            </div>
          </fieldset>

          {/* Tipo de registro (según el curso elegido) */}
          {row && row.prices.length > 1 && (
            <div className="grid grid-cols-2 gap-2">
              {row.prices.map((p, i) => {
                const price = rowPromo ? Math.round(p.value * (1 - PROMO_DISCOUNT)) : p.value
                return (
                  <button
                    type="button"
                    key={p.label}
                    onClick={() => setTierIdx(i)}
                    className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-all ${
                      i === tierIdx
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-foreground/10 bg-background text-muted-foreground hover:border-primary/40"
                    }`}
                  >
                    {p.label}
                    <span className="mt-0.5 block font-serif text-base font-bold text-primary">
                      {formatMXN(price)}
                    </span>
                    {rowPromo && (
                      <span className="block text-[11px] font-medium text-muted-foreground line-through">
                        {formatMXN(p.value)}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          )}

          {/* Nombre */}
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Nombre completo
            </span>
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              minLength={3}
              maxLength={80}
              placeholder="Ej. Ana Martínez"
              className="rounded-2xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </label>

          {/* Correo */}
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Correo (aquí llega tu comprobante)
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="tucorreo@ejemplo.com"
              className="rounded-2xl border border-foreground/15 bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </label>

          {/* Total */}
          <div className="flex items-center justify-between rounded-2xl bg-background px-4 py-3">
            <span className="text-sm text-muted-foreground">Total a pagar</span>
            <span className="font-serif text-xl font-bold text-primary">{formatMXN(total)}</span>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-2xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting || !row}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/25 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? <Loader2 size={16} className="animate-spin" /> : <CreditCard size={16} />}
            {submitting ? "Redirigiendo a Mercado Pago…" : "Pagar con Mercado Pago"}
          </button>

          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            Serás redirigido al pago seguro de Mercado Pago (tarjeta, Oxxo o transferencia). Al
            finalizar recibirás tu comprobante por correo.
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-secondary hover:underline"
          >
            <MessageCircle size={12} />
            ¿Prefieres apartar por WhatsApp? Escríbenos
          </a>
        </form>
      </div>
    </div>
  )
}

