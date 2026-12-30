"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy, AlertCircle } from "lucide-react"
import Reveal from "@/components/reveal"

const bankData = [
  { label: "Titular", value: "Williams Quiroba" },
  { label: "Banco", value: "BanCoppel" },
  { label: "No. de cuenta", value: "10536131308", copy: true },
  { label: "CLABE", value: "137180105361313085", copy: true },
]

/**
 * `navigator.clipboard` sólo existe en contextos seguros (https o localhost). Al abrir el
 * sitio desde el celular por IP, o en navegadores viejos, no está: caemos al método antiguo
 * para que el botón nunca se quede sin hacer nada.
 */
async function writeToClipboard(value: string): Promise<boolean> {
  try {
    if (window.isSecureContext && navigator.clipboard) {
      await navigator.clipboard.writeText(value)
      return true
    }
  } catch {
    // Permiso denegado: probamos el método antiguo
  }

  try {
    const field = document.createElement("textarea")
    field.value = value
    field.setAttribute("readonly", "")
    field.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none"
    document.body.appendChild(field)
    field.select()
    field.setSelectionRange(0, value.length)
    const copied = document.execCommand("copy")
    document.body.removeChild(field)
    return copied
  } catch {
    return false
  }
}

export default function BankDetails() {
  const [status, setStatus] = useState<{ index: number; ok: boolean } | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function handleCopy(value: string, index: number) {
    const ok = await writeToClipboard(value)
    setStatus({ index, ok })

    // Si no se pudo copiar, seleccionamos el número para que baste con mantener pulsado
    if (!ok) {
      const node = document.getElementById(`bank-value-${index}`)
      const selection = window.getSelection()
      if (node && selection) {
        selection.removeAllRanges()
        const range = document.createRange()
        range.selectNodeContents(node)
        selection.addRange(range)
      }
    }

    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus(null), ok ? 2200 : 5000)
  }

  return (
    <section className="pb-16 md:pb-24 lg:pb-32">
      <Reveal className="mx-auto max-w-4xl px-5 md:px-8">
        <div className="grid gap-8 rounded-2xl border-2 border-dashed border-secondary/50 bg-muted/60 p-5 sm:p-6 md:grid-cols-[1fr_1.2fr] md:gap-12 md:p-10">
          <div>
            <h3 className="font-serif text-[1.75rem] leading-tight sm:text-3xl">Cómo apartar tu lugar</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground sm:text-sm">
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

          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
            {bankData.map((item, index) => {
              if (!item.copy) {
                return (
                  <div key={item.label} className="min-w-0">
                    <dt className="text-xs text-muted-foreground">{item.label}</dt>
                    <dd className="mt-1 font-medium">{item.value}</dd>
                  </div>
                )
              }

              const current = status?.index === index ? status : null
              const isCopied = current?.ok === true
              const hasFailed = current?.ok === false

              return (
                <div key={item.label} className="col-span-2 min-w-0">
                  <dt className="sr-only">{item.label}</dt>
                  <dd>
                    <button
                      onClick={() => handleCopy(item.value, index)}
                      aria-label={`Copiar ${item.label}`}
                      className={`flex min-h-14 w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left transition-[border-color,background-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] ${
                        isCopied
                          ? "border-primary bg-primary/[0.07]"
                          : hasFailed
                            ? "border-foreground/50 bg-foreground/[0.04]"
                            : "border-border bg-card hover:border-secondary/60"
                      }`}
                    >
                      <span className="min-w-0">
                        {/* La confirmación ocupa la línea de la etiqueta: ahí sobra sitio, así
                            que no tapa el número ni cambia la altura de la fila */}
                        <span className="grid text-xs">
                          <span
                            className={`col-start-1 row-start-1 text-muted-foreground transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                              current ? "opacity-0 motion-safe:-translate-y-1" : "translate-y-0 opacity-100"
                            }`}
                          >
                            {item.label}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`col-start-1 row-start-1 font-semibold text-primary transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                              isCopied ? "translate-y-0 opacity-100" : "opacity-0 motion-safe:translate-y-1"
                            }`}
                          >
                            ¡Copiado!
                          </span>
                          <span
                            aria-hidden="true"
                            className={`col-start-1 row-start-1 font-semibold text-foreground transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                              hasFailed ? "translate-y-0 opacity-100" : "opacity-0 motion-safe:translate-y-1"
                            }`}
                          >
                            Cópialo a mano
                          </span>
                        </span>
                        <span
                          id={`bank-value-${index}`}
                          className="block text-base font-medium tabular-nums tracking-wide"
                        >
                          {item.value}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                          isCopied
                            ? "bg-primary text-white"
                            : hasFailed
                              ? "bg-foreground text-background"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {isCopied ? (
                          <Check size={17} strokeWidth={3} />
                        ) : hasFailed ? (
                          <AlertCircle size={17} strokeWidth={2.5} />
                        ) : (
                          <Copy size={16} />
                        )}
                      </span>
                    </button>
                  </dd>
                </div>
              )
            })}
          </dl>

          <p role="status" aria-live="polite" className="sr-only">
            {status
              ? status.ok
                ? `${bankData[status.index].label} copiado al portapapeles`
                : `No se pudo copiar ${bankData[status.index].label}. El número está seleccionado para copiarlo manualmente.`
              : ""}
          </p>
        </div>
      </Reveal>
    </section>
  )
}
