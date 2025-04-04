"use client";

import BuscadorAdmin from "@/app/components/buscadorAdmin";


export default function EliminarViajes() {
    
    const handleBuscar = async ({ origen, destino, fecha }) => {
        // Realizar la lógica para buscar los viajes con los parámetros proporcionados
      };
  
    return (
      <div className="p-6 flex flex-col gap-6">
        <h1 className="text-2xl font-bold">Eliminar Viajes</h1>
        <BuscadorAdmin onBuscar={handleBuscar} />
      </div>
    );
  }