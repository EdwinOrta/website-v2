"use client"

import { useState, useEffect } from "react"
import { Menu, X, Flame } from "lucide-react"
import Image from "next/image"

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Curso", href: "#curso" },
  { label: "Comunidad", href: "#comunidad" },
  { label: "Horarios", href: "#precios" },
  { label: "Sucursales", href: "#sucursales" },
  { label: "Reseñas", href: "#resenas" },
  { label: "Preguntas Frecuentes", href: "#faq" },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Cambia el estilo de la barra al pasar del hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight - 100)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  // Bloquea el scroll mientras el menu movil esta abierto
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-foreground/10 bg-background/90 shadow-lg shadow-black/5 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between">
            <a href="#inicio" className="group flex items-center gap-2.5">
              <div
                className={`flex h-11 w-11 items-center justify-center overflow-hidden rounded-full ring-1 transition-all duration-500 group-hover:ring-primary/60 ${
                  scrolled
                    ? "bg-card/80 ring-foreground/15"
                    : "bg-white/15 ring-white/30 backdrop-blur-md"
                }`}
              >
                <Image
                  src="/logo.webp?v=2"
                  alt="Somos Candela y Pica Pica"
                  width={60}
                  height={60}
                  className="h-full w-full object-contain"
                />
              </div>
              {/* Nombre de la escuela: aparece al hacer scroll */}
              <span
                className={`flex flex-col overflow-hidden leading-none transition-all duration-500 ${
                  scrolled
                    ? "max-w-xs translate-x-0 opacity-100"
                    : "max-w-0 -translate-x-2 opacity-0"
                }`}
              >
                <span className="whitespace-nowrap font-dancing text-2xl text-foreground">
                  Somos Candela
                </span>
                <span className="-mt-0.5 whitespace-nowrap bg-gradient-to-r from-primary to-accent bg-clip-text font-dancing text-xl text-transparent">
                  y Pica Pica
                </span>
              </span>
            </a>

            {/* Nav de escritorio */}
            <div className="hidden items-center gap-7 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-gradient-to-r after:from-primary after:to-accent after:transition-all after:duration-300 hover:after:w-full ${
                    scrolled
                      ? "text-foreground/70 hover:text-foreground"
                      : "text-background/80 hover:text-background"
                  }`}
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
                Inscríbete
              </a>
            </div>

            {/* Boton mobile */}
            <button
              onClick={() => setIsOpen(true)}
              className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors md:hidden ${
                scrolled ? "text-foreground hover:bg-foreground/5" : "text-background hover:bg-white/10"
              }`}
              aria-label="Abrir menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Menu mobile: pantalla completa, entra de derecha a izquierda */}
      <div
        className={`fixed inset-0 z-[60] flex h-dvh w-full flex-col bg-background transition-transform duration-500 ease-out md:hidden ${
          isOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        {/* Encabezado del menu */}
        <div className="flex items-center justify-between px-5 pt-4">
          <a href="#inicio" onClick={() => setIsOpen(false)} className="flex items-center gap-2.5">
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-card ring-1 ring-foreground/15">
              <Image
                src="/logo.webp?v=2"
                alt="Somos Candela y Pica Pica"
                width={60}
                height={60}
                className="h-full w-full object-contain"
              />
            </div>
            <span className="flex flex-col leading-none">
              <span className="font-dancing text-2xl text-foreground">Somos Candela</span>
              <span className="-mt-0.5 bg-gradient-to-r from-primary to-accent bg-clip-text font-dancing text-xl text-transparent">
                y Pica Pica
              </span>
            </span>
          </a>
          <button
            onClick={() => setIsOpen(false)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 text-foreground transition-colors hover:bg-foreground/5"
            aria-label="Cerrar menu"
          >
            <X size={22} />
          </button>
        </div>

        {/* Enlaces */}
        <nav className="flex flex-1 flex-col justify-center px-6">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`border-b border-foreground/10 py-3.5 font-serif text-2xl font-bold text-foreground transition-all duration-500 hover:pl-2 hover:text-primary ${
                isOpen ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
              }`}
              style={{ transitionDelay: isOpen ? `${120 + i * 60}ms` : "0ms" }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="px-6 pb-10">
          <a
            href="https://wa.me/525579388566"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-base font-bold text-white shadow-lg shadow-primary/30 transition-all hover:brightness-110"
          >
            <Flame size={17} />
            Inscríbete por WhatsApp
          </a>
        </div>
      </div>
    </>
  )
}