"use client"
import { useState, useEffect } from "react"
import { buscarViajesUsuario } from "@/app/api"
import Viaje from "@/app/components/viaje"
import ButtonSiguiente from "@/app/components/buttonSiguiente"

function ReservaViajes() {
  const [viajesIda, setViajesIda] = useState([])
  const [viajesVuelta, setViajesVuelta] = useState([])
  const [tipoViaje, setTipoViaje] = useState("soloIda")
  const [viajeSeleccionado, setViajeSeleccionado] = useState(null)
  const [viajeVueltaSeleccionado, setViajeVueltaSeleccionado] = useState(null)
  const [activeTab, setActiveTab] = useState("ida")
  const [origen, setOrigen] = useState("")
  const [destino, setDestino] = useState("")
  const [fecha, setFecha] = useState("")
  const [fechaVuelta, setFechaVuelta] = useState("")
  const [currentWeek, setCurrentWeek] = useState([])
  const [loading, setLoading] = useState(false)

  // Generar días de la semana a partir de una fecha
  const generateWeekDays = (date) => {
    const result = []
    const currentDate = new Date(date)
    const day = currentDate.getDay()
    const diff = currentDate.getDate() - day + (day === 0 ? -6 : 1) // Ajustar cuando el día es domingo

    const monday = new Date(currentDate.setDate(diff))

    for (let i = 0; i < 7; i++) {
      const nextDay = new Date(monday)
      nextDay.setDate(monday.getDate() + i)
      result.push(nextDay)
    }

    return result
  }

  // Formatear día de la semana
  const formatDayName = (date) => {
    const days = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]
    return days[date.getDay()]
  }

  useEffect(() => {
    const resultadoIda = sessionStorage.getItem("resultadoIda")
    const resultadoVuelta = sessionStorage.getItem("resultadoVuelta")
    const resultadoViaje = sessionStorage.getItem("resultadoViaje")
    const tipo = sessionStorage.getItem("tipoViaje") || "soloIda"

    // Obtener origen, destino y fechas
    if (resultadoIda || resultadoViaje) {
      const datos = JSON.parse(resultadoIda || resultadoViaje)
      if (datos && datos.length > 0) {
        setOrigen(datos[0].ORIGEN)
        setDestino(datos[0].DESTINO)
        setFecha(datos[0].FECHA)
        // Generar semana a partir de la fecha
        setCurrentWeek(generateWeekDays(new Date(datos[0].FECHA)))
      }
    }

    if (resultadoVuelta) {
      const datos = JSON.parse(resultadoVuelta)
      if (datos && datos.length > 0) {
        setFechaVuelta(datos[0].FECHA)
      }
    }

    setTipoViaje(tipo)

    // Cargar viajes de ida
    if (resultadoIda) {
      setViajesIda(JSON.parse(resultadoIda))
    } else if (resultadoViaje) {
      setViajesIda(JSON.parse(resultadoViaje))
    } else {
      setViajesIda([])
    }

    // Cargar viajes de vuelta si es ida y vuelta
    if (tipo === "idaVuelta" && resultadoVuelta) {
      setViajesVuelta(JSON.parse(resultadoVuelta))
    } else {
      setViajesVuelta([])
    }
  }, [])

  // Buscar viajes para una fecha específica
  const buscarViajesPorFecha = async (nuevaFecha) => {
    if (!origen || !destino) return

    setLoading(true)
    try {
      const formattedDate = new Date(nuevaFecha).toISOString().split("T")[0]

      if (activeTab === "ida") {
        setFecha(formattedDate)
        const datosViaje = { origen, destino, fecha: formattedDate }
        const resultado = await buscarViajesUsuario(datosViaje)
        if (resultado) {
          setViajesIda(resultado)
          sessionStorage.setItem("resultadoIda", JSON.stringify(resultado))
        } else {
          setViajesIda([])
        }
      } else {
        setFechaVuelta(formattedDate)
        const datosViaje = { origen: destino, destino: origen, fecha: formattedDate }
        const resultado = await buscarViajesUsuario(datosViaje)
        if (resultado) {
          setViajesVuelta(resultado)
          sessionStorage.setItem("resultadoVuelta", JSON.stringify(resultado))
        } else {
          setViajesVuelta([])
        }
      }
    } catch (error) {
      console.error("Error al buscar viajes:", error)
    } finally {
      setLoading(false)
    }
  }

  // Cambiar a la semana anterior
  const prevWeek = () => {
    const firstDay = new Date(currentWeek[0])
    firstDay.setDate(firstDay.getDate() - 7)
    setCurrentWeek(generateWeekDays(firstDay))
  }

  // Cambiar a la semana siguiente
  const nextWeek = () => {
    const lastDay = new Date(currentWeek[6])
    lastDay.setDate(lastDay.getDate() + 1)
    setCurrentWeek(generateWeekDays(lastDay))
  }

  // Verificar si un día está seleccionado
  const isDaySelected = (day) => {
    const formattedDay = day.toISOString().split("T")[0]
    return activeTab === "ida" ? formattedDay === fecha : formattedDay === fechaVuelta
  }

  return (
    <div className="rounded-xl shadow-md p-4 bg-gray-50 mb-4">
      {/* Pestañas de Ida y Vuelta */}
      {tipoViaje === "idaVuelta" && (
        <div className="flex mb-4 border-b">
          <button
            className={`py-2 px-4 font-medium ${activeTab === "ida" ? "text-gray-800 border-b-2 border-gray-800" : "text-gray-500"}`}
            onClick={() => setActiveTab("ida")}
          >
            Viaje de Ida
          </button>
          <button
            className={`py-2 px-4 font-medium ${activeTab === "vuelta" ? "text-gray-800 border-b-2 border-gray-800" : "text-gray-500"}`}
            onClick={() => setActiveTab("vuelta")}
          >
            Viaje de Vuelta
          </button>
        </div>
      )}

      {/* Información de Origen y Destino */}
      <div className="flex items-center justify-start gap-8 mb-4">
        <div className="flex items-center">
          <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center mr-2">
            <span className="text-white text-xs">&#x1F4CD;</span>
          </div>
          <span className="text-gray-600">Origen: </span>
          <span className="font-medium ml-1">{activeTab === "ida" ? origen : destino}</span>
        </div>
        <div className="flex items-center">
          <div className="w-6 h-6 rounded-full bg-gray-500 flex items-center justify-center mr-2">
            <span className="text-white text-xs">&#x1F4CD;</span>
          </div>
          <span className="text-gray-600">Destino: </span>
          <span className="font-medium ml-1">{activeTab === "ida" ? destino : origen}</span>
        </div>
      </div>

      {/* Calendario semanal */}
      <div className="flex items-center justify-between mb-6 bg-gray-100 p-2 rounded-lg">
        <button onClick={prevWeek} className="p-2 rounded-full hover:bg-gray-200">
          <span className="text-xl font-bold">&larr;</span>
        </button>

        <div className="flex flex-1 justify-between">
          {currentWeek.map((day, index) => (
            <button
              key={index}
              onClick={() => buscarViajesPorFecha(day)}
              className={`flex flex-col items-center p-2 rounded-md ${
                isDaySelected(day) ? "bg-gray-300" : "hover:bg-gray-200"
              }`}
            >
              <span className="text-sm text-gray-600">{formatDayName(day)}</span>
              <span className="font-medium">{day.getDate().toString().padStart(2, "0")}</span>
            </button>
          ))}
        </div>

        <button onClick={nextWeek} className="p-2 rounded-full hover:bg-gray-200">
          <span className="text-xl font-bold">&rarr;</span>
        </button>
      </div>

      {/* Viajes disponibles */}
      <h1 className="text-xl font-bold mb-4 text-black">Viajes Disponibles</h1>

      {loading ? (
        <p className="text-center py-4">Buscando viajes...</p>
      ) : (
        <>
          {activeTab === "ida" ? (
            viajesIda.length > 0 ? (
              viajesIda.map((viaje) => (
                <div key={viaje.ID_VIAJE} className="w-full mb-3">
                  <Viaje
                    viaje={viaje}
                    mode="user"
                    viajeSeleccionado={viajeSeleccionado}
                    setViajeSeleccionado={setViajeSeleccionado}
                  />
                </div>
              ))
            ) : (
              <p className="text-red-600 font-semibold text-center py-4">
                No hay trenes para los criterios seleccionados.
              </p>
            )
          ) : viajesVuelta.length > 0 ? (
            viajesVuelta.map((viaje) => (
              <div key={viaje.ID_VIAJE} className="w-full mb-3">
                <Viaje
                  viaje={viaje}
                  mode="user"
                  viajeSeleccionado={viajeVueltaSeleccionado}
                  setViajeSeleccionado={setViajeVueltaSeleccionado}
                />
              </div>
            ))
          ) : (
            <p className="text-red-600 font-semibold text-center py-4">
              No hay trenes para los criterios seleccionados.
            </p>
          )}
        </>
      )}

      {/* Botón Siguiente */}
      <div className="flex justify-end mt-4">
        <ButtonSiguiente tipoViaje={tipoViaje} />
      </div>
    </div>
  )
}

export default ReservaViajes