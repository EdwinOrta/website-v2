"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import Reveal from "@/components/reveal"

interface Branch {
  id: "mixcoac" | "azcapotzalco"
  name: string
  address: string
  hours: { days: string; time: string }[]
}

const BRANCHES: Branch[] = [
  {
    id: "mixcoac",
    name: "Mixcoac",
    address: "Av. Revolución 918, Sta. Cruz Atoyac, C.P. 03310, CDMX",
    hours: [
      { days: "Lunes y miércoles", time: "8:00 – 9:30 PM" },
      { days: "Martes y jueves", time: "8:00 – 9:30 PM" },
      { days: "Sábados", time: "12:00 – 1:30 PM" },
      { days: "Domingos", time: "11:00 AM – 12:30 PM" },
    ],
  },
  {
    id: "azcapotzalco",
    name: "Azcapotzalco",
    address: "Calle Castilla Ote. 69B, San Rafael, Azcapotzalco, 02010 Ciudad de México, CDMX",
    hours: [{ days: "Martes y jueves", time: "8:00 – 9:30 PM" }],
  },
]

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
    <section id="sucursales" className="relative scroll-mt-16 overflow-hidden bg-ink py-24 text-white md:py-32">
      {/* Anclas para enlazar directo a cada sucursal */}
      {BRANCHES.map((b) => (
        <span key={b.id} id={`sucursal-${b.id}`} className="absolute top-0 scroll-mt-16" aria-hidden="true" />
      ))}
      <div aria-hidden="true" className="bg-persiana pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="bg-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="inline-block -rotate-2 font-brush text-2xl text-[hsl(43_90%_62%)]">
            Nuestras sucursales
          </p>
          <h2 className="display mt-3 text-5xl text-balance md:text-6xl">
            La pista{" "}
            <span className="inline-block -rotate-2 font-brush text-[0.88em] text-[hsl(355_85%_62%)]">
              te espera
            </span>
          </h2>

          {/* Selector de sucursal */}
          <div role="tablist" aria-label="Sucursal" className="mt-8 inline-flex rounded-full border border-white/20 p-1">
            {BRANCHES.map((b) => (
              <button
                key={b.id}
                role="tab"
                aria-selected={b.id === activeId}
                onClick={() => setActiveId(b.id)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-[color,background-color,transform] duration-200 active:scale-[0.97] ${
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
                aria-hidden={b.id !== activeId}
                className={`col-start-1 row-start-1 transition-opacity duration-300 ${
                  b.id === activeId ? "opacity-100" : "invisible opacity-0"
                }`}
              >
                <p className="text-lg text-white/75">{b.address}</p>
                <dl className="mt-8 space-y-2.5 text-sm">
                  {b.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-6 border-b border-white/15 pb-2.5">
                      <dt className="text-white/65">{h.days}</dt>
                      <dd className="tabular-nums">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="https://wa.me/525579388566"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Apartar mi lugar
            </a>
            <a
              href={mapUrl(branch.address)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              Cómo llegar
              <ArrowUpRight size={15} />
            </a>
          </div>
          <p className="mt-6 text-sm text-white/65">
            O llámanos al{" "}
            <a href="tel:+525579388566" className="text-white link-underline">
              55 7938 8566
            </a>
          </p>
        </Reveal>

        <Reveal delay={150} className="relative aspect-[4/3] rotate-1 overflow-hidden rounded-2xl border-[6px] border-[hsl(40_80%_99%)] bg-card shadow-2xl lg:aspect-square">
          <iframe
            key={branch.id}
            src={`${mapUrl(branch.address)}&output=embed`}
            className="absolute inset-0 h-full w-full"
            style={{ border: 0, filter: "sepia(25%) saturate(80%)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`Mapa de la sucursal ${branch.name}`}
          />
        </Reveal>
      </div>
    </section>
  )
}
