import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./Comienzo.css";

export default function Comienzo() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.7"],
  });

  const textOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.2, 0.6], ["20px", "0px"]);

  return (
    <div className="comienzo-section" ref={ref}>
      <div className="comienzo-grid-container">
        <motion.div
          className="comienzo-text-container"
          style={{ opacity: textOpacity, y: textY }}
        >
          <h2>¿CÓMO COMENZÓ?</h2>
          <p>
            Comenzó con la idea de abrir un local en un shopping, pero como su presupuesto
            era bajo le permitieron abrir una isla de 6m² en el pasillo. Su idea de surf
            shop no era fácil de imaginar en un espacio tan chico pero junto a un amigo
            estudiante de arquitectura lo lograron y un 12 de noviembre de 1999 abrió la
            primera tienda en Montevideo Shopping.
          </p>
        </motion.div>
        <motion.div 
        className="comienzo-image-container"
        style={{ opacity: textOpacity, y: textY }}
        >
          <img
            src="https://i.imgur.com/z45rdG7.jpeg"
            alt="Fundador de la isla"
            className="comienzo-image"
          />
        </motion.div>
      </div>

      <div className="comienzo-grid-container reversed">
        <motion.div
          className="comienzo-text-container"
          style={{ opacity: textOpacity, y: textY }}
        >
          <h2>¿POR QUÉ SU NOMBRE?</h2>
          <p>
            Aquella tiendita dio paso a su nombre ya que, al construirla, tanto él como los amigos que lo ayudaron, se referían a ella como "La isla”. 
            Con los años el equipo de LA ISLA fue creciendo y sus locales se fueron multiplicando y ampliando.
          </p>
        </motion.div>
        <motion.div 
        className="comienzo-image-container"
        style={{ opacity: textOpacity, y: textY }}
        >
          <div className="image-wrapper">
            <img
              src="https://i.imgur.com/DtzcaDd.jpeg"
              alt="Local de la isla"
              className="second-image"
            />
            <button className="ver-locales-button">Ver locales</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}