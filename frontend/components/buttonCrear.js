"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { crear_viaje } from "@/lib/app/api"; 

export function ButtonCrear({ formData }) {
  const router = useRouter();
  const [error, setError] = useState("");

  const handleClick = async () => {

    try {
      await crear_viaje({
        ORIGEN:       formData.ORIGEN,
        DESTINO:      formData.DESTINO,
        HORA:         formData.HORA,
        FECHA:        formData.FECHA,
        PRECIO:       Number(formData.PRECIO),
        MATRICULA_TREN: formData.MATRICULA,
        RETRASO:      0
      });
      
      alert("¡Viaje creado!");
      router.push("/vistas/opcion_admin");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div>
      {error && <p className="texto-error">{error}</p>}
      <button onClick={handleClick} 
      className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600">
        Crear
      </button>
    </div>
  );
}
