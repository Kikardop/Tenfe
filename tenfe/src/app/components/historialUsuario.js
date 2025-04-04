"use client";

import Billete from "./billete";


export default function HistorialUsuario({ historial }) {
  return (
    <div className="rounded-xl shadow-md p-4 bg-gray-50 text-black">
      <h2 className="text-xl font-bold mb-4">Mis Viajes</h2>
      <div className="flex flex-col gap-4">
        {historial.map((billete) => (
          <Billete key={billete.id} billete={billete} />
        ))}
      </div>
    </div>
  );
}