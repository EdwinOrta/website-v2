"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import Image from "next/image"

// Mismo orden en que aparecen las secciones en la página
const navLinks = [
  { label: "Clases", href: "#curso" },
  { label: "Comunidad", href: "#comunidad" },
  { label: "Horarios", href: "#precios" },
  { label: "Reseñas", href: "#resenas" },
  { label: "Preguntas", href: "#faq" },
  { label: "Sucursales", href: "#sucursales" },
]

const WHATSAPP = "https://wa.me/525579388566"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  // Con el menú móvil abierto, el encabezado conserva el mismo diseño que al hacer scroll
  const scrolled = pastHero || isOpen

  // Cambia el estilo de la barra al pasar del hero
  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight - 100)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  // Bloquea el scroll mientras el menu movil esta abierto y permite cerrarlo con Escape
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [isOpen])

  // Marca en el menú la sección que se está leyendo (la que cruza el centro de la pantalla)
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
          else setActive((current) => (current === `#${entry.target.id}` ? null : current))
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? `border-b border-border text-foreground ${
                isOpen ? "bg-background" : "bg-background/85 backdrop-blur-md"
              }`
            : "border-b border-transparent text-white"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <a href="#inicio" onClick={() => setIsOpen(false)} className="flex min-h-11 items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white">
              <Image
                src="/logo.webp?v=2"
                alt=""
                width={60}
                height={60}
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-serif text-xl">Somos Candela</span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            <ul className="flex items-center gap-7 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={active === link.href ? "true" : undefined}
                    className="relative py-2 opacity-75 transition-opacity duration-150 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.23,1,0.32,1)] hover:opacity-100 aria-[current]:opacity-100 aria-[current]:after:scale-x-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn px-5 py-2 ${
                scrolled ? "bg-foreground text-background hover:bg-foreground/85" : "bg-white text-foreground hover:bg-white/90"
              }`}
            >
              Inscríbete
            </a>
          </div>

          <button
            onClick={() => setIsOpen((open) => !open)}
            className="-mr-2 flex h-11 w-11 items-center justify-center transition-transform duration-150 ease-out active:scale-90 lg:hidden"
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Menú móvil: se abre de derecha a izquierda y sus opciones entran en cascada */}
      <div
        inert={!isOpen}
        className={`fixed inset-0 z-[45] flex h-dvh flex-col overflow-y-auto bg-background pt-16 transition-[clip-path,visibility] duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none lg:hidden ${
          isOpen
            ? "visible [clip-path:inset(0_0_0_0)]"
            : "invisible [clip-path:inset(0_0_0_100%)]"
        }`}
        aria-hidden={!isOpen}
      >
        <nav className="flex flex-1 flex-col justify-center px-5">
          <ul className="border-t border-border">
            {navLinks.map((link, i) => (
              <li
                key={link.href}
                className={`border-b border-border transition-[opacity,transform] motion-reduce:transition-none ${
                  isOpen
                    ? "translate-x-0 opacity-100 duration-500 ease-out"
                    : "translate-x-8 opacity-0 duration-200 ease-out"
                }`}
                style={{
                  // Entran de arriba hacia abajo desde la derecha y salen en orden inverso
                  transitionDelay: isOpen
                    ? `${200 + i * 60}ms`
                    : `${(navLinks.length - 1 - i) * 25}ms`,
                }}
              >
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={active === link.href ? "true" : undefined}
                  className="group block py-4"
                >
                  <span className="block font-serif text-4xl leading-none transition-colors group-hover:text-primary group-active:text-primary group-aria-[current]:text-primary">
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className={`px-5 pb-8 transition-[opacity,transform] motion-reduce:transition-none ${
            isOpen
              ? "translate-x-0 opacity-100 duration-500 ease-out"
              : "translate-x-8 opacity-0 duration-200 ease-out"
          }`}
          style={{ transitionDelay: isOpen ? `${200 + navLinks.length * 60}ms` : "0ms" }}
        >
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full py-4 text-base"
          >
            Inscríbete por WhatsApp
          </a>
          <p className="mt-4 text-center font-brush text-lg text-secondary">
            Mixcoac · Azcapotzalco
          </p>
        </div>

        {/* Franja de mosaico al pie del menú */}
        <div aria-hidden="true" className="bg-mosaico h-7 shrink-0 border-t-[3px] border-primary" />
      </div>
    </>
  )
}
