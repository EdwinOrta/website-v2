"use client"

import { useState } from "react"
import { ChevronDown, MessageCircle } from "lucide-react"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"

const faqs = [
  { question: '¿Necesito llevar pareja?', answer: 'No, no es necesario llevar pareja. Nuestras clases están diseñadas para que tod@s puedan bailar por igual.' },
  {
    question: '¿Con quién bailo si voy solo/a?',
    answer: 'Es una clase grupal, no todos van en pareja. La mayoría de l@s alumn@s van sol@s, lo que hace que la clase sea muy dinámica.',
  },
  { question: '¿Hay límite de edad para las clases?', answer: 'No hay limites de edad, siempre y cuando haya la mejor actitud.' },
  {
    question: '¿A partir de qué edad se puede asistir a las clases?',
    answer: 'A partir de los 12 años con su representante.',
  },
  {
    question: '¿Si no puedo ir a una clase se recorre?',
    answer:
      'No se pueden recorrer las clases, se perdería la continuidad. Lo más recomendable es reponer en otro horario sin costo alguno.',
  },
  { question: '¿Puedo alternar mis horarios?', answer: 'No, son horarios fijos.' },
  {
    question: '¿Dan clase muestra?',
    answer:
      'En nuestras instalaciones para que conozcas el lugar y observes nuestras dinámicas.',
  },
  {
    question: '¿Realizan reembolsos?',
    answer:
      'No, una vez realizado el pago no se realizarán reembolsos bajo ningún concepto, lo que se puede hacer es cambiar el horario de las clases.',
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const { ref: asideRef, isVisible: asideVisible } = useScrollReveal()
  const { containerRef: listRef, visibleItems } = useStaggerReveal(faqs.length)

  function toggle(index: number) {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="relative scroll-mt-24 overflow-hidden bg-background py-20 md:py-28">
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-secondary/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Columna informativa */}
          <div
            ref={asideRef}
            className={`transition-all duration-700 ease-out lg:sticky lg:top-24 lg:col-span-4 lg:self-start ${
              asideVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Preguntas frecuentes
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground text-balance md:text-5xl">
              ¿Tienes{" "}
              <span className="font-dancing text-4xl md:text-6xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                dudas?
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Las respuestas rápidas a lo que todo el mundo pregunta antes de su primera clase.
            </p>
          </div>

          {/* Accordion */}
          <div className="lg:col-span-8">
            <div ref={listRef} className="flex flex-col gap-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index
              return (
                <div
                  key={index}
                  className={`rounded-2xl border transition-all duration-500 ease-out ${
                    isOpen
                      ? "border-primary/40 bg-card shadow-lg shadow-primary/10"
                      : "border-foreground/10 bg-card/70 hover:border-primary/40"
                  } ${visibleItems[index] ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"}`}
                >
                  <button
                    onClick={() => toggle(index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-5"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-semibold leading-relaxed text-foreground md:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-primary" : "text-muted-foreground"
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground md:px-6 md:pb-6 md:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )
            })}
            </div>

            {/* Algo mas que saber */}
            <div className="mt-6 rounded-2xl border border-foreground/10 bg-card p-6">
              <p className="text-sm font-bold text-foreground">¿Algo más que saber?</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Escríbenos y te respondemos con gusto.
              </p>
              <a
                href="https://wa.me/525579388566"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
              >
                <MessageCircle size={15} />
                Escríbenos por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}