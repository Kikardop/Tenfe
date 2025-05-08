"use client"

import { useRouter } from "next/navigation"
import "../globals.css"

export default function ButtonSiguiente({ tipoViaje }) {
  const router = useRouter()

  const handleClick = () => {
    // Verificar que estamos en el navegador antes de acceder a sessionStorage
    if (typeof window === "undefined") return

    try {
      // Para viajes de ida
      if (tipoViaje === "soloIda") {
        const viajeSeleccionado = sessionStorage.getItem("viajeSeleccionadoIda")

        if (!viajeSeleccionado) {
          alert("Debes seleccionar un viaje antes de continuar.")
          return
        }

        // No necesitamos volver a guardar, ya está guardado en el componente Viaje
        router.push("/vistas/confirmacion_reserva")
      }
      // Para viajes de ida y vuelta
      else if (tipoViaje === "idaVuelta") {
        const viajeSeleccionadoIda = sessionStorage.getItem("viajeSeleccionadoIda")
        const viajeSeleccionadoVuelta = sessionStorage.getItem("viajeVueltaSeleccionado")

        // Si no hay viaje de ida seleccionado
        if (!viajeSeleccionadoIda) {
          alert("Debes seleccionar un viaje de ida antes de continuar.")
          return
        }

        // Si no hay viaje de vuelta seleccionado
        if (!viajeSeleccionadoVuelta) {
          alert("Debes seleccionar un viaje de vuelta antes de continuar.")
          return
        }

        // Guardar con nombres específicos para la página de confirmación
        sessionStorage.setItem("viajeSeleccionadoIda", viajeSeleccionadoIda)
        sessionStorage.setItem("viajeSeleccionadoVuelta", viajeSeleccionadoVuelta)

        router.push("/vistas/confirmacion_reserva")
      }
    } catch (e) {
      console.error("Error al acceder a sessionStorage:", e)
      alert("Ocurrió un error al procesar tu selección. Por favor, inténtalo de nuevo.")
    }
  }

  return (
    <button
      className="bg-red-600 hover:bg-red-700 text-white py-3 px-6 rounded-lg font-medium transition-colors duration-200"
      onClick={handleClick}
    >
      SIGUIENTE
    </button>
  )
}
