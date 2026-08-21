"use client"

import { Star, Quote } from "lucide-react"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"

const reviews = [
  {
    name: "Gabriela V.",
    time: "hace 3 meses",
    rating: 5,
    text: "Increible!! Desde que empecé a tomar clases, bailo sin miedo y me siento muchisimo mejor. Mis profesores son increíbles y siempre te motivan a salir de tu zona de confort",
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
    text: "Me encanta! Los profesores son muy profesionales, siempre hay ambiente divertido y la calidad de la enseñanza es excelente",
  },
  {
    name: "Mauricio L.",
    time: "hace 2 semanas",
    rating: 5,
    text: "Me encanta, la mejor escuela de baile! El ambiente siempre es divertido y los profesores son muy pacientes y didácticos. ¡100% recomendados!",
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

const quoteColors = ["text-primary/50", "text-secondary/50", "text-accent/50"]

export default function ReviewsSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { containerRef: gridRef, visibleItems } = useStaggerReveal(reviews.length, {
    threshold: 0.05,
  })

  return (
    <section id="resenas" className="relative scroll-mt-24 overflow-hidden bg-card py-20 md:py-28">
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-secondary/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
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
            Historias reales de personas que transformaron su vida a traves del baile.
          </p>
        </div>

        {/* Reviews Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className={`flex flex-col rounded-2xl border border-foreground/10 bg-background p-6 md:p-8 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/20 ${
                visibleItems[index]
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-8 scale-95"
              }`}
            >
              <Quote size={30} className={quoteColors[index % quoteColors.length]} />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/75">
                {`“${review.text}”`}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                <div>
                  <p className="text-sm font-bold text-foreground">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.time}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-accent text-accent" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}