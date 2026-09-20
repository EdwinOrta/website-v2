"use client"

import { useState } from "react"
import { Landmark, MessageCircle } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const bankData = [
  { label: "Titular", value: "Williams Quiroba" },
  { label: "Banco", value: "BanCoppel" },
  { label: "No. de cuenta", value: "10536131308" },
  { label: "CLABE interbancaria", value: "137180105361313085" },
]

const steps = [
  "Paga por el medio que prefieras: Oxxo, transferencia, tarjeta de crédito o directo en sucursal.",
  "Si eliges transferencia, usa la cuenta oficial de la escuela que aparece al lado.",
  "Envía tu comprobante por WhatsApp y tu lugar queda confirmado. Nos vemos en la pista.",
]

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4.5" y="4.5" width="8" height="8" rx="1.5" />
      <path d="M9.5 4.5V3a1.5 1.5 0 0 0-1.5-1.5H3A1.5 1.5 0 0 0 1.5 3v5A1.5 1.5 0 0 0 3 9.5h1.5" />
    </svg>
  )
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 7.5 5 10.5 12 3.5" />
    </svg>
  )
}

export default function BankDetails() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)
  const { ref, isVisible } = useScrollReveal()

  function handleCopy(value: string, index: number) {
    navigator.clipboard.writeText(value)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <section className="bg-background pb-20 md:pb-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Pasos */}
          <div
            ref={ref}
            className={`transition-all duration-700 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Apartar tu lugar
            </p>
            <h3 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">
              Así se aparta{" "}
              <span className="font-dancing text-4xl md:text-5xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                tu lugar
              </span>
            </h3>
            <div className="mt-8 flex flex-col gap-5">
              {steps.map((step, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-primary/40 font-serif text-sm font-bold text-primary">
                    {i + 1}
                  </span>
                  <p className="pt-1.5 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Recibo bancario */}
          <div>
            <div className="relative overflow-hidden rounded-3xl border border-foreground/10 bg-card shadow-xl shadow-black/10">
              <div className="h-1 bg-gradient-to-r from-primary via-accent to-secondary" />
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15">
                    <Landmark size={22} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-foreground">
                      Cuenta oficial de la escuela
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      BanCoppel · transferencia
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  {bankData.map((item, index) => {
                    const isCopied = copiedIndex === index
                    const isCopyable = index >= 2
                    return (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-4 rounded-xl border border-foreground/10 bg-muted/30 px-4 py-3"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            {item.label}
                          </p>
                          <p className="truncate text-sm font-semibold text-foreground md:text-base">
                            {item.value}
                          </p>
                        </div>
                        {isCopyable && (
                          <button
                            onClick={() => handleCopy(item.value, index)}
                            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-foreground/10 bg-white text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                            aria-label={`Copiar ${item.label}`}
                          >
                            {isCopied ? <CheckIcon className="text-green-500" /> : <CopyIcon />}
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>

                <a
                  href="https://wa.me/525579388566"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <MessageCircle size={14} />
                  Envía tu comprobante por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}