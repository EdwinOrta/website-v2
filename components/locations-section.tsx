"use client"

import { MapPin, Clock, Phone, ExternalLink } from "lucide-react"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"

const locations = [
  {
    name: "Mixcoac",
    address: "Av. Revolución 918, Sta. Cruz Atoyac, C.P. 03310, CDMX, México.",
    hours: "Sábados 4:00-8:00 PM · Miércoles 6:00-10:00 PM · Domingos 1:30-5:30 PM",
    phone: "55 7938 8566",
    mapUrl:
      "https://maps.google.com/maps?q=Av.%20Revoluci%C3%B3n%20918%2C%20Santa%20Cruz%20Atoyac%2C%20Mexico%20City&output=embed",
  },
  {
    name: "Azcapotzalco",
    address: "Calle Castilla Ote. 69B, San Rafael, C.P. 02900, CDMX, México.",
    hours: "Domingos 1:30-5:30 PM",
    phone: "55 7938 8566",
    mapUrl:
      "https://maps.google.com/maps?q=Calle%20Castilla%20Ote.%2069B%2C%20San%20Rafael%2C%20Mexico%20City&output=embed",
  },
]

export default function LocationsSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { containerRef: cardsRef, visibleItems } = useStaggerReveal(locations.length)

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
        <div ref={cardsRef} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {locations.map((location, index) => (
            <div
              key={location.name}
              className={`group relative flex flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-background p-6 transition-all duration-500 ease-out hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/20 md:p-8 ${
                visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 ring-1 ring-primary/20 transition-all group-hover:from-primary group-hover:to-secondary">
                  <MapPin size={24} className="text-primary transition-colors group-hover:text-white" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">{location.name}</h3>
              </div>

              <div className="mb-6 flex flex-col gap-3.5">
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                  <p className="text-sm leading-relaxed text-muted-foreground">{location.address}</p>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                  <p className="text-sm leading-relaxed text-muted-foreground">{location.hours}</p>
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                  <a
                    href={`tel:${location.phone.replace(/\s/g, "")}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {location.phone}
                  </a>
                </div>
              </div>

              <div className="mt-auto">
                <div className="h-52 overflow-hidden rounded-2xl border border-white/10 md:h-56">
                  <iframe
                    src={location.mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "grayscale(20%) contrast(1.05)" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Mapa ${location.name}`}
                  />
                </div>
                <a
                  href={location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-accent"
                >
                  Como llegar
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}