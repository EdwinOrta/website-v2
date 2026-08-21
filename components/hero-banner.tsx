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
    <section id="inicio" className="relative h-svh min-h-[640px] w-full overflow-hidden">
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

      {/* Content */}
      <div
        ref={contentRef}
        className={`relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-4 text-center transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div
          className={`mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 backdrop-blur-md transition-all duration-700 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Flame size={14} className="text-primary" />
          <span className="text-[11px] md:text-sm font-semibold uppercase tracking-[0.25em] text-foreground/90">
            Escuela de baile · ¡Mes Patrio!
          </span>
        </div>

        <h1
          className={`font-serif text-5xl md:text-7xl font-bold leading-[1.05] text-balance transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="text-foreground drop-shadow-[0_2px_18px_rgba(255,250,240,0.95)]">
            Somos Candela
          </span>
          <br />
          <span className="font-dancing text-6xl md:text-8xl bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent drop-shadow-lg">
            y Pica Pica
          </span>
        </h1>

        <p
          className={`mt-6 max-w-xl text-base md:text-xl text-foreground/85 leading-relaxed transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Olvida el mito de{" "}
          <span className="font-semibold text-foreground">“tengo dos pies izquierdos”</span>{" "}
          y comienza a bailar.
        </p>

        <div
          className={`mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"
          }`}
        >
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

        {/* Fact strip */}
        <div
          className={`mt-14 grid w-full max-w-3xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 transition-all duration-700 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col items-center rounded-2xl border border-foreground/10 bg-white/70 px-4 py-3 backdrop-blur-md"
            >
              <fact.icon size={17} className="mb-1 text-primary" />
              <p className="text-sm font-bold text-foreground">{fact.label}</p>
              <p className="text-[11px] md:text-xs text-foreground/55">{fact.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => document.getElementById("curso")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-bounce text-foreground/50 hover:text-foreground"
        aria-label="Scroll hacia abajo"
      >
        <ChevronDown size={30} />
      </button>
    </section>
  )
}