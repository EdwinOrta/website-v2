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
      <div
        ref={ref}
        className={`mx-auto max-w-xl px-4 transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
        }`}
      >
        <div className="relative overflow-hidden rounded-3xl border border-foreground/10 bg-card p-6 shadow-xl shadow-black/10 md:p-8">
          <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-primary/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-secondary/15 blur-3xl" />

          <div className="relative">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 ring-1 ring-primary/25">
              <Landmark size={26} className="text-primary" />
            </div>
            <h3 className="text-center text-lg font-bold text-foreground">
              Datos Bancarios para Pago
            </h3>
            <p className="mt-1 text-center text-sm text-muted-foreground">
              Realiza tu transferencia y{" "}
              <a
                href="https://wa.me/525579388566"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
              >
                envia tu comprobante por WhatsApp
                <MessageCircle size={13} />
              </a>
            </p>

            <div className="mt-6 flex flex-col gap-3">
              {bankData.map((item, index) => {
                const isCopied = copiedIndex === index
                const isCopyable = index >= 2
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 rounded-xl border border-foreground/10 bg-muted/40 px-4 py-3"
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
          </div>
        </div>
      </div>
    </section>
  )
}