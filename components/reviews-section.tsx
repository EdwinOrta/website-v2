import Reveal from "@/components/reveal"

const reviews = [
  {
    name: "Gabriela V.",
    text: "Desde que empecé a tomar clases, bailo sin miedo y me siento muchísimo mejor. Mis profesores siempre te motivan a salir de tu zona de confort.",
    tilt: "-rotate-2",
  },
  {
    name: "Fernando S.",
    text: "El mejor lugar de la ciudad para tomar clases. Conocí gente increíble y mi vida social mejoró muchísimo.",
    tilt: "rotate-1 md:mt-8",
  },
  {
    name: "Karina M.",
    text: "Muy buen lugar para conocer gente, aprender a bailar y pasarla increíble. En 4 meses ya tengo mi propia banda de salsa.",
    tilt: "-rotate-1",
  },
]

export default function ReviewsSection() {
  return (
    <section id="resenas" className="scroll-mt-16 bg-muted/60 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">★★★★★ 5.0 de nuestros alumnos</p>
          <h2 className="display mt-3 text-5xl text-balance md:text-6xl">
            Lo que dicen <em>de nosotros</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {reviews.map((review, i) => (
            <Reveal key={review.name} delay={i * 100}>
              <figure className={`taped taped-lift p-7 md:p-8 ${review.tilt}`}>
                <span aria-hidden="true" className="block font-serif text-6xl leading-none text-primary">
                  “
                </span>
                <blockquote className="-mt-4 font-serif text-xl leading-snug text-pretty">
                  {review.text}
                </blockquote>
                <figcaption className="mt-5 font-brush text-xl text-secondary">
                  {review.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
