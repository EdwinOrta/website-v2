"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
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
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { containerRef: listRef, visibleItems } = useStaggerReveal(faqs.length, { threshold: 0.05 })

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 md:py-32 bg-card">
      <div className="mx-auto max-w-3xl px-4">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-12 md:mb-16 transition-all duration-700 ease-out ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-sm uppercase tracking-[0.25em] text-primary font-semibold mb-3">
            Preguntas Frecuentes
          </p>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground text-balance">
            Resolvemos tus dudas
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
                    ? "border-primary/30 bg-background shadow-md shadow-primary/5"
                    : "border-border bg-background hover:border-primary/20"
                } ${visibleItems[index] ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"}`}
              >
                <button
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between px-5 py-4 md:px-6 md:py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm md:text-base font-semibold text-foreground pr-4 leading-relaxed">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`flex-shrink-0 text-muted-foreground transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-5 pb-5 md:px-6 md:pb-6 text-sm md:text-base text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
