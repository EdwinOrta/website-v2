"use client"

import { MapPin, Clock, Phone } from "lucide-react"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"

const locations = [
  {
    name: "Sucursal Mixcoac",
    address: "Av. Revolución 918 03920, Sta Cruz Atoyac, 03310 Ciudad de México, CDMX",
    phone: "+52 5579388566",
    hours: "Lunes a Jueves: 6pm - 10pm | Sábados: 10am - 6pm | Domingos: 10am - 1pm",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7527.796331892546!2d-99.19031522301974!3d19.373561581893295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ffb3b82e4ff1%3A0xf7e0efbedc018182!2sSomos%20Candela%20y%20Pica%20Pica!5e0!3m2!1ses-419!2sus!4v1740808679897!5m2!1ses-419!2sus",
  },
  {
    name: "Sucursal Azcapotzalco",
    address: "Calle Castilla Ote. 69B, San Rafael, Azcapotzalco, 02010 Ciudad de México, CDMX",
    phone: "+52 5579388566",
    hours: "Martes y Jueves: 7pm - 10pm",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7522.633621002793!2d-99.188175!3d19.485001!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff6ac6955739%3A0x41dfee879ff6316c!2sSomos%20Candela%20y%20Pica%20Pica!5e0!3m2!1ses!2smx!4v1740864318238!5m2!1ses!2smx",
  },
]

export default function LocationsSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { containerRef: cardsRef, visibleItems } = useStaggerReveal(locations.length)

  return (
    <section id="sucursales" className="py-20 md:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-14 md:mb-20 transition-all duration-700 ease-out ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-sm uppercase tracking-[0.25em] text-secondary font-semibold mb-3">
            Sucursales
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground text-balance">
            Encuéntranos
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Dos espacios diseñados para que vivas la mejor experiencia de baile.
          </p>
        </div>

        {/* Location cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {locations.map((location, index) => (
            <div
              key={location.name}
              className={`relative flex flex-col bg-background border border-border rounded-3xl p-8 md:p-10 hover:border-primary/40 hover:shadow-xl transition-all group duration-500 ease-out ${
                visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <MapPin className="text-primary group-hover:text-primary-foreground transition-colors" size={24} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-foreground">{location.name}</h3>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-primary mt-1 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground leading-relaxed">{location.address}</p>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={16} className="text-primary mt-1 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground leading-relaxed">{location.hours}</p>
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={16} className="text-primary mt-1 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground leading-relaxed">{location.phone}</p>
                </div>
              </div>

              <div className="mt-auto pt-8">
              <div className="rounded-2xl overflow-hidden border border-border h-52">
                <iframe
                  src={location.mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Mapa ${location.name}`}
                />
              </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
