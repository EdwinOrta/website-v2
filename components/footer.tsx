"use client"

import { Instagram, Facebook, Music2, Youtube, MessageCircle } from "lucide-react"
import Image from "next/image"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const links = [
  { label: "Nuestro Curso", href: "#curso" },
  { label: "Comunidad", href: "#comunidad" },
  { label: "Reseñas", href: "#resenas" },
  { label: "Horarios y Precios", href: "#precios" },
  { label: "Sucursales", href: "#sucursales" },
  { label: "Preguntas Frecuentes", href: "#faq" },
]

const socials = [
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/somoscandelaypicapica/" },
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/Somoscandelaypicapica/" },
  { icon: Music2, label: "TikTok", href: "https://www.tiktok.com/@somoscandelaypica" },
  { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/channel/UCnqHGjnmi1YHS5E8srNYI0A" },
]

export default function Footer() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 })

  return (
    <footer className="bg-[hsl(160,35%,12%)]">
      <div className="h-1 bg-gradient-to-r from-primary via-accent to-secondary" />
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 py-14 transition-all duration-700 ease-out md:py-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#inicio" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-white/30">
                <Image
                  src="/logo.webp"
                  alt="Somos Candela y Pica Pica"
                  width={60}
                  height={62}
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="flex flex-col leading-none">
                <span className="font-dancing text-2xl text-[hsl(38,50%,96%)]">Somos Candela</span>
                <span className="-mt-0.5 font-dancing text-xl bg-gradient-to-r from-accent to-[hsl(45,100%,70%)] bg-clip-text text-transparent">
                  y Pica Pica
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[hsl(38,25%,78%)]">
              La escuela de baile donde el ritmo, la comunidad y la pasion se encuentran. Ven y
              siente la salsa.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[hsl(38,25%,80%)] transition-all hover:border-accent hover:bg-accent hover:text-[hsl(160,35%,12%)]"
                  aria-label={s.label}
                >
                  <s.icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[hsl(38,50%,96%)]">
              Enlaces
            </h4>
            <ul className="flex flex-col gap-2.5">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-[hsl(38,25%,78%)] transition-colors hover:text-accent"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[hsl(38,50%,96%)]">
              Sucursales
            </h4>
            <ul className="flex flex-col gap-4 text-sm text-[hsl(38,25%,78%)]">
              <li>
                <p className="font-semibold text-[hsl(38,50%,96%)]">Mixcoac</p>
                <p className="leading-relaxed">Av. Revolución 918, Sta. Cruz Atoyac, CDMX</p>
              </li>
              <li>
                <p className="font-semibold text-[hsl(38,50%,96%)]">Azcapotzalco</p>
                <p className="leading-relaxed">Calle Castilla Ote. 69B, San Rafael, CDMX</p>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[hsl(38,50%,96%)]">
              Contacto
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-[hsl(38,25%,78%)]">
              <li>
                <a
                  href="tel:+525579388566"
                  className="transition-colors hover:text-[hsl(38,50%,96%)]"
                >
                  +52 55 7938 8566
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/525579388566"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-accent transition-colors hover:text-[hsl(45,100%,70%)]"
                >
                  <MessageCircle size={15} />
                  Escríbenos por WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center border-t border-white/15">
          <p className="text-xs text-[hsl(38,25%,70%)] mt-6">
            © 2026 Somos Candela y Pica Pica. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}