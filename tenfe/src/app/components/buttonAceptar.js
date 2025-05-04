"use client"
import { create_billete } from "@/app/api"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function ButtonAceptar({ userId, viajes, vagon, asiento, onSuccess }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleClick = async () => {
    try {
      setLoading(true)

      // Obtener la fecha actual en formato ISO (YYYY-MM-DD)
      const fechaActual = new Date().toISOString().split("T")[0]

      // Crear billete(s) según el tipo de viaje
      const promises = viajes.map((viaje, idx) => {
        const cuerpo = {
          ID_USUARIO: userId,
          ID_VIAJE: viaje.ID_VIAJE,
          VAGON: idx === 0 ? vagon.ida : vagon.vuelta,
          ASIENTO: idx === 0 ? asiento.ida : asiento.vuelta,
          PRECIO_PAGADO: viaje.PRECIO,
          ESTADO: "CONFIRMADO",
          FECHA_COMPRA: fechaActual, // Añadimos la fecha de compra
        }
        return create_billete(cuerpo)
      })

      const nuevosBilletes = await Promise.all(promises)

      // Mostrar mensaje de éxito
      alert("Reserva pagada con éxito")

      // Limpiar datos de sessionStorage que ya no necesitamos
      if (typeof window !== "undefined") {
        try {
          sessionStorage.removeItem("viajeSeleccionado")
          sessionStorage.removeItem("viajeVueltaSeleccionado")
          sessionStorage.removeItem("viajeSeleccionadoIda")
          sessionStorage.removeItem("viajeSeleccionadoVuelta")
        } catch (e) {
          console.error("Error al limpiar sessionStorage:", e)
        }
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
