"use client";
import { useState } from "react";
import ButtonBuscar from "@/app/components/buttonBuscar";

export default function BuscadorAdmin({ onBuscar }) {
  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");
  const [fecha, setFecha] = useState("");

  return (
    <div className="flex flex-wrap gap-4 items-end">
      <div>
        <label>Origen</label>
        <input
          type="text"
          value={origen}
          onChange={(e) => setOrigen(e.target.value)}
          className="border p-2 rounded w-full"
        />
      </div>
      <div>
        <label>Destino</label>
        <input
          type="text"
          value={destino}
          onChange={(e) => setDestino(e.target.value)}
          className="border p-2 rounded w-full"
        />
      </div>
      <div>
        <label>Fecha</label>
        <input
          type="date"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
          className="border p-2 rounded w-full"
        />
      </div>
      <ButtonBuscar origen={origen} destino={destino} fecha={fecha} onBuscar={onBuscar} />
    </div>
  );
}