import { ArrowRight, MapPin } from "lucide-react"
import TileBand from "@/components/tile-band"

export default function HeroBanner() {
  return (
    <>
      <section
        id="inicio"
        className="relative flex min-h-[calc(100svh-1.75rem)] w-full items-end overflow-hidden bg-black pt-24 text-white md:min-h-[max(600px,calc(100svh-2.25rem))]"
      >
        {/* Video de fondo a pantalla completa */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          poster="/hero-poster-19s.webp"
          preload="auto"
          aria-hidden="true"
        >
          <source src="/video-home-19s.mp4" type="video/mp4" />
        </video>

        {/* Velo de legibilidad con un tinte cálido */}
        <div className="absolute inset-0 bg-[hsl(15_35%_10%/0.35)]" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[hsl(15_35%_8%/0.85)] to-transparent" />
        <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay" />

        {/* Calcomanía con el lema del logo */}
        <div className="absolute right-6 top-24 z-10 hidden rotate-6 md:block lg:right-16 lg:top-32">
          <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-dashed border-white/50 bg-primary text-center shadow-xl lg:h-44 lg:w-44">
            <span className="font-brush text-2xl leading-tight lg:text-3xl">De cero</span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/80">a la</span>
            <span className="font-brush text-2xl leading-tight text-[hsl(43_90%_62%)] lg:text-3xl">
              pista
            </span>
          </div>
        </div>

        <div className="container-page relative z-10 pb-10 md:pb-20">
          <p className="hero-in inline-block -rotate-2 font-brush text-xl text-balance text-[hsl(43_90%_62%)] sm:text-2xl" style={{ "--i": 0 } as React.CSSProperties}>
            Escuela de salsa · Mixcoac y Azcapotzalco
          </p>
          <h1 className="display hero-in mt-3 text-[3.4rem] text-balance sm:text-7xl lg:text-8xl" style={{ "--i": 1 } as React.CSSProperties}>
            Somos Candela{" "}
            <span className="inline-block -rotate-2 font-brush text-[0.82em] text-[hsl(355_85%_62%)]">
              y Pica Pica
            </span>
          </h1>
          <p className="hero-in mt-5 max-w-md text-lg leading-relaxed text-white/85 md:mt-6" style={{ "--i": 2 } as React.CSSProperties}>
            Olvida el mito de “tengo dos pies izquierdos”. Empieza desde cero, sin pareja, y sal
            bailando.
          </p>
          {/* En móvil los dos botones ocupan todo el ancho, al alcance del pulgar */}
          <div className="hero-in mt-7 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-9" style={{ "--i": 3 } as React.CSSProperties}>
            <a href="#precios" className="btn-primary">
              Ver horarios
              <ArrowRight size={16} />
            </a>
            <a
              href="https://wa.me/525579388566"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              Escríbenos por WhatsApp
            </a>
          </div>
          <p className="hero-in mt-5 flex flex-wrap items-center gap-2 text-sm text-white/75 md:mt-8" style={{ "--i": 4 } as React.CSSProperties}>
            <span className="text-white/60">Sucursales:</span>
            {[
              { label: "Mixcoac", href: "#sucursal-mixcoac" },
              { label: "Azcapotzalco", href: "#sucursal-azcapotzalco" },
            ].map((b) => (
              <a
                key={b.href}
                href={b.href}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-3 text-white/90 sm:px-4 backdrop-blur-sm transition-colors duration-150 hover:border-white/50 hover:text-white active:bg-white/15"
              >
                <MapPin size={14} aria-hidden="true" />
                {b.label}
              </a>
            ))}
          </p>
        </div>
      </section>
      <TileBand />
    </>
  )
}
