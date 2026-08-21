"use client"

import { useState } from "react"
import { ChevronDown, MessageCircle } from "lucide-react"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"

const faqs = [
  { question: 'Necesito llevar pareja?', answer: 'No es necesario llevar pareja' },
  { question: 'Con quien bailo si voy sol@?', answer: 'Es una clase grupal, habrá mas personas con quien bailar' },
  { question: 'Hay limite de edad para las clases?', answer: 'No hay limite de edad' },
  { question: 'A partir de que edad se puede asistir a las clases?', answer: 'A partir de los 12 años' },
  {
    question: 'Si no puedo ir a una clase se recorre?',
    answer:
      'No, en caso de no poder asistir debe informarse con anticipación para ver si hay posibilidad de reponerse en otro horario o sucursal, ya que normalmente no se reponen las clases.',
  },
  { question: 'Puedo alternar mis horarios?', answer: 'No, son horarios fijos' },
  {
    question: 'El descuento es solo el primer mes?',
    answer: 'No se mantiene durante todos los talleres que estén con nosotros',
  },
  {
    question: 'Dan clase muestra?',
    answer:
      'No damos clase muestra, pero con gusto te podemos recibir en nuestras instalaciones para que observes y te resolvemos cualquier duda o inquietud que se presente',
  },
  {
    question: 'Realizan reembolsos?',
    answer:
      'No, una vez realizado el pago no se realizaran reembolsos bajo ningun concepto, lo que se puede hacer es cambiar el horario de las clases.',
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { containerRef: listRef, visibleItems } = useStaggerReveal(faqs.length)

  function toggle(index: number) {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="relative scroll-mt-24 overflow-hidden bg-background py-20 md:py-28">
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-secondary/15 blur-3xl" />
      <div className="relative mx-auto max-w-3xl px-4">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-14 transition-all duration-700 ease-out ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-sm uppercase tracking-[0.25em] text-primary font-semibold mb-3">
            Preguntas Frecuentes
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground text-balance">
            ¿Tienes{" "}
            <span className="font-dancing text-4xl md:text-6xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              dudas?
            </span>
          </h2>
        </div>

        {/* Accordion */}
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

        <div className="mt-10 text-center">
          <a
            href="https://wa.me/525579388566"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
          >
            <MessageCircle size={16} />
            ¿Tienes otra duda? Escríbenos
          </a>
        </div>
      </div>
    </section>
  )
}