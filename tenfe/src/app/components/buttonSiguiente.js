"use client";

import { useRouter } from "next/navigation";
import "../globals.css";

export default function ButtonSiguiente({ tipoViaje }) {
  const router = useRouter();

  const handleClick = () => {
    const viajeSeleccionado = sessionStorage.getItem("viajeSeleccionado");

    if (!viajeSeleccionado) {
      alert("Debes seleccionar un viaje antes de continuar.");
      return;
    }
    
    if (tipoViaje === "soloIda") {
      router.push("/vistas/confirmacion_reserva"); // Redirige a la vista de confirmación
    } else if (tipoViaje === "idaVuelta") {
      router.push("/vistas/reserva_viajes"); // Redirige a la vista de viajes disponibles
    }
  };
  
  return (
        <button className="button-aceptar" onClick={handleClick}>
        SIGUIENTE
        </button>
  );
}