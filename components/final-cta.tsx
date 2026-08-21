"use client"

import Image from "next/image"
import { MessageCircle, ArrowRight } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import PapelPicado from "./papel-picado"

export default function FinalCta() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 })

  return (
    <section className="relative overflow-hidden">
      {/* Fondo con efecto Ken Burns */}
      <div className="absolute inset-0">
        <Image
          src="/images/community-1.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover animate-kenburns"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/85 to-background" />
        <div className="absolute inset-0 bg-grain opacity-[0.05] pointer-events-none" />
      </div>
      <PapelPicado />

      <div
        ref={ref}
        className={`relative mx-auto max-w-3xl px-4 pb-24 pt-40 text-center transition-all duration-1000 ease-out md:pb-32 md:pt-48 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <p className="font-dancing text-3xl bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent md:text-4xl">
          ¿Listo para dar tu primer paso?
        </p>
        <h2 className="mt-4 font-serif text-4xl font-bold text-foreground text-balance md:text-6xl">
          La pista ya está lista. <span className="text-primary">Tu lugar también.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-foreground/70 md:text-lg">
          Escríbenos por WhatsApp, aparta el taller que más te guste y descubre por que nadie se
          quiere ir a casa.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://wa.me/525579388566"
            target="_blank"
            rel="noopener noreferrer"
            className="animate-pulse-glow inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-bold text-white shadow-xl shadow-primary/30 transition-all hover:-translate-y-0.5 hover:brightness-110"
          >
            <MessageCircle size={19} />
            Apartar mi lugar
          </a>
          <a
            href="#precios"
            className="group inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-white/60 px-8 py-4 text-base font-semibold text-foreground backdrop-blur-sm transition-all hover:border-foreground/40 hover:bg-white/90"
          >
            Ver horarios
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}