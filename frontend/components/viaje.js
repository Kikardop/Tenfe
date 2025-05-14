"use client"

export default function Viaje({ viaje, mode, viajeSeleccionado, setViajeSeleccionado, onEliminar }) {
  const { ID_VIAJE, ORIGEN, DESTINO, FECHA, PRECIO, HORA } = viaje

  // Determinar si este viaje es de ida o vuelta basado en la URL actual y el contexto
  const isVueltaTab = () => {
    if (typeof window === "undefined") return false

    // Verificar si estamos en la página de reserva_viajes
    if (!window.location.pathname.includes("reserva_viajes")) return false

    // Buscar el botón de la pestaña de vuelta
    const vuellaButton = document.querySelector("button.border-red-600:last-child")

    // Si no existe el botón, verificar el estado almacenado en sessionStorage
    if (!vuellaButton) {
      try {
        const activeTab = sessionStorage.getItem("activeTab")
        return activeTab === "vuelta"
      } catch (e) {
        console.error("Error al acceder a sessionStorage:", e)
        return false
      }
    }

    // Si existe el botón, verificar si su texto incluye "Vuelta"
    return vuellaButton.textContent?.includes("Vuelta") || false
  }

  const handleSeleccion = () => {
    setViajeSeleccionado(ID_VIAJE)

    // Verificar que estamos en el navegador antes de acceder a sessionStorage
    if (typeof window === "undefined") return

    try {
      // Guardar en sessionStorage según si es viaje de ida o vuelta
      if (isVueltaTab()) {
        sessionStorage.setItem("viajeVueltaSeleccionado", JSON.stringify(viaje))
      } else {
        sessionStorage.setItem("viajeSeleccionadoIda", JSON.stringify(viaje))
      }
    } catch (e) {
      console.error("Error al guardar en sessionStorage:", e)
    }
  }

  // Formatear la fecha para mostrarla de forma más amigable
  const formatearFecha = (fechaStr) => {
    if (!fechaStr) return ""
    const fecha = new Date(fechaStr)
    return fecha.toLocaleDateString("es-ES", {
      weekday: "short",
      day: "numeric",
      month: "short",
    })
  }

  // Calcular duración del viaje (simulada)
  const calcularDuracion = () => {
    // Simulación: en un caso real, esto vendría de la API
    const duraciones = ["1h 30m", "2h 15m", "45m", "3h", "1h 10m"]
    const index = Math.abs(ID_VIAJE) % duraciones.length
    return duraciones[index]
  }

  // Calcular hora de llegada basada en la hora de salida y la duración
  const calcularHoraLlegada = () => {
    try {
      if (!HORA) return "00:00"

      const [hours, minutes] = HORA.split(":").map(Number)
      const duracion = calcularDuracion()

      // Extraer horas y minutos de la duración usando expresión regular
      const duracionMatch = duracion.match(/(\d+)h\s*(?:(\d+)m)?/)

      // Si no hay coincidencia, devolver la hora original
      if (!duracionMatch) return HORA

      const durationHours = duracionMatch[1] ? Number(duracionMatch[1]) : 0
      const durationMinutes = duracionMatch[2] ? Number(duracionMatch[2]) : 0

      let newHours = hours + durationHours
      let newMinutes = minutes + durationMinutes

      if (newMinutes >= 60) {
        newHours += Math.floor(newMinutes / 60)
        newMinutes %= 60
      }

      newHours %= 24

      return `${newHours.toString().padStart(2, "0")}:${newMinutes.toString().padStart(2, "0")}`
    } catch (error) {
      console.error("Error al calcular hora de llegada:", error)
      return HORA // En caso de error, devolver la hora original
    }
  }

  return (
    <div
      className={`
        w-full rounded-xl overflow-hidden shadow-md transition-all duration-300
        ${
          viajeSeleccionado === ID_VIAJE
            ? "border-2 border-red-500 transform scale-[1.02]"
            : "border border-gray-200 hover:shadow-lg"
        }
      `}
    >
      {/* Cabecera con información principal */}
      <div className={`p-4 ${viajeSeleccionado === ID_VIAJE ? "bg-red-50" : "bg-white"}`}>
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-red-600 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="font-medium text-gray-700">Tren Directo</span>
          </div>
          <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">{calcularDuracion()}</div>
        </div>

        {/* Origen y destino con línea de progreso */}
        <div className="flex items-center mb-4">
          <div className="flex flex-col items-center mr-3">
            <div className="w-3 h-3 rounded-full bg-red-600"></div>
            <div className="w-0.5 h-12 bg-gray-300 my-1"></div>
            <div className="w-3 h-3 rounded-full bg-blue-600"></div>
          </div>
          <div className="flex-1">
            <div className="mb-3">
              <p className="text-xs text-gray-500">Origen</p>
              <p className="font-bold text-gray-800">{ORIGEN}</p>
              <p className="text-sm text-gray-600">{HORA}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Destino</p>
              <p className="font-bold text-gray-800">{DESTINO}</p>
              <p className="text-sm text-gray-600">{calcularHoraLlegada()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pie con precio y selección */}
      <div className="bg-gray-50 p-4 flex justify-between items-center">
        <div>
          <p className="text-xs text-gray-500">Fecha</p>
          <p className="font-medium text-gray-800">{formatearFecha(FECHA)}</p>
        </div>

        <div className="flex items-center gap-4">
          <div>
            <p className="text-xs text-gray-500">Precio</p>
            <p className="font-bold text-xl text-red-600">{PRECIO} €</p>
          </div>

          {mode === "user" && (
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={isVueltaTab() ? "selectedViajeVuelta" : "selectedViaje"}
                value={ID_VIAJE}
                checked={viajeSeleccionado === ID_VIAJE}
                onChange={handleSeleccion}
                className="text-red-500 focus:ring-red-500 h-5 w-5"
              />
              <span className="text-gray-700 font-medium">Seleccionar</span>
            </label>
          )}

          {mode === "admin" && onEliminar && (
            <button 
            onClick={() => onEliminar(ID_VIAJE)}
            className="bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors duration-200">
              Eliminar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
