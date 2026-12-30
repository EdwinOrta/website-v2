"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import Reveal from "@/components/reveal"

const faqs = [
  { question: "¿Necesito llevar pareja?", answer: "No, no es necesario llevar pareja. Nuestras clases están diseñadas para que tod@s puedan bailar por igual." },
  {
    question: "¿Con quién bailo si voy solo/a?",
    answer: "Es una clase grupal, no todos van en pareja. La mayoría de l@s alumn@s van sol@s, lo que hace que la clase sea muy dinámica.",
  },
  { question: "¿Hay límite de edad para las clases?", answer: "No hay límites de edad, siempre y cuando haya la mejor actitud." },
  {
    question: "¿A partir de qué edad se puede asistir a las clases?",
    answer: "A partir de los 12 años con su representante.",
  },
  {
    question: "¿Si no puedo ir a una clase se recorre?",
    answer:
      "No se pueden recorrer las clases, se perdería la continuidad. Lo más recomendable es reponer en otro horario sin costo alguno.",
  },
  { question: "¿Puedo alternar mis horarios?", answer: "No, son horarios fijos." },
  {
    question: "¿Dan clase muestra?",
    answer: "En nuestras instalaciones para que conozcas el lugar y observes nuestras dinámicas.",
  },
  {
    question: "¿Realizan reembolsos?",
    answer:
      "No, una vez realizado el pago no se realizarán reembolsos bajo ningún concepto, lo que se puede hacer es cambiar el horario de las clases.",
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="scroll-mt-16 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Preguntas frecuentes</p>
          <h2 className="display mt-3 text-5xl md:text-6xl">
            ¿Tienes <em>dudas?</em>
          </h2>
          <p className="mt-6 text-muted-foreground">
            ¿No encuentras tu respuesta?{" "}
            <a
              href="https://wa.me/525579388566"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground link-underline"
            >
              Escríbenos por WhatsApp
            </a>
            .
          </p>
        </Reveal>

        <ul className="divide-y divide-border border-y border-border">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            const panelId = `faq-panel-${index}`
            return (
              <li key={faq.question}>
                <h3>
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <span className="font-serif text-lg transition-colors duration-150 group-hover:text-primary md:text-xl">{faq.question}</span>
                    <Plus
                      size={18}
                      className={`shrink-0 text-primary transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-6 pr-10 leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
