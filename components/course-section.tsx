import Image from "next/image"
import Reveal from "@/components/reveal"

const steps = [
  {
    title: "Elige tu horario",
    description: "Clases toda la semana en Mixcoac: entre semana, sábados y domingos.",
  },
  {
    title: "Aparta tu lugar",
    description: "Paga en Oxxo, por transferencia, con tarjeta o directo en sucursal.",
  },
  {
    title: "Y a bailar",
    description: "Sin pareja, sin experiencia y sin límite de edad. Solo trae buen ánimo y calzado cómodo.",
  },
]

export default function CourseSection() {
  return (
    <section id="curso" className="section overflow-hidden">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <p className="eyebrow">Nuestras clases</p>
          <h2 className="section-title mt-3">
            Salsa que <em>transforma</em>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground text-pretty md:mt-6">
            De cero a la pista. Aprende a bailar de forma rápida y divertida, con maestros con larga
            trayectoria y una comunidad que te recibe desde el primer día.
          </p>

          {/* Pasos unidos por una línea punteada, como una ruta */}
          <ol className="mt-10 md:mt-12">
            {steps.map((step, i) => (
              <li key={step.title} className="relative flex items-start gap-4 pb-7 last:pb-0 md:gap-5">
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-[1.375rem] top-12 border-l-2 border-dashed border-secondary/50"
                  />
                )}
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary font-brush text-xl text-white shadow-md shadow-primary/30">
                  {i + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="font-serif text-xl leading-tight">{step.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Foto pegada a la pared, con un mosaico detrás */}
        <Reveal delay={150} className="relative mx-auto w-full max-w-sm pb-5 pr-3 sm:max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="bg-mosaico absolute -right-2 -top-5 h-2/3 w-2/3 rounded-2xl opacity-90 md:-right-10 md:-top-10"
          />
          <figure className="taped relative rotate-2">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/community-7.webp"
                alt="Pareja bailando salsa en clase"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="pb-1 pt-3 text-center font-brush text-xl text-foreground/80">
              Mixcoac, CDMX
            </figcaption>
          </figure>
          <span className="sticker absolute bottom-0 -left-2 -rotate-6 bg-primary px-5 text-xl md:-left-8">
            ¡A la rumba!
          </span>
        </Reveal>
      </div>
    </section>
  )
}
