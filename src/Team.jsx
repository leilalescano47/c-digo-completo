"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import "./Team.css"

export default function Team() {
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 100)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const floatTransition = {
    duration: 3,
    repeat: Infinity,
    repeatType: "reverse",
    ease: "easeInOut",
  }

  return (
    <div className="team-section">
      <div className="stripe stripe1"></div>
      <div className="stripe stripe2 front"></div>
      <div className="stripe stripe3"></div>
      <div className="stripe stripe4 front"></div>

      <div className="team-text">
        <h2 className="team-title">Conoce a nuestro equipo</h2>
        <p className="team-p">
          Nuestro team nos ayuda a elegir productos técnicos
          y ofrece asesoramiento profesional a los clientes.
        </p>
      </div>

      <motion.button
        className="team-button"
        initial={{ x: -150, opacity: 0, zIndex: 1 }}
        animate={showButton ? { x: 0, opacity: 1, zIndex: 20 } : { x: -150, opacity: 0, zIndex: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
      >
        Conocenos!
      </motion.button>

      <motion.img
        src="https://i.imgur.com/6bIMuVM.png"
        alt="Miembro 1"
        className="team-image img1 behind"
        animate={{ y: [0, -15, 0] }}
        transition={floatTransition}
        whileHover={{
          scale: 1.1,
          transition: { type: "spring", stiffness: 300 },
        }}
      />

      <motion.img
        src="https://i.imgur.com/mSu1V3O.png"
        alt="Miembro 2"
        className="team-image img2"
        animate={{ y: [0, -20, 0] }}
        transition={{ ...floatTransition, duration: 4 }}
        whileHover={{
          scale: 1.1,
          transition: { type: "spring", stiffness: 300 },
        }}
      />

      <motion.img
        src="https://i.imgur.com/osA5r9V.png"
        alt="Miembro 3"
        className="team-image img3 behind"
        animate={{ y: [0, -10, 0] }}
        transition={{ ...floatTransition, duration: 3.5 }}
        whileHover={{
          scale: 1.1,
          transition: { type: "spring", stiffness: 300 },
        }}
      />

      <motion.img
        src="https://i.imgur.com/Aw24FLw.png"
        alt="Miembro 4"
        className="team-image img4"
        animate={{ y: [0, -18, 0] }}
        transition={{ ...floatTransition, duration: 4.5 }}
        whileHover={{
          scale: 1.1,
          transition: { type: "spring", stiffness: 300 },
        }}
      />
    </div>
  )
}
