"use client"

import {
  ChevronDown,
  ArrowRight,
  MapPin,
  CalendarDays,
  Sparkles,
  Clock,
} from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const facts = [
  { icon: MapPin, label: "2 sucursales", detail: "Mixcoac y Azcapotzalco" },
  { icon: CalendarDays, label: "4 talleres", detail: "cada semana" },
  { icon: Clock, label: "Multiples horarios", detail: "para todos" },
  { icon: Sparkles, label: "Sin experiencia", detail: "ni pareja necesaria" },
]

export default function HeroBanner() {
  const { ref: contentRef, isVisible } = useScrollReveal({ threshold: 0.1 })

  return (
    <section id="inicio" className="relative h-svh min-h-[640px] w-full overflow-hidden bg-black">
      {/* Video de fondo a pantalla completa */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        poster="/hero-poster-19s.webp"
        preload="auto"
      >
        <source src="/video-home-19s.mp4" type="video/mp4" />
      </video>

      {/* Velo de legibilidad: base oscura + densidad extra hacia el fondo */}
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-4 py-24 text-center">
        <div
          ref={contentRef}
          className={`w-full transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-4 py-1.5 backdrop-blur-md">
            <span className="text-[11px] md:text-sm font-semibold uppercase tracking-[0.25em] text-background/90">
              Escuela de baile <br /> ¡Terrorificamente increible!
            </span>
          </div>

          <h1 className="font-serif text-4xl font-bold leading-[1.05] text-balance sm:text-5xl lg:text-7xl">
            <span className="mb-3 block font-sans text-[11px] font-bold uppercase tracking-[0.35em] text-background/70 md:mb-4 md:text-sm">
              Escuela de Baile en CDMX
            </span>
            <span className="text-background">Somos Candela</span>
            <br />
            <span className="font-dancing text-5xl sm:text-6xl lg:text-8xl bg-gradient-to-r from-[hsl(355,95%,70%)] via-[hsl(20,95%,62%)] to-[hsl(45,100%,60%)] bg-clip-text text-transparent">
              y Pica Pica
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-background/85 md:text-xl">
            Olvida el mito de{" "}
            <span className="font-semibold text-background">“tengo dos pies izquierdos”</span>{" "}
            y comienza a bailar.
          </p>

          <a
            href="#precios"
            className="group mt-8 inline-flex items-center justify-center gap-4 rounded-2xl bg-primary px-6 py-4 shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5 hover:brightness-110"
          >
            <div className="flex flex-col items-start gap-2">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="shrink-0 rounded-full bg-[hsl(45,90%,55%,0.3)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[hsl(45,100%,72%)]">
                  ¡Nuevos talleres!
                </span>
                <span className="text-sm font-medium text-white md:text-base">
                  Empieza desde CERO o sube de nivel en pareja
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="shrink-0 rounded-full bg-[hsl(45,90%,55%,0.3)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[hsl(45,100%,72%)]">
                  ¡Nuevos horarios!
                </span>
                <span className="text-sm font-medium text-white md:text-base">
                  ¡Ahora también los viernes! · Solo en Mixcoac
                </span>
              </div>
            </div>
            <ArrowRight
              size={20}
              className="shrink-0 text-white transition-transform group-hover:translate-x-1"
            />
          </a>

          {/* Fact bar */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 border-t border-white/20 pt-5 sm:flex-row sm:flex-wrap">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-center gap-2.5">
                <fact.icon size={17} className="shrink-0 text-background" />
                <p className="text-sm text-background/70">
                  <span className="font-bold text-background">{fact.label}</span>
                  <span className="hidden md:inline"> · {fact.detail}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => document.getElementById("curso")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-6 right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/20 text-background backdrop-blur-md transition-colors hover:bg-white/30"
        aria-label="Scroll hacia abajo"
      >
        <ChevronDown size={20} className="animate-bounce" />
      </button>
    </section>
  )
}