"use client"

import {
  ChevronDown,
  Flame,
  MessageCircle,
  ArrowRight,
  MapPin,
  CalendarDays,
  Clock,
  Sparkles,
} from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const facts = [
  { icon: MapPin, label: "2 sucursales", detail: "Mixcoac y Azcapotzalco" },
  { icon: CalendarDays, label: "4 talleres", detail: "cada semana" },
  { icon: Clock, label: "2 horas", detail: "de pura rumba" },
  { icon: Sparkles, label: "Sin experiencia", detail: "ni pareja necesaria" },
]

export default function HeroBanner() {
  const { ref: contentRef, isVisible } = useScrollReveal({ threshold: 0.1 })

  return (
    <section id="inicio" className="relative h-svh min-h-[680px] w-full overflow-hidden">
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        poster="/salsa.webp"
        preload="auto"
      >
        <source src="/video-home.mp4" type="video/mp4" />
      </video>

      {/* Capas de atmosfera */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/55 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,hsl(38,50%,96%,0.55)_100%)]" />
      <div className="absolute inset-0 bg-grain opacity-[0.04] pointer-events-none" />

      {/* Texto vertical decorativo */}
      <span className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 text-[11px] font-semibold uppercase tracking-[0.5em] text-foreground/40 xl:block">
        Escuela de salsa · CDMX
      </span>

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col px-4">
        <div className="flex flex-1 items-center">
          <div
            ref={contentRef}
            className={`max-w-2xl transition-all duration-1000 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 backdrop-blur-md">
              <Flame size={14} className="text-primary" />
              <span className="text-[11px] md:text-sm font-semibold uppercase tracking-[0.25em] text-foreground/90">
                Escuela de baile · ¡Mes Patrio!
              </span>
            </div>

            <h1 className="font-serif text-5xl md:text-7xl font-bold leading-[1.05] text-balance">
              <span className="text-foreground drop-shadow-[0_2px_18px_rgba(255,250,240,0.95)]">
                Somos Candela
              </span>
              <br />
              <span className="font-dancing text-6xl md:text-8xl bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent drop-shadow-lg">
                y Pica Pica
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base md:text-xl text-foreground/85 leading-relaxed">
              Olvida el mito de{" "}
              <span className="font-semibold text-foreground">“tengo dos pies izquierdos”</span>{" "}
              y comienza a bailar.
            </p>

            <div className="mt-10 flex flex-col items-start justify-start gap-4 sm:flex-row">
              <a
                href="#curso"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-bold text-white shadow-xl shadow-primary/30 transition-all hover:brightness-110 hover:-translate-y-0.5"
              >
                Conoce Nuestros Cursos
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://wa.me/525579388566"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-white/60 px-8 py-4 text-base font-semibold text-foreground backdrop-blur-md transition-all hover:bg-white/90 hover:border-foreground/40"
              >
                <MessageCircle size={18} className="text-accent" />
                Escríbenos por WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Fact bar */}
        <div className="pb-8">
          <div className="flex flex-col gap-3 border-t border-foreground/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-center gap-2.5">
                <fact.icon size={17} className="shrink-0 text-primary" />
                <p className="text-sm text-foreground/70">
                  <span className="font-bold text-foreground">{fact.label}</span>
                  <span className="hidden md:inline"> · {fact.detail}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => document.getElementById("curso")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-6 right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-foreground/20 bg-white/70 text-foreground/70 backdrop-blur-md transition-colors hover:text-foreground"
        aria-label="Scroll hacia abajo"
      >
        <ChevronDown size={20} className="animate-bounce" />
      </button>
    </section>
  )
}