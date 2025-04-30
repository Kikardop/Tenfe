"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export function ButtonCrear({ formData }) {
  const router = useRouter();
  const [error, setError] = useState("");

  // Validación síncrona + asíncrona (comprobar existencia vía API si procede)
  const validate = async () => {
    const { ORIGEN, DESTINO, MATRICULA, FECHA, PRECIO } = formData;

    if (!ORIGEN || !DESTINO || !MATRICULA || !FECHA || !PRECIO) {
      return "Todos los campos son obligatorios";
    }
    if (ORIGEN === DESTINO) {
      return "Origen y destino no pueden coincidir";
    }
    if (new Date(FECHA) <= new Date()) {
      return "La fecha debe ser posterior a hoy";
    }
    if (isNaN(PRECIO) || Number(PRECIO) <= 0) {
      return "El precio debe ser un número positivo";
    }

    // Validaciones “existe origen/destino” y “existe matrícula”
    // (ajusta las rutas a tu API real)
    const [origen_existe, destino_existe, matri_existe] = await Promise.all([
      fetch(`/api/estaciones/existe?nombre=${ORIGEN}`).then(r => r.json()),
      fetch(`/api/estaciones/existe?nombre=${DESTINO}`).then(r => r.json()),
      fetch(`/api/trenes/existe?matricula=${MATRICULA}`).then(r => r.json()),
    ]);

    if (!origen_existe.exists)   return `La estación origen "${ORIGEN}" no existe`;
    if (!destino_existe.exists)  return `La estación destino "${DESTINO}" no existe`;
    if (!matri_existe.exists)    return `La matrícula "${MATRICULA}" no está registrada`;

    return "";
  };

  const handleClick = async () => {
    setError("");
    const errMsg = await validate();
    if (errMsg) {
      setError(errMsg);
      return;
    }

    try {
      const res = await fetch('/api/viajes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Error creando el viaje');
      router.push('/admin/viajes');
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div>
      {error && <p className="texto-error">{error}</p>}
      <button onClick={handleClick} className="btn-crear">
        Aceptar
      </button>
    </div>
  );
}
