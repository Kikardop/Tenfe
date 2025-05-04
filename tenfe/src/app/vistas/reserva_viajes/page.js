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
  if (typeof window === "undefined") return;

  try {
    // 1) Tipo de viaje y pestaña
    const tipo        = sessionStorage.getItem("tipoViaje") || "soloIda";
    const tabGuardada = sessionStorage.getItem("activeTab")  || "ida";
    setTipoViaje(tipo);
    setActiveTab(tipo === "soloIda" ? "ida" : tabGuardada);

    // 2) Leer de sessionStorage
    const rawIda       = sessionStorage.getItem("resultadoIda");
    const rawVuelta    = sessionStorage.getItem("resultadoVuelta");
    const rawViajeSolo = sessionStorage.getItem("resultadoViaje"); // <- este era tu fallback original

    // 3) Decidir cuál usar para la lista de ida
    let datosIda = [];
    if (rawIda) {
      datosIda = JSON.parse(rawIda);
    } else if (tipo === "soloIda" && rawViajeSolo) {
      datosIda = JSON.parse(rawViajeSolo);
    }
    setViajesIda(datosIda);

    // Si tenemos datos, inicializamos origen/destino/fecha y la semana
    if (datosIda.length > 0) {
      setOrigen(datosIda[0].ORIGEN);
      setDestino(datosIda[0].DESTINO);
      setFecha(datosIda[0].FECHA);
      setCurrentWeek(generateWeekDays(new Date(datosIda[0].FECHA)));
    }

    // 4) Solo para ida-vuelta cargamos la vuelta
    if (tipo === "idaVuelta") {
      const datosVuelta = rawVuelta ? JSON.parse(rawVuelta) : [];
      setViajesVuelta(datosVuelta);
      if (datosVuelta.length > 0) {
        setFechaVuelta(datosVuelta[0].FECHA);
      }
    } else {
      setViajesVuelta([]);
    }

    // 5) Restaurar selección guardada (tanto ida como vuelta)
    const selIda = sessionStorage.getItem("viajeSeleccionado");
    if (selIda) {
      const v = JSON.parse(selIda);
      setViajeSeleccionado(v.ID_VIAJE);
    }
    const selVuelta = sessionStorage.getItem("viajeVueltaSeleccionado");
    if (selVuelta) {
      const v = JSON.parse(selVuelta);
      setViajeVueltaSeleccionado(v.ID_VIAJE);
    }

  } catch (e) {
    console.error("Error al cargar datos de sessionStorage:", e);
  }
}, []);

  // Buscar viajes para una fecha específica
