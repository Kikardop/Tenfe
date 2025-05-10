"use client";

import React, { useState, useEffect } from "react";
import { obtener_estaciones, buscar_viajes_administrador } from "@/app/api"; 

export default function BuscadorAdmin({ onBuscar }) {
  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");
  const [fecha, setFecha] = useState("");
  const [estaciones, setEstaciones] = useState([]);
  const [error, setError] = useState("");

  // Carga opciones de estaciones al montar
  useEffect(() => {
    async function fetchEstaciones() {
      try {
        const data = await obtener_estaciones();
        // Orden alfabético
        data.sort((a, b) => a.NOMBRE.localeCompare(b.NOMBRE));
        setEstaciones(data);
      } catch (err) {
        console.error("Error cargando estaciones:", err);
        setError("No se pudieron cargar las estaciones");
      }
    }
    fetchEstaciones();
  }, []);

  const handleBuscar = async e => {
    e.preventDefault();
    try {
      const results = await buscar_viajes_administrador({ origen, destino, fecha });
      onBuscar(results);
    } catch {
      setError("No se encontraron viajes");
    }
  };

  return (
    <div className="rounded-xl shadow-md p-6 bg-white mb-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Buscar Viajes</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={handleBuscar}>
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Origen</label>
            <select
              value={origen}
              onChange={(e) => setOrigen(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 h-12 text-gray-700
                         focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="">-- Cualquiera --</option>
              {estaciones.map((est) => (
                <option key={est.NOMBRE} value={est.NOMBRE}>
                  {est.NOMBRE}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Destino</label>
            <select
              value={destino}
              onChange={(e) => setDestino(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 h-12 text-gray-700
                         focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="">-- Cualquiera --</option>
              {estaciones.map((est) => (
                <option key={est.NOMBRE + "-dest"} value={est.NOMBRE}>
                  {est.NOMBRE}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Fecha</label>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 h-12 text-gray-700
                         focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
          <div className="flex-none self-end">
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-red-600 text-white font-medium
                         py-3 px-6 rounded-lg h-12 transition"
            >
              Buscar
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
