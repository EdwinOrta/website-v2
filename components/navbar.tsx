"use client"

import { useState, useEffect, useRef } from "react"
import { Menu, X } from "lucide-react"
import Image from "next/image"

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Curso", href: "#curso" },
  { label: "Comunidad", href: "#comunidad" },
  { label: "Precios", href: "#precios" },
  { label: "Sucursales", href: "#sucursales" },
  { label: "Reseñas", href: "#resenas" },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-md border-b border-border shadow-sm">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between h-16">
          <a href="#inicio" className="flex items-center gap-2">
            <Image src="/logo.webp" alt="Logo" width={60} height={62} style={{ width: "60px", height: "62px" }} />
              <span className="hidden min-[1000px]:block text-2xl font-bold font-dancing text-purple-600">Somos Candela y Pica Pica</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-foreground/70 hover:text-primary transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/525579388566"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-semibold hover:brightness-110 transition-all shadow-md shadow-primary/25"
            >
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
      <div className={`md:hidden bg-card border-t border-border overflow-hidden transition-all duration-300 ease-in-out ${
        isOpen ? "max-h-screen opacity-100 shadow-lg" : "max-h-0 opacity-0"
      }`}>
          <div className="flex flex-col px-4 py-4 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base text-foreground/70 hover:text-primary transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/525579388566"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-5 py-3 rounded-full text-sm font-semibold text-center hover:brightness-110 transition-all shadow-md shadow-primary/25"
            >
              Inscribete
            </a>
          </div>
        </div>
    </nav>
  )
}
