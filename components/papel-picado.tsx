const flagColors = [
  "bg-primary",
  "bg-[hsl(38,55%,90%)]",
  "bg-secondary",
  "bg-accent",
]

function FlagRow({
  start = 0,
  flagClass = "w-10 h-12 md:w-12 md:h-14",
}: {
  start?: number
  flagClass?: string
}) {
  return (
    <div className="flex w-full overflow-hidden">
      {Array.from({ length: 72 }).map((_, i) => (
        <span
          key={i}
          className={`${flagClass} shrink-0 ${flagColors[(i + start) % flagColors.length]} [clip-path:polygon(0_0,100%_0,50%_100%)]`}
        />
      ))}
    </div>
  )
}

export default function PapelPicado() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-30 select-none">
      <div className="animate-sway -mx-6 origin-top">
        <div className="h-0.5 w-full bg-foreground/25" />
        <FlagRow start={0} />
      </div>
      <div className="animate-sway-slow -mx-3 mt-8 origin-top pl-5 opacity-80 md:mt-10">
        <div className="h-0.5 w-full bg-foreground/15" />
        <FlagRow start={2} flagClass="w-8 h-9 md:w-9 md:h-10" />
      </div>
    </div>
  )
}