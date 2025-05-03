"use client";

import { useRouter } from "next/navigation";
import "../globals.css";

export default function ButtonSiguiente({ tipoViaje }) {
  const router = useRouter();

  const handleClick = () => {
   // Para viajes de ida
   if (tipoViaje === "soloIda") {
    const viajeSeleccionado = sessionStorage.getItem("viajeSeleccionado")
    sessionStorage.setItem("viajeSeleccionado", JSON.stringify(viajeSeleccionado));
    if (!viajeSeleccionado) {
      alert("Debes seleccionar un viaje antes de continuar.")
      return
    }

    router.push("/vistas/confirmacion_reserva")
  }
  // Para viajes de ida y vuelta
  else if (tipoViaje === "idaVuelta") {
    const viajeSeleccionado = sessionStorage.getItem("viajeSeleccionado")
    const viajeVueltaSeleccionado = sessionStorage.getItem("viajeVueltaSeleccionado")
    sessionStorage.setItem("viajeSeleccionadoIda",    JSON.stringify(viajeSeleccionado));
    sessionStorage.setItem("viajeSeleccionadoVuelta", JSON.stringify(viajeVueltaSeleccionado));
    // Si estamos en la pestaña de ida y no hay viaje seleccionado
    if (!viajeSeleccionado) {
      alert("Debes seleccionar un viaje de ida antes de continuar.")
      return
    }

    // Si estamos en la pestaña de vuelta y no hay viaje de vuelta seleccionado
    if (!viajeVueltaSeleccionado) {
      alert("Debes seleccionar un viaje de vuelta antes de continuar.")
      return
    }

    router.push("/vistas/confirmacion_reserva")
  }
};
  
  return (
        <button className="button-aceptar" onClick={handleClick}>
        SIGUIENTE
        </button>
  );
}