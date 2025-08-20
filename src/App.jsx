import React from "react";
import Historia from "./Historia";
import "./App.css";
import Comienzo from './Comienzo';
import ScrollCarousel from './ScrollCarousel';
import IslaCafe from "./IslaCafe";
import Web from "./Web";
import Eventos from "./Eventos";
import SurfDay from "./SurfDay";
import SkateDay from "./SkateDay";

export default function App() {
  return (
    <>
        <Historia />
        <ScrollCarousel />
        <Comienzo />
        <IslaCafe />
        <Web />
        <div className="scroll-container">
        <Eventos />
        <SurfDay />
        <SkateDay />
        </div>
    </>
  );
}