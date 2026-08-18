"use client"

import { Music, Users, Heart, Star } from "lucide-react"
import Image from "next/image"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"

const reasons = [
  {
    icon: Music,
    title: "Ritmo Auténtico",
    description: "Aprende de instructores con años de experiencia en salsa y demás ritmos latinos.",
  },
  {
    icon: Users,
    title: "Comunidad Vibrante",
    description: "Únete a una familia apasionada por el baile y la cultura latina.",
  },
  {
    icon: Heart,
    title: "Para Todos los Niveles",
    description: "Desde principiantes hasta avanzados, tenemos el curso perfecto para ti.",
  },
  {
    icon: Star,
    title: "Resultados Reales",
    description: "Aprendizaje real y práctico que te hará bailar con confianza.",
  },
]

export default function CourseSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { ref: imageRef, isVisible: imageVisible } = useScrollReveal({ threshold: 0.2 })
  const { containerRef: cardsRef, visibleItems } = useStaggerReveal(reasons.length)

  return (
    <section id="curso" className="py-20 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-16 md:mb-20 transition-all duration-700 ease-out ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-sm uppercase tracking-[0.25em] text-primary font-semibold mb-3">
            Nuestro Curso
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground text-balance">
            Salsa que transforma
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Desde cero, hasta donde quieras llegar Aprende a bailar de forma rápida y divertida, y no te vuelvas a sentar.
          </p>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div
            ref={imageRef}
            className={`relative transition-all duration-700 ease-out delay-200 ${
              imageVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
              <Image
                src="/images/community-7.webp"
                alt="Pareja bailando salsa en clase"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Reasons grid */}
          <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reasons.map((reason, index) => (
              <div
                key={reason.title}
                className={`group bg-card border border-border rounded-2xl p-6 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-500 ease-out ${
                  visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <reason.icon className="text-primary group-hover:text-primary-foreground transition-colors" size={24} />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{reason.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
