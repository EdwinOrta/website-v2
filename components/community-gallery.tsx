import Image from "next/image"
import Reveal from "@/components/reveal"

const photos = [
  { src: "/images/community-8.webp", alt: "Pista llena durante la clase", caption: "Clase de los martes", tilt: "-rotate-2" },
  { src: "/images/community-5.webp", alt: "Pareja bailando salsa", caption: "Primer giro", tilt: "rotate-3 md:mt-12" },
  { src: "/images/community-1.webp", alt: "Noche social de salsa", caption: "Noche social", tilt: "-rotate-1" },
  { src: "/images/community-6.webp", alt: "Pasos de salsa en la pista", caption: "¡A la pista!", tilt: "rotate-2 md:mt-10" },
]

export default function CommunityGallery() {
  return (
    <section
      id="comunidad"
      className="relative scroll-mt-16 overflow-hidden bg-primary py-24 text-white md:py-32"
    >
      {/* Pared pintada: textura y listones de persiana */}
      <div aria-hidden="true" className="bg-grain pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-multiply" />
      <div aria-hidden="true" className="bg-persiana pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-block -rotate-2 font-brush text-2xl text-[hsl(43_90%_65%)]">
            Nuestra comunidad
          </p>
          <h2 className="display mt-3 text-5xl text-balance md:text-6xl">
            Cada clase termina en{" "}
            <span className="inline-block -rotate-2 font-brush text-[0.88em] text-[hsl(43_90%_65%)]">
              fiesta
            </span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/85 text-pretty">
            Cientos de personas vienen cada semana a aprender y, al final, practicamos juntos en un
            gran social.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 md:gap-x-7">
          {photos.map((photo, i) => (
            <Reveal key={photo.src} delay={i * 80}>
              <figure className={`group/photo taped taped-lift text-foreground ${photo.tilt}`}>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/photo:scale-105"
                  />
                </div>
                <figcaption className="pt-2 text-center font-brush text-base md:text-lg">
                  {photo.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
