"use client";
import Carrusel from './components/carrusel';
import Link from "next/link";
import React, { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    sessionStorage.removeItem("tipo");
  }, []);

  console.log("Tipo de usuario", sessionStorage.getItem("tipo"))

  return (
    <main className="flex min-h-screen flex-col p-4 bg-gray-100">
      {/* Contenedor principal con fondo gris claro */}
      <section className="mt-4 flex flex-col items-center gap-4">
        {/* Sección principal con margen superior y gap */}
        <Link href="/vistas/inicio_sesion"> 
        <button className="bg-blue-600 text-white text-2xl font-bold py-4 px-8 rounded-lg shadow-md hover:bg-blue-700">
          COMENZAR
        </button>
        </Link>
        <div className="w-full border-t border-gray-300 mt-4"></div>
        <p className="text-lg text-gray-800 mt-4">¿POR QUÉ TENFE?</p>
        <Carrusel />
      </section>
    </main>
  );
}