//const buscarViajesPorFecha = async (nuevaFecha) => {
//  if (!origen || !destino) return
//
//  setLoading(true)
//  try {
//    const formattedDate = new Date(nuevaFecha).toISOString().split("T")[0]
//
//    if (activeTab === "ida") {
//      setFecha(formattedDate)
//      const datosViaje = { origen, destino, fecha: formattedDate }
//      const resultado = await buscarViajesUsuario(datosViaje)
//      if (resultado) {
//        setViajesIda(resultado)
//        if (typeof window !== "undefined") {
//          sessionStorage.setItem("resultadoIda", JSON.stringify(resultado))
//          // Limpiar selección anterior
//          setViajeSeleccionado(null)
//          sessionStorage.removeItem("viajeSeleccionado")
//        }
//      } else {
//        setViajesIda([])
//      }
//    } else {
//      setFechaVuelta(formattedDate)
//      const datosViaje = { origen: destino, destino: origen, fecha: formattedDate }
//      const resultado = await buscarViajesUsuario(datosViaje)
//      if (resultado) {
//        setViajesVuelta(resultado)
//        if (typeof window !== "undefined") {
//          sessionStorage.setItem("resultadoVuelta", JSON.stringify(resultado))
//          // Limpiar selección anterior
//          setViajeVueltaSeleccionado(null)
//          sessionStorage.removeItem("viajeVueltaSeleccionado")
//        }
//      } else {
//        setViajesVuelta([])
//      }
//    }
//  } catch (error) {
//    console.error("Error al buscar viajes:", error)
//  } finally {
//    setLoading(false)
//  }
//}
 const buscarViajesPorFecha = async (nuevaFecha) => {
      if (!origen || !destino) return
  
      setLoading(true)
      try {
        // 1) FORMATEO DE FECHA DE IDA
        const formattedIda = new Date(nuevaFecha)
          .toISOString()
          .split("T")[0]
  
        // 2) RESET DE SELECCIONES Y ESTADO PREVIO
        setViajeSeleccionado(null)
        sessionStorage.removeItem("viajeSeleccionado")
        setFecha(formattedIda)
  
        // 3) PETICIÓN DE IDA
        const datosIda = { origen, destino, fecha: formattedIda }
        const resultadoIda = await buscarViajesUsuario(datosIda)
        setViajesIda(resultadoIda || [])
        sessionStorage.setItem("resultadoIda", JSON.stringify(resultadoIda || []))
  
        // 4) SI ES IDA‐VUELTA, PETICIÓN DE VUELTA
        if (tipoViaje === "idaVuelta") {
          if (!fechaVuelta) {
            alert("Selecciona primero la fecha de vuelta.")
            return
          }
  
          const formattedVuelta = new Date(fechaVuelta)
            .toISOString()
            .split("T")[0]
  
          setViajeVueltaSeleccionado(null)
          sessionStorage.removeItem("viajeVueltaSeleccionado")
          setFechaVuelta(formattedVuelta)
  
          const datosVuelta = {
            origen: destino,
            destino: origen,
            fecha: formattedVuelta,
          }
          const resultadoVuelta = await buscarViajesUsuario(datosVuelta)
          setViajesVuelta(resultadoVuelta || [])
          sessionStorage.setItem("resultadoVuelta", JSON.stringify(resultadoVuelta || []))
        } else {
          // En modo sólo ida limpiamos cualquier resto
          setViajesVuelta([])
        }
      } catch (error) {
        console.error("Error al buscar viajes:", error)
        alert("Ocurrió un error buscando los viajes. Revisa la consola.")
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

  // Cambiar pestaña y actualizar selección
  const handleTabChange = (tab) => {
    setActiveTab(tab)
    // Guardar la pestaña activa en sessionStorage
    if (typeof window !== "undefined") {
      try {
        sessionStorage.setItem("activeTab", tab)
      } catch (e) {
        console.error("Error al guardar activeTab en sessionStorage:", e)
      }
    }
  }

  return (
    <div className="rounded-xl shadow-md p-6 bg-white mb-4 max-w-4xl mx-auto">
      {/* Pestañas de Ida y Vuelta */}
      {tipoViaje === "idaVuelta" && (
        <div className="flex mb-6 border-b">
          <button
            className={`py-3 px-6 font-medium text-lg ${
              activeTab === "ida" ? "text-red-600 border-b-2 border-red-600" : "text-gray-500 hover:text-gray-700"
            }`}
            onClick={() => handleTabChange("ida")}
          >
            Viaje de Ida
          </button>
          <button
            className={`py-3 px-6 font-medium text-lg ${
              activeTab === "vuelta" ? "text-red-600 border-b-2 border-red-600" : "text-gray-500 hover:text-gray-700"
            }`}
            onClick={() => handleTabChange("vuelta")}
          >
            Viaje de Vuelta
          </button>
        </div>
      )}

      {/* Información de Origen y Destino */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-start gap-4 sm:gap-8 mb-6 bg-gray-50 p-4 rounded-lg">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center mr-2 text-white font-bold">
            O
          </div>
          <div>
            <span className="text-sm text-gray-500">Origen:</span>
            <span className="font-medium ml-1 text-gray-800">{activeTab === "ida" ? origen : destino}</span>
          </div>
        </div>
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center mr-2 text-white font-bold">
            D
          </div>
          <div>
            <span className="text-sm text-gray-500">Destino:</span>
            <span className="font-medium ml-1 text-gray-800">{activeTab === "ida" ? destino : origen}</span>
          </div>
        </div>
      </div>

      {/* Calendario semanal */}
      <div className="flex items-center justify-between mb-6 bg-gray-50 p-4 rounded-lg">
        <button
          onClick={prevWeek}
          className="p-2 rounded-full hover:bg-gray-200 text-gray-700"
          aria-label="Semana anterior"
        >
          <span className="text-xl font-bold">&larr;</span>
        </button>

        <div className="flex flex-1 justify-between">
          {currentWeek.map((day, index) => (
            <button
              key={index}
              onClick={() => buscarViajesPorFecha(day)}
              className={`flex flex-col items-center p-2 rounded-md ${
                isDaySelected(day) ? "bg-red-100 text-red-700 font-medium" : "hover:bg-gray-200 text-gray-700"
              }`}
            >
              <span className="text-sm">{formatDayName(day)}</span>
              <span className="font-medium">{day.getDate().toString().padStart(2, "0")}</span>
            </button>
          ))}
        </div>

        <button
          onClick={nextWeek}
          className="p-2 rounded-full hover:bg-gray-200 text-gray-700"
          aria-label="Semana siguiente"
        >
          <span className="text-xl font-bold">&rarr;</span>
        </button>
      </div>

      {/* Viajes disponibles */}
      <h1 className="text-xl font-bold mb-4 text-gray-800">Viajes Disponibles</h1>

      {loading ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-red-600 mb-2"></div>
          <p className="text-gray-600">Buscando viajes...</p>
        </div>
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
              <div className="text-center py-8 bg-gray-50 rounded-lg">
                <p className="text-red-600 font-semibold">No hay trenes para los criterios seleccionados.</p>
                <p className="text-gray-600 mt-2">Prueba a seleccionar otra fecha o cambiar tu búsqueda.</p>
              </div>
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
            <div className="text-center py-8 bg-gray-50 rounded-lg">
              <p className="text-red-600 font-semibold">No hay trenes para los criterios seleccionados.</p>
              <p className="text-gray-600 mt-2">Prueba a seleccionar otra fecha o cambiar tu búsqueda.</p>
            </div>
          )}
        </>
      )}

      {/* Botón Siguiente */}
      <div className="flex justify-end mt-6">
        <ButtonSiguiente tipoViaje={tipoViaje} />
      </div>
    </div>
  )
}

export default ReservaViajes
