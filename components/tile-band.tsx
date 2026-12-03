/** Franja de mosaico hidráulico cubano, usada como separador entre secciones. */
export default function TileBand({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-mosaico h-7 border-y-[3px] border-primary md:h-9 ${className}`}
    />
  )
}
