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
      className="section relative overflow-hidden bg-primary text-white"
    >
      {/* Pared pintada: textura y listones de persiana */}
      <div aria-hidden="true" className="bg-grain pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-multiply" />
      <div aria-hidden="true" className="bg-persiana pointer-events-none absolute inset-0" />

      <div className="container-page relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-block -rotate-2 font-brush text-2xl text-[hsl(43_90%_65%)]">
            Nuestra comunidad
          </p>
          <h2 className="section-title mt-3">
            Cada clase termina en{" "}
            <span className="inline-block -rotate-2 font-brush text-[0.88em] text-[hsl(43_90%_65%)]">
              fiesta
            </span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/85 text-pretty md:mt-6">
            Cientos de personas vienen cada semana a aprender y, al final, practicamos juntos en un
            gran social.
          </p>
        </Reveal>

        {/* Móvil: carrusel que se desliza con el dedo. Escritorio: las cuatro fotos en fila. */}
        <Reveal
          as="ul"
          aria-label="Fotos de la comunidad"
          className="snap-row mt-6 md:mx-0 md:mt-12 md:grid md:grid-cols-4 md:gap-x-7 md:overflow-visible md:px-0"
        >
          {photos.map((photo) => (
            <li key={photo.src} className="w-[68%] max-w-[300px] sm:w-[42%] md:w-auto md:max-w-none">
              <figure className={`group/photo taped taped-lift text-foreground ${photo.tilt}`}>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 68vw, (max-width: 768px) 42vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/photo:scale-105"
                  />
                </div>
                <figcaption className="pt-2 text-center font-brush text-lg">
                  {photo.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
