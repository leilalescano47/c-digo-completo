"use client"

import { useRef, useEffect } from "react"
import { motion, useMotionValue, useTransform } from "framer-motion"

import Eventos from './Eventos'
import SurfDay from './SurfDay'
import SkateDay from './SkateDay'

const totalSections = 3; 

export default function ScrollHorizontal() {
  const scrollRef = useRef(null)
  const scrollYProgress = useMotionValue(0);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;

    const handleScroll = () => {
      const scrollPosition = element.scrollTop;
      const scrollHeight = element.scrollHeight - element.clientHeight;
      if (scrollHeight > 0) {
        scrollYProgress.set(scrollPosition / scrollHeight);
      }
    };

    element.addEventListener('scroll', handleScroll);

    return () => {
      element.removeEventListener('scroll', handleScroll);
    };
  }, [scrollYProgress]);

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [`0%`, `-${(totalSections - 1) * 100}%`] 
  );

  return (
    <div
      ref={scrollRef}
      className="scroll-container-vertical"
    >
      <motion.div
        className="scroll-container-horizontal"
        style={{ x }}
      >
        <div className="section">
          <Eventos />
        </div>
        <div className="section">
          <SurfDay />
        </div>
        <div className="section">
          <SkateDay />
        </div>
      </motion.div>
      <div style={{ height: '300vh' }} />
    </div>
  )
}