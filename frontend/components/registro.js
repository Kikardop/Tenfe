"use client";

import "../globals.css";
import Link from "next/link";
export default function Acceso() {

  return (
    <div className="intro-registro">
      <h2 className="registro-titulo">REGISTRO</h2>
      <img src="/logo_mastenfe.jpeg" alt="Registro" className="registro-imagen" />

      <Link href="/vistas/formulario_registro"> 
      <button className="registro-boton">
        Registro
      </button>
    </Link>
    </div>
  );
}