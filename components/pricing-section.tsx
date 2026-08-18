"use client"

import { Calendar, Clock, MapPin, Users, User, Sparkles } from "lucide-react"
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
    startDate: "01 Agosto 2026",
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
    startDate: "02 Agosto 2026",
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
    startDate: "03 Agosto 2026",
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
    startDate: "04 Agosto 2026",
    accent: "primary" as const,
  },
]

const accentStyles = {
  primary: {
    bar: "bg-primary",
    badge: "bg-primary/10 text-primary",
    icon: "text-primary",
    iconBg: "bg-primary/10",
    pairIconBg: "bg-secondary/10",
    pairIcon: "text-secondary",
    priceColor: "text-primary",
    pairPriceColor: "text-secondary",
    cta: "bg-primary text-primary-foreground shadow-primary/20",
  },
  secondary: {
    bar: "bg-secondary",
    badge: "bg-secondary/10 text-secondary",
    icon: "text-secondary",
    iconBg: "bg-secondary/10",
    pairIconBg: "bg-primary/10",
    pairIcon: "text-primary",
    priceColor: "text-secondary",
    pairPriceColor: "text-primary",
    cta: "bg-secondary text-secondary-foreground shadow-secondary/20",
  },
  accent: {
    bar: "bg-accent",
    badge: "bg-accent/20 text-accent-foreground",
    icon: "text-accent-foreground",
    iconBg: "bg-accent/15",
    pairIconBg: "bg-primary/10",
    pairIcon: "text-primary",
    priceColor: "text-foreground",
    pairPriceColor: "text-primary",
    cta: "bg-foreground text-background shadow-foreground/20",
  },
}

function formatCurrency(value: number) {
  return `$${value.toLocaleString("es-MX")}`
}

function getDiscount(oldPrice: number, newPrice: number) {
  return Math.round(((oldPrice - newPrice) / oldPrice) * 100)
}

export default function PricingSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { containerRef: cardsRef, visibleItems } = useStaggerReveal(courses.length)

  return (
    <section id="precios" className="pt-20 pb-10 md:pt-32 md:pb-22 bg-background">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-14 md:mb-20 transition-all duration-700 ease-out ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-sm uppercase tracking-[0.25em] text-primary font-semibold mb-3">
            Nuestros Talleres
          </p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground text-balance">
            Elige tu horario ideal
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Todos nuestros talleres incluyen el mismo programa completo de salsa
            para principiantes. Solo elige el horario que mejor se adapte a ti.
          </p>
        </div>

        {/* Course cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {courses.map((course, index) => {
            const styles = accentStyles[course.accent]
            return (
              <div
                key={course.title}
                className={`relative bg-card rounded-3xl border border-border shadow-lg hover:shadow-xl hover:-translate-y-1 overflow-hidden flex flex-col transition-all duration-500 ease-out ${
                  visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                {/* Top color bar */}
                <div className={`h-2 w-full ${styles.bar}`} />

                {/* Discount badge */}
             {/*    <div className="absolute top-5 right-4">
                  <div className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
                    <Sparkles size={12} />
                    <span>{`-${getDiscount(course.oldPriceIndividual, course.newPriceIndividual)}%`}</span>
                  </div>
                </div> */}

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Title & level */}
                  <div className="mb-5">
                    <h3 className="text-xl font-bold text-foreground">
                      {course.title}
                    </h3>
                    <span
                      className={`inline-block mt-2 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${styles.badge}`}
                    >
                      {course.level}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="flex flex-col gap-3 mb-6">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <MapPin size={16} className={`${styles.icon} flex-shrink-0`} />
                      <span>{course.location}</span>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Clock size={16} className={`${styles.icon} flex-shrink-0 mt-0.5`} />
                      <div className="flex flex-col gap-0.5">
                        {course.schedule.map((s) => (
                          <span key={s}>{s}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Calendar size={16} className={`${styles.icon} flex-shrink-0`} />
                      <span>
                        {"Inicia: "}
                        <span className="font-semibold text-foreground">
                          {course.startDate}
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-border mb-6" />

                  {/* Pricing */}
                  <div className="flex flex-col gap-4 mb-6 flex-1">
                    {/* Individual price */}
                    <div className="flex items-center justify-between bg-muted/60 rounded-2xl p-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full ${styles.iconBg} flex items-center justify-center`}>
                          <User size={16} className={styles.icon} />
                        </div>
                        <span className="text-sm font-medium text-foreground">
                          Individual
                        </span>
                      </div>
                      <div className="text-right">
                    {/*     <p className="text-xs text-muted-foreground line-through">
                          {formatCurrency(course.oldPriceIndividual)}
                        </p>
                        <p className={`text-xl font-serif font-bold ${styles.priceColor}`}>
                          {formatCurrency(course.newPriceIndividual)}
                        </p> */}
                         <p className={`text-xl font-serif font-bold ${styles.priceColor}`}>
                          {formatCurrency(course.oldPriceIndividual)}
                        </p>
                      </div>
                    </div>

                    {/* Pair price */}
                    <div className="flex items-center justify-between bg-muted/60 rounded-2xl p-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full ${styles.pairIconBg} flex items-center justify-center`}>
                          <Users size={16} className={styles.pairIcon} />
                        </div>
                        <span className="text-sm font-medium text-foreground">
                          En pareja
                        </span>
                      </div>
                      <div className="text-right">
                      {/*   <p className="text-xs text-muted-foreground line-through">
                          {formatCurrency(course.oldPricePair)}
                        </p>
                        <p className={`text-xl font-serif font-bold ${styles.pairPriceColor}`}>
                          {formatCurrency(course.newPricePair)}
                        </p> */}
                        <p className={`text-xl font-serif font-bold ${styles.pairPriceColor}`}>
                          {formatCurrency(course.oldPricePair)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <a
                    href="https://wa.me/525579388566"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full text-center py-3.5 rounded-full text-sm font-bold transition-all hover:brightness-110 shadow-md ${styles.cta}`}
                  >
                    Reservar mi lugar
                  </a>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom note */}
        <p className="text-center text-sm text-muted-foreground mt-10 max-w-lg mx-auto leading-relaxed">
          Todos los precios son en MXN. El descuento aplica por tiempo limitado.
          Puedes apartar tu lugar pagando en Oxxo, realizando una transferencia bancaria, con tarjetas de crédito o pagando directo en nuestra sucursal.
        </p>
      </div>
    </section>
  )
}
