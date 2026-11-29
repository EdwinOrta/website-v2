"use client"

import { useState, useEffect, useRef } from "react"
import { PROMO_ACTIVE, PROMO_END_DATE } from "@/lib/promo"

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

function CountdownDigit({ value, label, compact = false }: { value: string; label?: string; compact?: boolean }) {
  const prevValue = useRef(value)
  const [tick, setTick] = useState(false)

  useEffect(() => {
    if (prevValue.current !== value) {
      setTick(true)
      prevValue.current = value
      const t = setTimeout(() => setTick(false), 400)
      return () => clearTimeout(t)
    }
  }, [value])

  return (
    <div className="flex flex-col items-center gap-0.5">
      <span
        className={`
          relative bg-black/25 rounded-lg flex items-center justify-center
          font-bold text-white tabular-nums shadow-lg shadow-black/20 border border-white/25
          ${compact ? "w-7 h-7 text-xs" : "w-11 h-11 md:w-14 md:h-14 text-lg md:text-2xl"}
          ${tick ? "animate-tick" : ""}
        `}
      >
        {value}
      </span>
      {!compact && (
        <span className="text-[10px] md:text-xs text-white/70 uppercase tracking-wider font-medium">
          {label}
        </span>
      )}
    </div>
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

  return (
    <>
      <div ref={sentinelRef} className="h-0" />

      <section
        id="promo"
        className={`
          sticky top-16 z-40 overflow-hidden
          bg-gradient-to-r from-[hsl(355,78%,26%)] via-primary to-[hsl(40,85%,40%)]
          transition-[height,box-shadow] duration-300 ease-out
          ${mounted ? "animate-slide-down" : "opacity-0 -translate-y-full"}
          ${isSticky ? "h-12 shadow-lg shadow-black/40" : "h-[160px] md:h-[112px]"}
        `}
      >
        {/* Animated shimmer overlay */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        </div>

        <div
          className={`absolute left-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent transition-opacity duration-300 ${
            isSticky ? "opacity-0" : "opacity-70 animate-pulse"
          }`}
        />
        <div
          className={`absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent transition-opacity duration-300 ${
            isSticky ? "opacity-0" : "opacity-70 animate-pulse"
          }`}
        />

        {/* Capa expandida (cuando no esta fija) */}
        <div
          className={`absolute inset-0 transition-opacity duration-300 ease-out ${
            isSticky ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="mx-auto max-w-5xl h-full px-4 flex items-center justify-center gap-3 md:gap-8 flex-col md:flex-row">
            <div className="text-center md:text-left">
              <p className="font-bold tracking-wide leading-tight text-white text-base md:text-lg">
                <span className="text-[hsl(45,100%,68%)]">¡EL BUEN FIN!</span> · <span className="text-[hsl(45,100%,68%)]">50%</span> de descuento
              </p>
              <p className="text-white/80 text-xs md:text-sm font-medium mt-0.5">
                La oferta termina el 14 de noviembre:
              </p>
            </div>
            <div className="hidden md:block w-px h-6 bg-white/30" />
            <div className="flex items-center gap-1.5 md:gap-3 md:items-start">
              <CountdownDigit value={pad(time.days)} label="Dias" />
              <span className="font-light text-white/50 text-xl md:text-2xl md:mt-3">:</span>
              <CountdownDigit value={pad(time.hours)} label="Hrs" />
              <span className="font-light text-white/50 text-xl md:text-2xl md:mt-3">:</span>
              <CountdownDigit value={pad(time.minutes)} label="Min" />
              <span className="font-light text-white/50 text-xl md:text-2xl md:mt-3">:</span>
              <CountdownDigit value={pad(time.seconds)} label="Seg" />
            </div>
          </div>
        </div>

        {/* Capa compacta (cuando esta fija) */}
        <div
          className={`absolute inset-0 transition-opacity duration-300 ease-out ${
            isSticky ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="mx-auto max-w-5xl h-full px-4 flex items-center justify-center gap-3 md:gap-8">
            <p className="font-bold tracking-wide leading-tight text-white text-xs md:text-sm">
              <span className="text-[hsl(45,100%,68%)]">¡EL BUEN FIN!</span> · <span className="text-[hsl(45,100%,68%)]">50%</span> de descuento
            </p>
            <div className="hidden md:block w-px h-5 bg-white/30" />
            <div className="flex items-center gap-1.5">
              <CountdownDigit value={pad(time.days)} compact />
              <span className="font-light text-white/50 text-xs">:</span>
              <CountdownDigit value={pad(time.hours)} compact />
              <span className="font-light text-white/50 text-xs">:</span>
              <CountdownDigit value={pad(time.minutes)} compact />
              <span className="font-light text-white/50 text-xs">:</span>
              <CountdownDigit value={pad(time.seconds)} compact />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}