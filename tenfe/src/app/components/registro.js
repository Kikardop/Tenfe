"use client";

import "../globals.css";
import { useRouter } from "next/navigation";

export default function Acceso() {
  const router = useRouter();

  return (
    <div className="intro-registro">
      <h2 className="registro-titulo">REGISTRO</h2>
      <img src="logo_mastenfe.jpeg" alt="Registro" className="registro-imagen" />
      

      <div className="registro-container">
        <button 
          className="registro-boton"
          onClick={() => router.push("../formulario_registro")} // No sé cómo ponerlo para que vaya a esa página
        >
          REGISTRO
        </button>
      </div>
    </div>
  );
}