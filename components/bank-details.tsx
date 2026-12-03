"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import Reveal from "@/components/reveal"

const bankData = [
  { label: "Titular", value: "Williams Quiroba" },
  { label: "Banco", value: "BanCoppel" },
  { label: "No. de cuenta", value: "10536131308", copy: true },
  { label: "CLABE", value: "137180105361313085", copy: true },
]

export default function BankDetails() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  function handleCopy(value: string, index: number) {
    navigator.clipboard.writeText(value)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <section className="pb-24 md:pb-32">
      <Reveal className="mx-auto max-w-4xl px-5 md:px-8">
        <div className="grid gap-8 rounded-2xl border-2 border-dashed border-secondary/50 bg-muted/60 p-6 md:grid-cols-[1fr_1.2fr] md:gap-12 md:p-10">
          <div>
            <h3 className="font-serif text-3xl">Cómo apartar tu lugar</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Paga en Oxxo, por transferencia, con tarjeta de crédito o directo en sucursal. Envía tu
              comprobante por{" "}
              <a
                href="https://wa.me/525579388566"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground link-underline"
              >
                WhatsApp
              </a>{" "}
              y listo.
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 text-sm">
            {bankData.map((item, index) => {
              const isCopied = copiedIndex === index
              return (
                <div
                  key={item.label}
                  className={`min-w-0 ${item.label === "CLABE" ? "col-span-2 sm:col-span-1" : ""}`}
                >
                  <dt className="text-xs text-muted-foreground">{item.label}</dt>
                  <dd className="mt-1 flex items-center gap-2">
                    <span className="font-medium tabular-nums">{item.value}</span>
                    {item.copy && (
                      <button
                        onClick={() => handleCopy(item.value, index)}
                        className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
                        aria-label={`Copiar ${item.label}`}
                      >
                        {isCopied ? <Check size={14} className="text-primary" /> : <Copy size={14} />}
                      </button>
                    )}
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>
      </Reveal>
    </section>
  )
}
