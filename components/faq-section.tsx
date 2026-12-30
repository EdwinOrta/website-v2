"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import Reveal from "@/components/reveal"
import { faqs } from "@/lib/faqs"

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="section">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Preguntas frecuentes</p>
          <h2 className="section-title mt-3">
            ¿Tienes <em>dudas?</em>
          </h2>
          <p className="mt-5 text-muted-foreground md:mt-6">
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
                    className="group flex min-h-16 w-full items-center justify-between gap-5 py-4 text-left"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <span className="font-serif text-lg transition-colors duration-150 group-hover:text-primary md:text-xl">{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        isOpen
                          ? "rotate-45 border-primary bg-primary text-white"
                          : "border-border text-primary group-hover:border-primary/50"
                      }`}
                    >
                      <Plus size={18} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p className="max-w-xl pb-6 pr-6 leading-relaxed text-muted-foreground md:pr-10">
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
