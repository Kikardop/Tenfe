"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminOpciones() {
  const router = useRouter();
  const [nombre, setNombre] = useState("");

  useEffect(() => {
    const tipo = sessionStorage.getItem("tipo");
    if (tipo !== "administrador") {
      router.replace("/vistas/inicio_sesion");
      return;
    }
    setNombre(sessionStorage.getItem("nombre") || "");
  }, [router]);

  return (
<div  className="min-h-screen flex flex-col items-center justify-center space-y-6 bg-gray-50">
  <Link href="/vistas/eliminar_viaje">
    <button
      className="w-64 py-3 bg-blue-500 text-white font-medium rounded-lg shadow-lg hover:bg-blue-600 transition"
    >
      ELIMINAR VIAJE
    </button>
  </Link>
  <Link href="/vistas/formulario_viaje">
    <button
       className="w-64 py-3 bg-blue-500 text-white font-medium rounded-lg shadow-lg hover:bg-blue-600 transition"
    >
      AÑADIR VIAJE
    </button>
  </Link>
  <Link href="/vistas/formulario_registro">
    <button
        className="w-64 py-3 bg-blue-500 text-white font-medium rounded-lg shadow-lg hover:bg-blue-600 transition"
    >
      CREAR ADMINISTRADOR
    </button>
  </Link>
</div>
  );
}