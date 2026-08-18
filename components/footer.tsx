"use client"

import { Instagram, Facebook, Music2, Youtube } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export default function Footer() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 })

  return (
    <footer className="bg-[hsl(222,47%,11%)] text-white">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 py-12 md:py-16 transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-serif font-bold text-white">Candela y Pica Pica</h3>
            <p className="mt-3 text-sm text-white/60 leading-relaxed max-w-sm">
              La escuela de baile donde el ritmo, la comunidad y la pasion se encuentran. Ven y siente la salsa.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.instagram.com/somoscandelaypicapica/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white/60 hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.facebook.com/Somoscandelaypicapica/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white/60 hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.tiktok.com/@somoscandelaypica"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white/60 hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="TikTok"
              >
                <Music2 size={18} />
              </a>
              <a
                href="https://www.youtube.com/channel/UCnqHGjnmi1YHS5E8srNYI0A"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white/60 hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Enlaces
            </h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#curso" className="text-sm text-white/60 hover:text-white transition-colors">Nuestro Curso</a></li>
              <li><a href="#comunidad" className="text-sm text-white/60 hover:text-white transition-colors">Comunidad</a></li>
              <li><a href="#precios" className="text-sm text-white/60 hover:text-white transition-colors">Precios</a></li>
              <li><a href="#sucursales" className="text-sm text-white/60 hover:text-white transition-colors">Sucursales</a></li>
              <li><a href="#resenas" className="text-sm text-white/60 hover:text-white transition-colors">Reseñas</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Contacto
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="text-sm text-white/60">+52 55 7938 8566</li>
              <li>
                <a
                  href="https://wa.me/525579388566"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-primary transition-colors"
                >
                  Escribenos por WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex justify-center">
          <p className="text-xs text-white/40">
            {"2026 Somos Candela y Pica Pica. Todos los derechos reservados."}
          </p>
        </div>
      </div>
    </footer>
  )
}
