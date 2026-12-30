"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import Reveal from "@/components/reveal"
import { BRANCHES, type Branch } from "@/lib/branches"

const mapUrl = (address: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(address)}`

export default function LocationsSection() {
  const [activeId, setActiveId] = useState<Branch["id"]>("mixcoac")
  const branch = BRANCHES.find((b) => b.id === activeId) ?? BRANCHES[0]

  // Permite enlazar a una sucursal desde otras secciones (#sucursal-azcapotzalco)
  useEffect(() => {
    const syncFromHash = () => {
      const match = BRANCHES.find((b) => window.location.hash === `#sucursal-${b.id}`)
      if (match) setActiveId(match.id)
    }
    syncFromHash()
    window.addEventListener("hashchange", syncFromHash)
    return () => window.removeEventListener("hashchange", syncFromHash)
  }, [])

  return (
    <section id="sucursales" className="section relative overflow-hidden bg-ink text-white">
      {/* Anclas para enlazar directo a cada sucursal */}
      {BRANCHES.map((b) => (
        <span key={b.id} id={`sucursal-${b.id}`} className="absolute top-0" aria-hidden="true" />
      ))}
      <div aria-hidden="true" className="bg-persiana pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="bg-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      <div className="container-page relative grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="inline-block -rotate-2 font-brush text-2xl text-[hsl(43_90%_62%)]">
            Nuestras sucursales
          </p>
          <h2 className="section-title mt-3">
            La pista{" "}
            <span className="inline-block -rotate-2 font-brush text-[0.88em] text-[hsl(355_85%_62%)]">
              te espera
            </span>
          </h2>

          {/* Selector de sucursal */}
          <div role="tablist" aria-label="Sucursal" className="mt-7 flex rounded-full border border-white/20 p-1 sm:inline-flex md:mt-8">
            {BRANCHES.map((b) => (
              <button
                key={b.id}
                role="tab"
                id={`tab-${b.id}`}
                aria-selected={b.id === activeId}
                aria-controls={`panel-${b.id}`}
                onClick={() => setActiveId(b.id)}
                className={`min-h-11 flex-1 rounded-full px-5 text-[15px] font-medium sm:flex-none sm:text-sm transition-[color,background-color,transform] duration-200 active:scale-[0.97] ${
                  b.id === activeId ? "bg-primary text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>

          {/* Todas las sucursales se apilan en la misma celda: la altura siempre es la de la más
              alta, así la sección no cambia de tamaño al alternar entre ellas */}
          <div className="mt-6 grid">
            {BRANCHES.map((b) => (
              <div
                key={b.id}
                role="tabpanel"
                id={`panel-${b.id}`}
                aria-labelledby={`tab-${b.id}`}
                aria-hidden={b.id !== activeId}
                className={`col-start-1 row-start-1 transition-opacity duration-300 ${
                  b.id === activeId ? "opacity-100" : "invisible opacity-0"
                }`}
              >
                <p className="text-lg text-white/75 text-pretty">{b.address}</p>
                <dl className="mt-6 space-y-3 text-[15px] md:mt-8 md:text-sm">
                  {b.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-6 border-b border-white/15 pb-3">
                      <dt className="text-white/65">{h.days}</dt>
                      <dd className="tabular-nums">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center md:mt-10">
            <a
              href="https://wa.me/525579388566"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-4 sm:px-6"
            >
              Apartar mi lugar
            </a>
            <a
              href={mapUrl(branch.address)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light px-4 sm:px-6"
            >
              Cómo llegar
              <ArrowUpRight size={15} />
            </a>
          </div>
          <p className="mt-4 text-[15px] text-white/65 md:mt-6 md:text-sm">
            O llámanos al{" "}
            <a href="tel:+525579388566" className="inline-flex min-h-11 items-center text-white link-underline">
              55 7938 8566
            </a>
          </p>
        </Reveal>

        <Reveal
          delay={150}
          className="relative isolate aspect-[4/3] overflow-hidden rounded-2xl border-[6px] sm:rotate-1 border-[hsl(40_80%_99%)] bg-card shadow-2xl lg:aspect-square"
        >
          <BranchMap branch={branch} />
          {/* Tinte cálido como overlay: un `filter` sobre el propio iframe hace que algunos
              navegadores móviles lo pinten en un recuadro parcial */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[hsl(35_70%_55%/0.14)] mix-blend-multiply"
          />
        </Reveal>
      </div>
    </section>
  )
}

/**
 * El mapa embebido de Google mide su lienzo una sola vez, al cargar, y no vuelve a medirlo
 * si el iframe cambia de tamaño: se queda dibujado en un recuadro y deja el resto en blanco.
 * Observamos la caja real del iframe (no la ventana, que no cambia al rotar el teléfono,
 * cruzar un breakpoint o redimensionar un panel de previsualización) y lo remontamos
 * cuando su tamaño cambia y se estabiliza.
 */
function BranchMap({ branch }: { branch: Branch }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<string | null>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const measure = () => {
      const { width, height } = el.getBoundingClientRect()
      // Redondeamos a 8px para no remontar por diferencias de subpíxel
      return `${Math.round(width / 8)}x${Math.round(height / 8)}`
    }

    let timer: ReturnType<typeof setTimeout>
    const observer = new ResizeObserver(() => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        setSize((current) => {
          const next = measure()
          return next === current ? current : next
        })
      }, 250)
    })

    observer.observe(el)
    setSize(measure())

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  return (
    <div ref={containerRef} className="absolute inset-0">
      {/* El tamaño va en la `key`: cualquier cambio de caja fuerza un iframe nuevo, que
          mide de cero. Hasta la primera medida no montamos nada. */}
      {size !== null && (
        <iframe
          key={`${branch.id}-${size}`}
          src={`${mapUrl(branch.address)}&output=embed`}
          className="h-full w-full"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={`Mapa de la sucursal ${branch.name}`}
        />
      )}
    </div>
  )
}
