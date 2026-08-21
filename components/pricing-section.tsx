"use client"

import { Calendar, Clock, MapPin, Users, User, MessageCircle } from "lucide-react"
import { useScrollReveal, useStaggerReveal } from "@/hooks/use-scroll-reveal"

const courses = [
  {
    title: "Salsa Sabados",
    level: "Taller para principiantes",
    location: "Sucursal Mixcoac",
    schedule: ["12:00 PM - 2:00 PM"],
    oldPriceIndividual: 1300,
    newPriceIndividual: 650,
    oldPricePair: 2200,
    newPricePair: 1100,
    startDate: "29 Agosto 2026",
    accent: "primary" as const,
  },
  {
    title: "Salsa Domingos",
    level: "Taller para principiantes",
    location: "Sucursal Mixcoac",
    schedule: ["11:00 AM - 1:00 PM"],
    oldPriceIndividual: 1300,
    newPriceIndividual: 650,
    oldPricePair: 2200,
    newPricePair: 1100,
    startDate: "30 Agosto 2026",
    accent: "secondary" as const,
  },
  {
    title: "Salsa Lunes y Miercoles",
    level: "Taller para principiantes",
    location: "Sucursal Mixcoac",
    schedule: ["8:00 PM - 9:30 PM"],
    oldPriceIndividual: 1300,
    newPriceIndividual: 650,
    oldPricePair: 2200,
    newPricePair: 1100,
    startDate: "31 Agosto 2026",
    accent: "accent" as const,
  },
  {
    title: "Salsa Martes y Jueves",
    level: "Taller para principiantes",
    location: "Sucursal Mixcoac y Azcapotzalco",
    schedule: ["8:00 PM - 9:30 PM"],
    oldPriceIndividual: 1300,
    newPriceIndividual: 650,
    oldPricePair: 2200,
    newPricePair: 1100,
    startDate: "01 Septiembre 2026",
    accent: "primary" as const,
  },
]

const accentStyles = {
  primary: {
    bar: "bg-gradient-to-r from-primary via-accent to-secondary",
    badge: "bg-primary/15 text-primary",
    icon: "text-primary",
    iconBg: "bg-primary/15",
    pairIconBg: "bg-secondary/15",
    pairIcon: "text-secondary",
    priceColor: "text-primary",
    pairPriceColor: "text-secondary",
    cta: "bg-primary text-primary-foreground shadow-primary/25",
  },
  secondary: {
    bar: "bg-gradient-to-r from-secondary via-accent to-primary",
    badge: "bg-secondary/15 text-secondary",
    icon: "text-secondary",
    iconBg: "bg-secondary/15",
    pairIconBg: "bg-primary/15",
    pairIcon: "text-primary",
    priceColor: "text-secondary",
    pairPriceColor: "text-primary",
    cta: "bg-secondary text-secondary-foreground shadow-secondary/25",
  },
  accent: {
    bar: "bg-gradient-to-r from-accent via-secondary to-primary",
    badge: "bg-accent/20 text-gold",
    icon: "text-gold",
    iconBg: "bg-accent/20",
    pairIconBg: "bg-primary/15",
    pairIcon: "text-primary",
    priceColor: "text-gold",
    pairPriceColor: "text-primary",
    cta: "bg-accent text-accent-foreground shadow-accent/30",
  },
}

function formatCurrency(value: number) {
  return `$${value.toLocaleString("es-MX")}`
}

export default function PricingSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { containerRef: cardsRef, visibleItems } = useStaggerReveal(courses.length)

  return (
    <section id="precios" className="relative scroll-mt-24 overflow-hidden bg-background pb-16 pt-20 md:pb-16 md:pt-28">
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -top-24 -right-32 h-96 w-96 rounded-full bg-secondary/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-14 md:mb-16 transition-all duration-700 ease-out ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-sm uppercase tracking-[0.25em] text-primary font-semibold mb-3">
            Nuestros Talleres
          </p>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance">
            Elige tu{" "}
            <span className="font-dancing text-4xl md:text-6xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              horario ideal
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
            Todos nuestros talleres incluyen el mismo programa completo de salsa para
            principiantes. Solo elige el horario que mejor se adapte a ti.
          </p>
        </div>

        {/* Course cards */}
        <div ref={cardsRef} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {courses.map((course, index) => {
            const styles = accentStyles[course.accent]
            return (
              <div
                key={course.title}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-card shadow-xl shadow-black/10 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 ${
                  visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <div className={`h-1.5 w-full ${styles.bar}`} />

                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="mb-5">
                    <h3 className="text-xl font-bold text-foreground">{course.title}</h3>
                    <span
                      className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${styles.badge}`}
                    >
                      {course.level}
                    </span>
                  </div>

                  <div className="mb-6 flex flex-col gap-3">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <MapPin size={16} className={`flex-shrink-0 ${styles.icon}`} />
                      <span>{course.location}</span>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Clock size={16} className={`mt-0.5 flex-shrink-0 ${styles.icon}`} />
                      <div className="flex flex-col gap-0.5">
                        {course.schedule.map((s) => (
                          <span key={s}>{s}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Calendar size={16} className={`flex-shrink-0 ${styles.icon}`} />
                      <span>
                        Inicia:{" "}
                        <span className="font-semibold text-foreground">{course.startDate}</span>
                      </span>
                    </div>
                  </div>

                  <div className="mb-6 flex flex-1 flex-col gap-4">
                    <div className="flex items-center justify-between rounded-2xl bg-muted/50 p-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-full ${styles.iconBg}`}
                        >
                          <User size={16} className={styles.icon} />
                        </div>
                        <span className="text-sm font-medium text-foreground">Individual</span>
                      </div>
                      <p className={`font-serif text-xl font-bold ${styles.priceColor}`}>
                        {formatCurrency(course.oldPriceIndividual)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between rounded-2xl bg-muted/50 p-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-full ${styles.pairIconBg}`}
                        >
                          <Users size={16} className={styles.pairIcon} />
                        </div>
                        <span className="text-sm font-medium text-foreground">En pareja</span>
                      </div>
                      <p className={`font-serif text-xl font-bold ${styles.pairPriceColor}`}>
                        {formatCurrency(course.oldPricePair)}
                      </p>
                    </div>
                  </div>

                  <a
                    href="https://wa.me/525579388566"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold shadow-md transition-all hover:brightness-110 ${styles.cta}`}
                  >
                    <MessageCircle size={16} />
                    Reservar mi lugar
                  </a>
                </div>
              </div>
            )
          })}
        </div>

        <p className="mx-auto mt-10 max-w-lg text-center text-sm leading-relaxed text-muted-foreground">
          Todos los precios son en MXN. Puedes apartar tu lugar pagando en Oxxo, realizando una
          transferencia bancaria, con tarjetas de credito o pagando directo en nuestra sucursal.
        </p>
      </div>
    </section>
  )
}