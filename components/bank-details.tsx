"use client"

import { useState } from "react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const bankData = [
  { label: "Titular", value: "Williams Quiroba" },
  { label: "Banco", value: "BanCoppel" },
  { label: "No. de cuenta", value: "10536131308" },
  { label: "CLABE interbancaria", value: "137180105361313085" },
]

function CopyIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 6 9 17l-5-5" />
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
    <section className="pb-20 md:pb-28 bg-background">
      <div
        ref={ref}
        className={`mx-auto max-w-xl px-4 transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
        }`}
      >
        <div className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-sm">
          <h3 className="text-lg font-bold text-foreground text-center mb-1">
            Datos Bancarios para Pago
          </h3>
          <p className="text-sm text-muted-foreground text-center mb-6">
            Realiza tu transferencia y envia tu comprobante por WhatsApp
          </p>

          <div className="flex flex-col gap-3">
            {bankData.map((item, index) => {
              const isCopied = copiedIndex === index
              const isCopyable = index >= 2

              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 bg-muted/50 rounded-xl px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="text-sm md:text-base font-semibold text-foreground truncate">
                      {item.value}
                    </p>
                  </div>
                  {isCopyable && (
                    <button
                      onClick={() => handleCopy(item.value, index)}
                      className="flex-shrink-0 w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
                      aria-label={`Copiar ${item.label}`}
                    >
                      {isCopied ? (
                        <CheckIcon className="text-green-500" />
                      ) : (
                        <CopyIcon />
                      )}
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
