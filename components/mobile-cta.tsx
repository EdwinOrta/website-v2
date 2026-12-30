"use client"

import { useEffect, useState } from "react"

/**
 * Barra de acciones fija para móvil: en escritorio "Inscríbete" siempre está en el
 * encabezado; aquí queda al alcance del pulgar. Se oculta sobre el hero y el pie,
 * que ya tienen sus propias acciones.
 */
export default function MobileCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const targets = [document.getElementById("inicio"), document.querySelector("footer")].filter(
      (el): el is HTMLElement => el instanceof HTMLElement,
    )
    const onScreen = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target)
        else onScreen.delete(entry.target)
      }
      setVisible(onScreen.size === 0)
    })
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 px-4 pt-3 backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-md gap-3">
        <a href="#precios" className="btn-outline flex-1 bg-card">
          Ver horarios
        </a>
        <a
          href="https://wa.me/525579388566"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary flex-1"
        >
          Inscríbete
        </a>
      </div>
    </div>
  )
}
