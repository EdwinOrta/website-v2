import { Instagram, Facebook, Music2, Youtube } from "lucide-react"
import Image from "next/image"
import TileBand from "@/components/tile-band"

const socials = [
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/somoscandelaypicapica/" },
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/Somoscandelaypicapica/" },
  { icon: Music2, label: "TikTok", href: "https://www.tiktok.com/@somoscandelaypica" },
  { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/channel/UCnqHGjnmi1YHS5E8srNYI0A" },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <TileBand />
      <div className="container-page pb-28 pt-12 lg:pb-12">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div className="max-w-sm">
            <a href="#inicio" className="inline-flex items-center gap-3">
              <Image
                src="/logo.webp?v=2"
                alt="Somos Candela y Pica Pica"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full bg-white object-contain"
              />
              <span className="font-serif text-xl">
                Somos Candela{" "}
                <span className="font-brush text-[hsl(43_90%_62%)]">y Pica Pica</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/65">
              La escuela de baile donde el ritmo, la comunidad y la pasión se encuentran. Ven y
              siente la salsa.
            </p>
          </div>

          <div className="flex gap-1">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-12 w-12 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white active:bg-white/15"
              >
                <s.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-8 border-t border-white/15 pt-6 text-center text-xs text-white/50 md:text-left">
          © 2026 Somos Candela y Pica Pica
        </p>
      </div>
    </footer>
  )
}
