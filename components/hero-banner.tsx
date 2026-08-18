"use client"

import { ChevronDown } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export default function HeroBanner() {
  const { ref: contentRef, isVisible } = useScrollReveal({ threshold: 0.1 })

  return (
    <section id="inicio" className="relative h-screen w-full overflow-hidden">
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        poster="/salsa.webp?height=1080&width=1920"
        preload="auto"
      >
        <source
          src="/video-home.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

      {/* Content */}
      <div
        ref={contentRef}
        className={`relative z-10 flex flex-col items-center justify-center h-full px-4 text-center transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className={`text-sm md:text-base uppercase tracking-[0.3em] text-accent mb-4 font-sans font-semibold transition-all duration-700 delay-300 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}>
          Academia de Baile
        </p>
        <h1 className={`text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-tight text-balance transition-all duration-700 delay-500 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}>
          Somos Candela
          <br />
          <span className="text-accent">y Pica Pica</span>
        </h1>
        <p className={`mt-6 text-lg md:text-xl text-white/80 max-w-md font-sans leading-relaxed transition-all duration-700 delay-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}>
          Olvida el mito de tengo dos pies izquierdos y comienza a bailar.
        </p>
        <a
          href="#curso"
          className={`mt-10 inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-semibold hover:brightness-110 transition-all shadow-lg shadow-primary/30 duration-700 delay-[900ms] ${
            isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"
          }`}
        >
          Conoce Nuestros Cursos
        </a>
        <button
          onClick={() => document.getElementById("promo")?.scrollIntoView({ behavior: "smooth" })}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 animate-bounce"
          aria-label="Scroll hacia abajo"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  )
}
