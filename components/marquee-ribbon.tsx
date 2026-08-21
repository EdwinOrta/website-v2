import { Sparkles } from "lucide-react"

const words = [
  "Salsa",
  "¡Viva México!",
  "Fiesta",
  "Ritmo",
  "Comunidad",
  "Papel Picado",
  "Buen Vibra",
  "¡A la Rumba!",
]

const wordColors = ["text-primary", "text-secondary", "text-gold"]

export default function MarqueeRibbon() {
  const set = [...words, ...words]

  return (
    <div className="relative z-20 -mt-8 overflow-hidden py-4 md:-mt-10 md:py-5" aria-hidden="true">
      <div className="-rotate-1 scale-[1.04] shadow-xl shadow-black/15">
        <div className="h-1 w-full bg-gradient-to-r from-primary via-accent to-secondary" />
        <div className="overflow-hidden bg-card py-3.5 md:py-4">
          <div className="flex w-max animate-marquee">
            {[...set, ...set].map((word, i) => (
              <span key={i} className="mx-4 flex items-center gap-8 md:mx-6">
                <span
                  className={`whitespace-nowrap font-serif text-base md:text-xl font-bold uppercase tracking-[0.2em] ${
                    wordColors[i % wordColors.length]
                  }`}
                >
                  {word}
                </span>
                <Sparkles size={15} className="shrink-0 text-accent" />
              </span>
            ))}
          </div>
        </div>
        <div className="h-1 w-full bg-gradient-to-r from-secondary via-accent to-primary" />
      </div>
    </div>
  )
}