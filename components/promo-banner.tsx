"use client"

import { useState, useEffect, useRef } from "react"

const PROMO_ACTIVE = true
const PROMO_END_DATE = new Date("2026-04-03T23:59:59")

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

function CountdownDigit({ value, label, compact = false }: { value: string; label: string; compact?: boolean }) {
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
          relative bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center
          font-bold text-white tabular-nums shadow-lg shadow-black/10 border border-white/10
          transition-all duration-300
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
      { threshold: 0 }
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
          bg-gradient-to-r from-secondary via-primary to-secondary
          transition-all duration-300
          ${mounted ? "animate-slide-down" : "opacity-0 -translate-y-full"}
          ${isSticky ? "shadow-lg" : ""}
        `}
      >
        {/* Animated shimmer overlay */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        {!isSticky && (
          <>
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent opacity-60 animate-pulse" />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent opacity-60 animate-pulse" />
          </>
        )}

        <div className={`relative mx-auto max-w-5xl px-4 flex items-center justify-center gap-3 md:gap-8 transition-all duration-300 ${
          isSticky ? "py-1.5 flex-row" : "py-5 md:py-4 flex-col md:flex-row"
        }`}>
          <div className="text-center md:text-left">
            <p className={`text-white font-bold tracking-wide leading-tight transition-all duration-300 ${
              isSticky ? "text-xs" : "text-base md:text-lg"
            }`}>
              50% de descuento en tu primer curso
            </p>
            {!isSticky && (
              <p className="text-white/80 text-xs md:text-sm font-medium mt-0.5">
                La oferta termina en:
              </p>
            )}
          </div>

          <div className="hidden md:block w-px h-6 bg-white/25" />

          <div className={`flex items-center gap-1.5 transition-all duration-300 ${
            isSticky ? "" : "md:gap-3 items-start"
          }`}>
            <CountdownDigit value={pad(time.days)} label="Dias" compact={isSticky} />
            <span className={`text-white/40 font-light transition-all duration-300 ${
              isSticky ? "text-xs" : "text-xl md:text-2xl mt-2 md:mt-3"
            }`}>:</span>
            <CountdownDigit value={pad(time.hours)} label="Hrs" compact={isSticky} />
            <span className={`text-white/40 font-light transition-all duration-300 ${
              isSticky ? "text-xs" : "text-xl md:text-2xl mt-2 md:mt-3"
            }`}>:</span>
            <CountdownDigit value={pad(time.minutes)} label="Min" compact={isSticky} />
            <span className={`text-white/40 font-light transition-all duration-300 ${
              isSticky ? "text-xs" : "text-xl md:text-2xl mt-2 md:mt-3"
            }`}>:</span>
            <CountdownDigit value={pad(time.seconds)} label="Seg" compact={isSticky} />
          </div>
        </div>
      </section>
    </>
  )
}
