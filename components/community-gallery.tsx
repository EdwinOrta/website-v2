"use client"

import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"

const photos = [
  { src: "/images/community-7.webp", alt: "Pista llena durante la clase", span: "col-span-2 row-span-2" },
  { src: "/images/community-1.webp", alt: "Noche social de salsa", span: "col-span-2" },
  { src: "/images/community-3.webp", alt: "Amigos despues de clase", span: "" },
  { src: "/images/community-4.webp", alt: "Instructor ensenando salsa", span: "" },
  { src: "/images/community-5.webp", alt: "Pareja bailando salsa", span: "" },
  { src: "/images/community-6.webp", alt: "Pasos de salsa en la pista", span: "" },
  { src: "/images/community-2.webp", alt: "Rumba en la comunidad", span: "col-span-2" },
]

export default function CommunityGallery() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { containerRef: gridRef, visibleItems } = useStaggerReveal(photos.length, {
    threshold: 0.05,
  })
  const { ref: taglineRef, isVisible: taglineVisible } = useScrollReveal()

  return (
    <section id="comunidad" className="relative scroll-mt-24 overflow-hidden bg-background py-20 md:py-28">
      <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-secondary/15 blur-3xl" />

      {/* Header */}
      <div
        ref={headerRef}
        className={`relative mx-auto max-w-7xl px-4 mb-14 md:mb-20 text-center transition-all duration-700 ease-out ${
          headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <p className="text-sm uppercase tracking-[0.25em] text-secondary font-semibold mb-3">
          Nuestra Comunidad
        </p>
        <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance">
          {" "}
          <span className="font-dancing text-4xl md:text-6xl lg:text-7xl bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            La Rumba
          </span>{" "}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
          Cada semana, cientos de personas convierten sus dias de la semana y sus fines de semana
          en pura fiesta. Asi se vive una clase en Somos Candela y Pica Pica.
        </p>
      </div>

      {/* Mosaico de fotos */}
      <div
        ref={gridRef}
        className="relative mx-auto grid max-w-7xl auto-rows-[170px] grid-cols-2 gap-3 px-4 md:auto-rows-[210px] md:grid-cols-4 md:gap-4"
      >
        {photos.map((photo, i) => (
          <div
            key={photo.src}
            className={`group relative overflow-hidden rounded-2xl border border-foreground/10 bg-card transition-all duration-700 ease-out hover:shadow-xl hover:shadow-black/15 ${
              photo.span
            } ${
              visibleItems[i]
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-6 scale-95"
            }`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <p className="absolute bottom-3 left-4 right-4 translate-y-2 text-left text-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {photo.alt}
            </p>
          </div>
        ))}
      </div>

      {/* Tagline */}
      <div
        ref={taglineRef}
        className={`relative mx-auto mt-14 max-w-7xl px-4 text-center transition-all duration-700 ease-out delay-200 ${
          taglineVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}
      >
        <p className="font-serif text-2xl md:text-3xl font-bold text-foreground">
          ¡Únete a nuestra{" "}
          <span className="font-dancing text-3xl md:text-4xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            familia bailadora
          </span>
        </p>
        <a
          href="#precios"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
        >
          Ver horarios disponibles
          <ArrowRight size={15} />
        </a>
      </div>
    </section>
  )
}