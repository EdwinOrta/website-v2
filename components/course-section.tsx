"use client"

import { Music, Users, Heart, Star, Sparkles } from "lucide-react"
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
    <section id="curso" className="relative scroll-mt-24 overflow-hidden bg-background py-20 md:py-28">
      {/* Orbes decorativos */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4">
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
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance">
            Salsa que{" "}
            <span className="font-dancing text-4xl md:text-6xl lg:text-7xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              transforma
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
            Desde cero, hasta donde quieras llegar. Aprende a bailar de forma rapida y divertida,
            y no te vuelvas a sentar.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Imagen */}
          <div
            ref={imageRef}
            className={`relative transition-all duration-700 ease-out delay-200 ${
              imageVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-primary/25 via-transparent to-accent/25 blur-2xl" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-foreground/15 shadow-2xl shadow-black/20">
              <Image
                src="/images/community-7.webp"
                alt="Pareja bailando salsa en clase"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
            </div>

            {/* Floating badge bottom right */}
            <div className="absolute -bottom-6 -right-2 md:-right-6 animate-float rounded-2xl border border-foreground/10 bg-card/95 px-5 py-3.5 shadow-xl shadow-black/20 backdrop-blur-md">
              <p className="font-dancing text-2xl leading-none text-foreground">Desde cero</p>
              <p className="mt-1 text-xs text-muted-foreground">hasta donde quieras llegar</p>
            </div>

            {/* Floating badge top left */}
            <div className="absolute -top-5 -left-2 md:-left-5 animate-float-delay flex items-center gap-2 rounded-full border border-foreground/10 bg-card/95 px-4 py-2.5 shadow-xl shadow-black/20 backdrop-blur-md">
              <Sparkles size={15} className="text-accent" />
              <p className="font-dancing text-lg leading-none bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                ¡A la rumba!
              </p>
            </div>
          </div>

          {/* Razones */}
          <div ref={cardsRef} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {reasons.map((reason, index) => {
              const green = index === 1
              return (
                <div
                  key={reason.title}
                  className={`rounded-2xl border p-6 transition-all duration-500 ease-out hover:-translate-y-1 ${
                    green
                      ? "border-primary bg-primary shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
                      : "border-foreground/10 bg-card hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10"
                  } ${
                    visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                >
                  {index === 0 && (
                    <div className="mb-4 flex h-7 items-end gap-1">
                      <span className="h-7 w-1.5 origin-bottom animate-equalize rounded-full bg-primary" />
                      <span className="h-7 w-1.5 origin-bottom animate-equalize rounded-full bg-accent [animation-delay:0.25s]" />
                      <span className="h-7 w-1.5 origin-bottom animate-equalize rounded-full bg-secondary [animation-delay:0.5s]" />
                      <span className="h-7 w-1.5 origin-bottom animate-equalize rounded-full bg-primary/50 [animation-delay:0.75s]" />
                    </div>
                  )}
                  {index === 1 && (
                    <div className="mb-4 flex -space-x-2.5">
                      {["G", "F", "A", "M", "K"].map((letter) => (
                        <span
                          key={letter}
                          className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-card text-[10px] font-bold text-foreground"
                        >
                          {letter}
                        </span>
                      ))}
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-accent text-[10px] font-bold text-foreground">
                        +1
                      </span>
                    </div>
                  )}
                  {index === 2 && (
                    <div className="mb-4 space-y-2">
                      {[
                        { label: "Principiante", fill: "w-1/3", color: "bg-accent" },
                        { label: "Intermedio", fill: "w-2/3", color: "bg-secondary" },
                        { label: "Avanzado", fill: "w-full", color: "bg-primary" },
                      ].map((level) => (
                        <div key={level.label} className="flex items-center gap-2.5">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/10">
                            <div className={`h-full rounded-full ${level.fill} ${level.color}`} />
                          </div>
                          <span className="w-20 text-right text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            {level.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  {index === 3 && (
                    <div className="mb-4 flex items-center gap-3">
                      <span className="font-serif text-4xl font-bold text-foreground">5.0</span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star key={s} size={16} className="fill-accent text-accent" />
                        ))}
                      </div>
                    </div>
                  )}
                  <h3
                    className={`flex items-center gap-2 text-base font-bold ${
                      green ? "text-white" : "text-foreground"
                    }`}
                  >
                    <reason.icon
                      size={16}
                      className={green || index === 3 ? "text-accent" : "text-primary"}
                    />
                    {reason.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      green ? "text-white/80" : "text-muted-foreground"
                    }`}
                  >
                    {reason.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}