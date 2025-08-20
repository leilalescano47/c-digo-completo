"use client"

import { useRef } from "react"
import "./IslaCafe.css"

export default function IslaCafe() {
    const ref = useRef(null)

  return (
    <section ref={ref} className="isla-cafe-section">
      <div className="background-layer" />
      <div className="text-container">
        <h1 className="cafe-title">La Isla Café</h1>
        <p className="cafe-text">
          En 2016, inspirados en las cafeterías de California, abrimos nuestro primer café, manteniendo el
          tamaño acogedor de la primera islita y creando un espacio pensado para disfrutar con tranquilidad.
        </p>
      <button className="ver-mas-button">Ver más</button>

      </div>
    </section>
  )
}
