"use client"

import { useState, useEffect, useRef } from "react"
import { PROMO_ACTIVE, PROMO_END_DATE, PROMO_DISCOUNT, PROMO_LABEL } from "@/lib/promo"

function getTimeRemaining(endDate: Date) {
  const now = new Date()
  const diff = endDate.getTime() - now.getTime()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: false,
  }
}

function pad(n: number) {
  return String(n).padStart(2, "0")
}

const END_LABEL = PROMO_END_DATE.toLocaleDateString("es-MX", { day: "numeric", month: "long" })

function Unit({ value, label, compact }: { value: number; label: string; compact: boolean }) {
  const text = pad(value)
  return (
    <span className="flex items-baseline gap-1">
      <span
        key={text}
        className={`animate-tick font-semibold tabular-nums ${
          compact ? "text-sm" : "text-xl"
        }`}
      >
        {text}
      </span>
      <span className="text-xs text-white/60">
        {label}
      </span>
    </span>
  )
}

export default function PromoBanner() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, expired: false })
  const [mounted, setMounted] = useState(false)
  const [isSticky, setIsSticky] = useState(false)
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    setTime(getTimeRemaining(PROMO_END_DATE))
    const interval = setInterval(() => {
      setTime(getTimeRemaining(PROMO_END_DATE))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) return
    const observer = new IntersectionObserver(
      ([entry]) => setIsSticky(!entry.isIntersecting),
      { rootMargin: "-64px 0px 0px 0px", threshold: 0 }
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [mounted])

  if (!PROMO_ACTIVE || time.expired) return null

  const units = (
    <>
      <Unit value={time.days} label="d" compact={isSticky} />
      <Unit value={time.hours} label="h" compact={isSticky} />
      <Unit value={time.minutes} label="m" compact={isSticky} />
      <Unit value={time.seconds} label="s" compact={isSticky} />
    </>
  )

  return (
    <>
      <div ref={sentinelRef} className="h-0" />

      <section
        id="promo"
        aria-label={`Promoción ${PROMO_LABEL}`}
        className={`sticky top-16 z-40 bg-primary text-primary-foreground transition-[padding] duration-300 ${
          mounted ? "animate-slide-down" : "-translate-y-full opacity-0"
        } ${isSticky ? "py-2" : "py-5"}`}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 sm:flex-row md:px-8">
          <p className={`text-center sm:text-left ${isSticky ? "text-xs" : "text-sm md:text-base"}`}>
            <span className="font-medium">
              {PROMO_LABEL} · {Math.round(PROMO_DISCOUNT * 100)}% de descuento
            </span>
            {!isSticky && (
              <span className="mt-0.5 block text-white/75">Termina el {END_LABEL}.</span>
            )}
          </p>
          <div className="flex items-baseline gap-4" aria-live="off">
            {units}
          </div>
        </div>
      </section>
    </>
  )
}
