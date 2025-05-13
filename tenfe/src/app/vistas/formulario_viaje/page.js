"use client";

import React, { useState, useEffect } from 'react';
import { ButtonCrear } from "@/app/components/buttonCrear";
import { obtener_estaciones, obtener_trenes } from "@/app/api";

export default function CrearViajeAdmin() {
  const [formData, setFormData] = useState({ ORIGEN: "", DESTINO: "", MATRICULA: "", FECHA: "", HORA: "", PRECIO: "" });
  const [estaciones, setEstaciones] = useState([]);
  const [trenes, setTrenes] = useState([]);
  const [error, setError] = useState("");

  const hoy = new Date().toISOString().split('T')[0];

  useEffect(() => {

    async function cargarDatos() {
        try {
            const estacionesData = await obtener_estaciones();
            setEstaciones(
              estacionesData.sort((a, b) =>
                a.NOMBRE.localeCompare(b.NOMBRE)
              )
            );
          } catch {
            setError('Error cargando estaciones');
          }
  
      try {
        const trenesData = await obtener_trenes();
        setTrenes(
          trenesData.sort((a, b) => a.MATRICULA.localeCompare(b.MATRICULA))
        );
      } catch {
        setError('Error cargando trenes');
      }
    }
  
    cargarDatos();
  }, []);

  const handleChange = (e) => {
    setError("");
    const { name, value } = e.target;

    if (name === 'FECHA' && value < hoy) {
      setError('La fecha debe ser hoy o posterior');
      return;
    }

    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="formulario-registro">
      <h2 className="datos-titulo">CREAR NUEVO VIAJE</h2>
      {error && <p className="texto-error">{error}</p>}

      <div className="registro-row">
        <select name="ORIGEN" onChange={handleChange} value={formData.ORIGEN}>
          <option value="">Selecciona origen</option>
           {estaciones.map(est => (
                <option key={est.NOMBRE} value={est.NOMBRE}>
                    {est.NOMBRE}
                </option>
            ))}
        </select>

        <select name="DESTINO" onChange={handleChange} value={formData.DESTINO}>
          <option value="">Selecciona destino</option>
           {estaciones.map(est => (
                <option key={est.NOMBRE + "-dest"} value={est.NOMBRE}>
                    {est.NOMBRE}
                </option>
            ))}
        </select>
      </div>

      <div className="registro-row">
        <select name="MATRICULA" onChange={handleChange} value={formData.MATRICULA}>
          <option value="">Selecciona tren</option>
          {trenes.map(tr => (
            <option key={tr.MATRICULA} value={tr.MATRICULA}>{tr.MATRICULA}</option>
          ))}
        </select>

        <input
          type="date"
          name="FECHA"
          onChange={handleChange}
          value={formData.FECHA}
          min={hoy}
          className="registro-input text-input"
        />

        <input
          type="time"
          name="HORA"
          onChange={handleChange}
          value={formData.HORA}
          className="registro-input text-input"
        />
      </div>

      <div className="registro-row">
        <input
          type="number"
          name="PRECIO"
          placeholder="Precio"
          onChange={handleChange}
          value={formData.PRECIO}
          className="registro-input text-input"
        />
      </div>

      <div className="flex justify-end mt-4">
        <ButtonCrear formData={{
          ORIGEN: formData.ORIGEN,
          DESTINO: formData.DESTINO,
          MATRICULA: formData.MATRICULA,
          FECHA: formData.FECHA,
          HORA: formData.HORA,
          PRECIO: formData.PRECIO
        }} />
      </div>
    </div>
  );
}
