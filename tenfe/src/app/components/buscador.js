"use client"

import { useState, useEffect } from "react"
import ButtonBuscar from "./buttonBuscar"
import { obtener_estaciones} from "@/app/api"; 

export default function Buscador() {
  const [origen, setOrigen] = useState("")
  const [destino, setDestino] = useState("")
  const [fecha, setFecha] = useState("")
  const [fechaVuelta, setFechaVuelta] = useState("")
  const [tipoViaje, setTipoViaje] = useState("soloIda")
  const [estaciones, setEstaciones] = useState([]);
    const [error, setError] = useState("");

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

  return (
    <div className="rounded-xl shadow-md p-6 bg-white mb-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Buscar Viajes</h2>
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Origen</label>
          <select
            value={origen}
            onChange={(e) => setOrigen(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 h-12 text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="">-- Origen --</option>
            {estaciones.map((est) => (
              <option key={est.CODIGO_POSTAL} value={est.NOMBRE}>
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
            className="w-full border border-gray-300 rounded-lg p-3 h-12 text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="">-- Destino --</option>
            {estaciones.map((est) => (
              <option key={est.CODIGO_POSTAL + "-dest"} value={est.NOMBRE}>
                {est.NOMBRE}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de ida</label>
          <input
            type="date"
            value={fecha}
            className="w-full border border-gray-300 rounded-lg p-3 h-12 text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent"
            onChange={(e) => setFecha(e.target.value)}
          />
        </div>
        {tipoViaje === "idaVuelta" && (
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de vuelta</label>
            <input
              type="date"
              value={fechaVuelta}
              className="w-full border border-gray-300 rounded-lg p-3 h-12 text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent"
              onChange={(e) => setFechaVuelta(e.target.value)}
            />
          </div>
        )}
        <div className="flex-none self-end">
          <ButtonBuscar
            origen={origen}
            destino={destino}
            fecha={fecha}
            tipoViaje={tipoViaje}
            fechaVuelta={fechaVuelta}
          />
        </div>
      </div>
      <div className="flex gap-6 text-gray-700">
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="tipoViaje"
            value="soloIda"
            checked={tipoViaje === "soloIda"}
            onChange={(e) => setTipoViaje(e.target.value)}
            className="text-red-500 focus:ring-red-500"
          />
          <span>Solo Ida</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="tipoViaje"
            value="idaVuelta"
            checked={tipoViaje === "idaVuelta"}
            onChange={(e) => setTipoViaje(e.target.value)}
            className="text-red-500 focus:ring-red-500"
          />
          <span>Ida y Vuelta</span>
        </label>
      </div>
    </div>
  )
}