"use client"

import Image from "next/image"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const photos = [
  { src: "/images/community-1.webp", alt: "Clase grupal de salsa", rotate: "-rotate-3" },
  { src: "/images/community-2.webp", alt: "Pareja bailando salsa", rotate: "rotate-2" },
  { src: "/images/community-3.webp", alt: "Amigos despues de clase", rotate: "-rotate-1" },
  { src: "/images/community-4.webp", alt: "Instructor ensenando salsa", rotate: "rotate-3" },
  { src: "/images/community-5.webp", alt: "Noche social de salsa", rotate: "-rotate-2" },
  { src: "/images/community-6.webp", alt: "Pasos de salsa", rotate: "rotate-1" },
]

export default function CommunityGallery() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { ref: row1Ref, isVisible: row1Visible } = useScrollReveal({ threshold: 0.05 })
  const { ref: row2Ref, isVisible: row2Visible } = useScrollReveal({ threshold: 0.05 })
  const { ref: taglineRef, isVisible: taglineVisible } = useScrollReveal()

  return (
    <section id="comunidad" className="py-20 md:py-32 bg-card overflow-hidden">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-12 md:mb-16 transition-all duration-700 ease-out ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-sm uppercase tracking-[0.25em] text-secondary font-semibold mb-3">
            Nuestra Comunidad
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground text-balance">
            ¡Únete a nuestra comunidad de baile!
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Si amas el ritmo, la música y la buena vibra, este es tu lugar. No importa si eres principiante o experto, aquí compartimos nuestra pasión por el baile, aprendemos juntos y nos divertimos al máximo.
          </p>
        </div>
      </div>

      {/* Scrolling Marquee Row 1 */}
      <div
        ref={row1Ref}
        className={`relative mb-6 transition-all duration-700 ease-out ${
          row1Visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
        }`}
      >
        <div className="flex animate-marquee">
          {[...photos, ...photos].map((photo, i) => (
            <div
              key={`row1-${i}`}
              className={`flex-shrink-0 mx-3 ${photo.rotate} hover:rotate-0 transition-transform duration-300`}
            >
              <div className="relative w-64 h-72 md:w-80 md:h-96 rounded-2xl overflow-hidden border-4 border-card shadow-xl">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 256px, 320px"
                  className="object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scrolling Marquee Row 2 (reverse) */}
      <div
        ref={row2Ref}
        className={`relative transition-all duration-700 ease-out delay-200 ${
          row2Visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
        }`}
      >
        <div className="flex animate-marquee" style={{ animationDirection: "reverse", animationDuration: "25s" }}>
          {[...[...photos].reverse(), ...[...photos].reverse()].map((photo, i) => (
            <div
              key={`row2-${i}`}
              className={`flex-shrink-0 mx-3 ${photo.rotate} hover:rotate-0 transition-transform duration-300`}
            >
              <div className="relative w-56 h-64 md:w-72 md:h-80 rounded-2xl overflow-hidden border-4 border-card shadow-xl">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 224px, 288px"
                  className="object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom tagline */}
      <div
        ref={taglineRef}
        className={`mx-auto max-w-7xl px-4 mt-12 md:mt-16 text-center transition-all duration-700 ease-out delay-300 ${
          taglineVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}
      >
        <p className="text-2xl md:text-3xl font-serif font-bold text-foreground">
          {"¡Únete a nuestra "}
          <span className="text-primary">familia bailadora</span>
        </p>
      </div>
    </section>
  )
}
