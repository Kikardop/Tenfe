"use client";

import { useState } from "react";

import ButtonBuscar from "./buttonBuscar";

export default function Buscador() {
  const [tipoViaje, setTipoViaje] = useState("soloIda");

  return (
    <div className="rounded-xl shadow-md p-4 bg-gray-50 mb-4">
      <div className="flex gap-4 mb-3">
        <input type="text" placeholder="Origen" className="flex-1 border border-gray-300 rounded p-3 h-12 text-gray-700" />
        <input type="text" placeholder="Destino" className="flex-1 border border-gray-300 rounded p-3 h-12 text-gray-700" />
      </div>
      <div className="flex gap-4 mb-3">
        <input type="date" className="flex-1 border border-gray-300 rounded p-3 h-12 text-gray-700" />
        {tipoViaje === "idaVuelta" && (
          <input type="date" className="flex-1 border border-gray-300 rounded p-3 h-12 text-gray-700" />
        )}
        <ButtonBuscar />
      </div>
      <div className="text-gray-700">
        <label className="mr-2 inline-flex items-center gap-1">
          <input type="radio" name="tipoViaje" value="soloIda" checked={tipoViaje === "soloIda"} onChange={(e) => setTipoViaje(e.target.value)} />
          Solo Ida
        </label>
        <label className="mr-2 inline-flex items-center gap-1">
          <input type="radio" name="tipoViaje" value="idaVuelta" checked={tipoViaje === "idaVuelta"} onChange={(e) => setTipoViaje(e.target.value)} />
          Ida y Vuelta
        </label>
      </div>
    </div>
  );
}