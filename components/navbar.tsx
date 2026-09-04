"use client"

import { useState, useEffect, useRef } from "react"
import { Menu, X, Flame } from "lucide-react"
import Image from "next/image"

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Curso", href: "#curso" },
  { label: "Comunidad", href: "#comunidad" },
  { label: "Reseñas", href: "#resenas" },
  { label: "Horarios", href: "#precios" },
  { label: "Sucursales", href: "#sucursales" },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const solid = scrolled || isOpen

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-background/85 backdrop-blur-xl border-b border-foreground/10 shadow-lg shadow-black/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between h-16">
          <a href="#inicio" className="group flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-card/70 ring-1 ring-foreground/15 transition-all group-hover:ring-primary/60">
              <Image
                src="/logo.webp"
                alt="Somos Candela y Pica Pica"
                width={60}
                height={62}
                className="h-full w-full object-contain"
              />
            </div>
            <span className="hidden min-[1000px]:flex flex-col leading-none">
              <span className="font-dancing text-2xl text-foreground">Somos Candela</span>
              <span className="-mt-1 font-dancing text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                y Pica Pica
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-foreground/70 transition-colors hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-gradient-to-r after:from-primary after:to-accent after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/525579388566"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/30 transition-all hover:brightness-110 hover:shadow-primary/50"
            >
              <Flame size={15} className="group-hover:animate-pulse" />
              Inscribete
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground transition-transform duration-300"
            aria-label={isOpen ? "Cerrar menu" : "Abrir menu"}
          >
            <span className={`block transition-all duration-300 ${isOpen ? "rotate-90 scale-110" : "rotate-0 scale-100"}`}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <div
        className={`md:hidden overflow-hidden border-t transition-all duration-300 ease-in-out ${
          isOpen
            ? "max-h-screen bg-background/95 backdrop-blur-xl border-foreground/10 opacity-100 shadow-lg shadow-black/10"
            : "max-h-0 opacity-0 border-transparent"
        }`}
      >
        <div className="flex flex-col gap-4 px-4 py-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/525579388566"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary/30 transition-all hover:brightness-110"
          >
            <Flame size={15} />
            Inscribete
          </a>
        </div>
      </div>
    </nav>
  )
}