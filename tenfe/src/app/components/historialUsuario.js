"use client";

import Billete from "./billete";


export default function HistorialUsuario({ historial }) {

  if (!Array.isArray(historial) || historial.length === 0) {
    return (
      <div className="rounded-xl shadow-md p-4 bg-gray-50 text-black">
        <h2 className="text-xl font-bold mb-4">Mis Viajes</h2>
        <p>No hay historial de viajes.</p>
      </div>
    );
  }
  
  return (
    <div className="rounded-xl shadow-md p-4 bg-gray-50 text-black">
      <h2 className="text-xl font-bold mb-4">Mis Viajes</h2>
      <div className="flex flex-col gap-4">
        {historial.map((billete) => (
          <Billete key={billete.ID_BILLETE} billete={billete} />
        ))}
      </div>
    </div>
  );
}