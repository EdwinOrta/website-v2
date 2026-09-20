"use client"

import { MapPin, Clock, Phone, ExternalLink } from "lucide-react"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"

interface LocationInfo {
  name: string
  address: string
  hours: string
  monthlyHours?: string
  phone: string
  mapUrl: string
}

const locations: LocationInfo[] = [
  {
    name: "Mixcoac",
    address: "Av. Revolución 918, Sta. Cruz Atoyac, C.P. 03310, CDMX, México.",
    hours: "Talleres: Lun a Jue 8:00-9:30 PM · Sáb 12:00-2:00 PM · Dom 11:00 AM-1:00 PM",
    monthlyHours:
      "Planes mensuales: Lun y Mié 7:00-8:00 y 9:30-10:30 PM · Vie 7:00-8:00 PM · Sáb 12:00-1:30 PM · Dom 12:30-2:00 y 1:00-2:00 PM",
    phone: "55 7938 8566",
    mapUrl:
      "https://maps.google.com/maps?q=Av.%20Revoluci%C3%B3n%20918%2C%20Santa%20Cruz%20Atoyac%2C%20Mexico%20City&output=embed",
  },
  {
    name: "Azcapotzalco",
    address: "Calle Castilla Ote. 69B, San Rafael, C.P. 02900, CDMX, México.",
    hours: "Talleres: Martes y Jueves 8:00-9:30 PM",
    phone: "55 7938 8566",
    mapUrl:
      "https://maps.google.com/maps?q=Calle%20Castilla%20Ote.%2069B%2C%20San%20Rafael%2C%20Mexico%20City&output=embed",
  },
]

export default function LocationsSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { containerRef: cardsRef, visibleItems } = useStaggerReveal(locations.length, {
    threshold: 0.1,
  })

  return (
    <section id="sucursales" className="relative scroll-mt-24 overflow-hidden bg-card py-20 md:py-28">
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-secondary/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-14 md:mb-16 transition-all duration-700 ease-out ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-sm uppercase tracking-[0.25em] text-secondary font-semibold mb-3">
            Sucursales
          </p>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance">
            <span className="font-dancing text-4xl md:text-6xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Encuéntranos
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
            Dos espacios disenados para que vivas la mejor experiencia de baile.
          </p>
        </div>

        {/* Location cards */}
        <div ref={cardsRef} className="flex flex-col gap-6">
          {locations.map((location, index) => (
            <div
              key={location.name}
              className={`group grid overflow-hidden rounded-3xl border border-foreground/10 bg-background transition-all duration-500 ease-out hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/15 md:grid-cols-[1fr_minmax(320px,42%)] ${
                visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="flex flex-col justify-center gap-5 p-6 md:p-10">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15">
                    <MapPin size={18} className="text-primary" />
                  </span>
                  <h3 className="font-dancing text-4xl text-foreground md:text-5xl">
                    {location.name}
                  </h3>
                </div>

                <div className="flex flex-col gap-3 text-sm text-muted-foreground">
                  <p className="flex items-start gap-2.5">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-primary" />
                    {location.address}
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Clock size={15} className="mt-0.5 shrink-0 text-primary" />
                    {location.hours}
                  </p>
                  {location.monthlyHours && (
                    <p className="flex items-start gap-2.5">
                      <Clock size={15} className="mt-0.5 shrink-0 text-primary" />
                      {location.monthlyHours}
                    </p>
                  )}
                  <p className="flex items-start gap-2.5">
                    <Phone size={15} className="mt-0.5 shrink-0 text-primary" />
                    <a
                      href={`tel:${location.phone.replace(/\s/g, "")}`}
                      className="transition-colors hover:text-foreground"
                    >
                      {location.phone}
                    </a>
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
                  >
                    Como llegar
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href={`tel:${location.phone.replace(/\s/g, "")}`}
                    className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-foreground/35"
                  >
                    Llamar
                  </a>
                </div>
              </div>

              <div className="relative min-h-[280px] md:min-h-0">
                <iframe
                  src={location.mapUrl}
                  width="100%"
                  height="100%"
                  className="absolute inset-0 h-full w-full"
                  style={{ border: 0, filter: "grayscale(20%) contrast(1.05)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Mapa ${location.name}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}