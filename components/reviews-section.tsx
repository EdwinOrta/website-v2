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
    <section id="resenas" className="section overflow-hidden bg-muted/60">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">★★★★★ 5.0 de nuestros alumnos</p>
          <h2 className="section-title mt-3">
            Lo que dicen <em>de nosotros</em>
          </h2>
        </Reveal>

        {/* Móvil: notas deslizables. Escritorio: las tres en fila. */}
        <Reveal
          as="ul"
          aria-label="Reseñas de alumnos"
          className="snap-row mt-6 md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0"
        >
          {reviews.map((review) => (
            <li key={review.name} className="flex w-[84%] max-w-[360px] sm:w-[55%] md:w-auto md:max-w-none md:block">
              <figure className={`taped taped-lift flex w-full flex-col p-6 md:block md:p-8 ${review.tilt}`}>
                <span aria-hidden="true" className="block font-serif text-6xl leading-none text-primary">
                  “
                </span>
                <blockquote className="-mt-4 font-serif text-xl leading-snug text-pretty">
                  {review.text}
                </blockquote>
                <figcaption className="mt-auto pt-5 font-brush text-xl text-secondary">
                  {review.name}
                </figcaption>
              </figure>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
