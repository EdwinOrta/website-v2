"use client"

import type { ElementType, ReactNode, CSSProperties } from "react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

/**
 * Entrada sutil al hacer scroll: un desplazamiento corto y un fundido.
 * Con `delay` (ms) se escalona sin depender de temporizadores.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  className = "",
  delay = 0,
  style,
}: {
  children: ReactNode
  as?: ElementType
  className?: string
  delay?: number
  style?: CSSProperties
}) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.12 })
  return (
    <Tag
      ref={ref}
      className={`reveal transition-[opacity,transform] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  )
}
