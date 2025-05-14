"use client";

import BuscadorAdmin from "../../../components/buscadorAdmin";
import React, { useState } from "react";
import Viaje from "../../../components/viaje";
import { eliminar_viaje } from "../../../lib/api"

export default function EliminarViajes() {
  const [viajes, setViajes] = useState([]);
  const [viajeSeleccionado, setViajeSeleccionado] = useState(null);
  const [error, setError] = useState("");

  // Recibe resultados del buscador
  const handleBuscar = (results) => {
    setError("");
    setViajes(results);
  };

  const handleEliminar = async (id) => {
      if (!confirm("¿Estás seguro que quieres eliminar este viaje?")) return;
      try {
        await eliminar_viaje(id);
        setViajes(viajes.filter((v) => v.ID_VIAJE !== id));
        if (viajeSeleccionado === id) setViajeSeleccionado(null);
        alert("Viaje eliminado correctamente");
      } catch (e) {
        console.error(e);
        alert("Error al eliminar viaje");
      }
    };

  return (
    <div className="p-6 flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Eliminar Viajes</h1>
      <BuscadorAdmin onBuscar={handleBuscar} />

      {error && <p className="text-red-600">{error}</p>}

      {viajes.length > 0 ? (
        <div className="grid gap-4">
          {viajes.map((v) => (
            <Viaje
              key={v.ID_VIAJE}
              viaje={v}
              mode="admin"
              viajeSeleccionado={viajeSeleccionado}
              setViajeSeleccionado={setViajeSeleccionado}
              onEliminar={handleEliminar} 
            />
          ))}
        </div>
      ) : (
        <div className="bg-gray-50 p-8 rounded-lg text-center">
          <p className="text-gray-500 max-w-md mx-auto">
            No se han encontrado viajes. Por favor, ajusta los filtros de búsqueda o verifica la disponibilidad de viajes.
          </p>
        </div>
      )}
    </div>
  );
}