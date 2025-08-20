"use client"

import { useRef } from "react"
import "./Web.css"

export default function Web() {
    const ref = useRef(null)

  return (
    <section ref={ref} className="web-section">
      <div className="background-layer" />
      <div className="web-text-container">
        <h1 className="web-title">Nuestra Web</h1>
        <p className="web-text">
          En 2014 abrimos nuestra tienda online, llevando nuestros productos a todo el país. Desde entonces,
          nos destacamos por entregas rápidas, cambios flexibles y una atención al cliente cercana y personalizada.
        </p>
      </div>
    </section>
  )
}
