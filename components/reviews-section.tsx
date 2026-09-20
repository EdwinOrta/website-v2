"use client"

import { Star } from "lucide-react"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"

const reviews = [
  {
    name: "Gabriela V.",
    time: "hace 3 meses",
    rating: 5,
    text: "¡Increíble!! Desde que empecé a tomar clases, bailo sin miedo y me siento muchísimo mejor. Mis profesores son increíbles y siempre te motivan a salir de tu zona de confort",
  },
  {
    name: "Fernando S.",
    time: "hace 2 meses",
    rating: 5,
    text: "El mejor lugar de la ciudad para tomar clases. Conocí gente increíble y mi vida social mejoró muchísimo",
  },
  {
    name: "Ana P.",
    time: "hace 1 semana",
    rating: 5,
    text: "¡Me encanta! Los profesores son muy profesionales, siempre hay ambiente divertido y la calidad de la enseñanza es excelente",
  },
  {
    name: "Mauricio L.",
    time: "hace 2 semanas",
    rating: 5,
    text: "¡Me encanta, la mejor escuela de baile! El ambiente siempre es divertido y los profesores son muy pacientes y didácticos. ¡100% recomendados!",
  },
  {
    name: "Karina M.",
    time: "hace 1 mes",
    rating: 5,
    text: "Muy buen lugar para conocer gente, aprender a bailar y pasarla increíble! En 4 meses ya tengo mi propia banda de salsa",
  },
  {
    name: "Luis R.",
    time: "hace 3 semanas",
    rating: 5,
    text: "Muy buen ambiente, profesores excelentes, aprendí muchísimo. ¡Volveré a tomar otro curso sin duda!",
  },
]

const chipColors = [
  "bg-accent text-white",
  "bg-secondary text-white",
  "bg-primary text-white",
]

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("")
}

function Stars({
  size = 14,
  color = "fill-amber-400 text-amber-400",
}: {
  size?: number
  color?: string
}) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} className={color} />
      ))}
    </div>
  )
}

export default function ReviewsSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { containerRef: gridRef, visibleItems } = useStaggerReveal(7, { threshold: 0.05 })

  return (
    <section id="resenas" className="relative scroll-mt-24 overflow-hidden bg-card py-20 md:py-28">
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-secondary/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-10 hidden -rotate-6 select-none font-dancing text-[14rem] leading-none text-foreground/[0.04] lg:block"
      >
        ¡rumba!
      </span>
      <div className="relative mx-auto max-w-7xl px-4">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-14 md:mb-16 transition-all duration-700 ease-out ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-sm uppercase tracking-[0.25em] text-secondary font-semibold mb-3">
            Reseñas
          </p>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance">
            Lo que dicen{" "}
            <span className="font-dancing text-4xl md:text-6xl bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              nuestros alumnos
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
            Historias reales de personas que transformaron su vida a través del baile.
          </p>
        </div>

        {/* Grid de reseñas */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Reseña destacada */}
          <article
            className={`relative overflow-hidden rounded-3xl border border-accent/30 bg-background p-8 transition-all duration-500 ease-out hover:border-accent/50 hover:shadow-xl hover:shadow-accent/15 md:col-span-2 md:p-10 lg:col-span-3 ${
              visibleItems[0]
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-8 scale-95"
            }`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 right-6 select-none font-dancing text-[10rem] leading-none text-accent/15 md:right-12"
            >
              “
            </span>
            <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/70">
                  <Star size={12} className="fill-amber-400 text-amber-400" />
                  Reseña destacada
                </span>
                <p className="text-lg leading-relaxed text-foreground/85 md:text-xl">
                  {`“${reviews[0].text}”`}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-3 md:items-end">
                <Stars size={15} />
                <span className="font-dancing text-4xl leading-none text-primary">
                  {reviews[0].name}
                </span>
                <p className="text-xs text-muted-foreground">Alumna · {reviews[0].time}</p>
              </div>
            </div>
          </article>

          {/* Resto de reseñas */}
          {reviews.slice(1).map((review, i) => {
            const accentCard = i === 3
            return (
              <article
                key={review.name}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-xl ${
                  accentCard
                    ? "border-primary bg-primary hover:shadow-primary/25"
                    : "border-foreground/10 bg-background hover:border-accent/50 hover:shadow-accent/15"
                } ${
                  visibleItems[i + 1]
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-8 scale-95"
                }`}
              >
                <span
                  className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${
                    accentCard
                      ? "bg-white/60"
                      : "bg-gradient-to-r from-primary via-accent to-secondary"
                  }`}
                />
                <Stars color={accentCard ? "fill-white text-white" : "fill-amber-400 text-amber-400"} />
                <p
                  className={`mt-4 flex-1 text-sm leading-relaxed ${
                    accentCard ? "text-white/85" : "text-foreground/75"
                  }`}
                >
                  {`“${review.text}”`}
                </p>
                <div
                  className={`mt-6 flex items-center gap-3 border-t pt-5 ${
                    accentCard ? "border-white/20" : "border-foreground/10"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      accentCard ? "bg-white/20 text-white" : chipColors[i % chipColors.length]
                    }`}
                  >
                    {initials(review.name)}
                  </span>
                  <div>
                    <p className={`text-sm font-bold ${accentCard ? "text-white" : "text-foreground"}`}>
                      {review.name}
                    </p>
                    <p className={`text-xs ${accentCard ? "text-white/60" : "text-muted-foreground"}`}>
                      {review.time}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}

          {/* Puntaje */}
          <article
            className={`flex flex-col items-center justify-center rounded-2xl border border-foreground/10 bg-background p-7 text-center transition-all duration-500 ease-out ${
              visibleItems[6]
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-8 scale-95"
            }`}
          >
            <span className="font-dancing text-4xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              ¡Gracias!
            </span>
            <p className="mt-1 font-serif text-6xl font-bold text-foreground">5.0</p>
            <div className="mt-3">
              <Stars size={18} />
            </div>
            <p className="mt-4 text-sm font-semibold text-foreground/85">
              Promedio de nuestros alumnos
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Cada historia empezó con un primer paso.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}