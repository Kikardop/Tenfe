"use client"
import { create_billete, get_user_data } from "@/app/api"
import { useRouter } from "next/navigation"
import { useState, useEffect  } from "react"

export default function ButtonAceptar({ viajes, vagon, asiento, onSuccess }) {
  const [loading, setLoading] = useState(false)
  
  const handleClick = async () => {

    try {

      const user = await get_user_data();
      
      setLoading(true)

      const userId = userData.ID_USUARIO
      const fechaActual = new Date().toISOString().split("T")[0]

      const payloads = viajes.map((viaje, idx) => ({
        ID_USUARIO: user.ID_USUARIO,
        ID_VIAJE:      viaje.ID_VIAJE,
        VAGON:         idx === 0 ? vagon.ida   : vagon.vuelta,
        ASIENTO:       idx === 0 ? asiento.ida : asiento.vuelta,
        PRECIO_PAGADO: viaje.PRECIO,
        ESTADO:        "CONFIRMADO",
        FECHA_COMPRA:  fechaActual,
      }))

      console.log(
        "Payloads para billetes:\n" +
        JSON.stringify(payloads, null, 2)
      )

      const nuevosBilletes = await Promise.all(
        payloads.map(cuerpo => create_billete(cuerpo))
      )

      alert("Reserva pagada con éxito")

      if (typeof window !== "undefined") {
        sessionStorage.removeItem("viajeSeleccionado")
        sessionStorage.removeItem("viajeSeleccionadoIda")
        sessionStorage.removeItem("viajeSeleccionadoVuelta")
      }

      onSuccess(nuevosBilletes)
    } catch (err) {
      console.error("Error al crear los billetes:", err)
      alert("No se pudo confirmar la reserva. Inténtalo de nuevo.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      className={`bg-red-600 hover:bg-red-700 text-white py-3 px-8 rounded-lg font-medium transition-colors duration-200 ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
      onClick={handleClick}
      disabled={loading}
    >
      {loading ? (
        <span className="flex items-center">
          <span className="inline-block animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></span>
          Procesando...
        </span>
      ) : (
        "Confirmar Reserva"
      )}
    </button>
  )
}
