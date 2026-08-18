"use client"

import { Star, Quote } from "lucide-react"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"

const reviews = [
  {
    name: "Maria Garcia",
    text: "Llegue sin saber nada de baile y en 2 meses ya estaba bailando en sociales. Los maestros son increibles y el ambiente es super calido.",
    rating: 5,
    time: "Hace 2 semanas",
  },
  {
    name: "Carlos Hernandez",
    text: "La mejor escuela de salsa de la ciudad. La energia de las clases es unica, siempre sales con una sonrisa enorme.",
    rating: 5,
    time: "Hace 1 mes",
  },
  {
    name: "Ana Lopez",
    text: "Vine con mi pareja buscando una actividad juntos y nos encanto. Ahora no podemos parar de bailar. Totalmente recomendado.",
    rating: 5,
    time: "Hace 3 semanas",
  },
  {
    name: "Roberto Martinez",
    text: "Los precios son muy accesibles y la calidad de ensenanza es de primer nivel. Me siento parte de una gran familia.",
    rating: 5,
    time: "Hace 1 semana",
  },
  {
    name: "Sofia Ramirez",
    text: "Las noches sociales son lo mejor! Es como una fiesta cada semana. He hecho amigos increibles aqui.",
    rating: 5,
    time: "Hace 2 meses",
  },
  {
    name: "Diego Torres",
    text: "Empece como principiante y ahora estoy en nivel avanzado. La metodologia de ensenanza es excelente.",
    rating: 5,
    time: "Hace 1 mes",
  },
]

export default function ReviewsSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { containerRef: gridRef, visibleItems } = useStaggerReveal(reviews.length, { threshold: 0.05 })

  return (
    <section id="resenas" className="py-20 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-14 md:mb-20 transition-all duration-700 ease-out ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-sm uppercase tracking-[0.25em] text-primary font-semibold mb-3">
            Reseñas
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground text-balance">
            Lo que dicen nuestros alumnos
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Historias reales de personas que transformaron su vida a traves del baile.
          </p>
        </div>

        {/* Reviews grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className={`bg-card border border-border rounded-2xl p-6 md:p-8 flex flex-col hover:border-primary/30 hover:shadow-lg transition-all duration-500 ease-out ${
                visibleItems[index] ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
              }`}
            >
              <Quote className="text-primary/25" size={32} />
              <p className="text-sm text-muted-foreground leading-relaxed flex-1 mt-3">
                {`"${review.text}"`}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-foreground">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.time}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-accent fill-accent" />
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
