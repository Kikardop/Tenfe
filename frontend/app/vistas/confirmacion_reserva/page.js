"use client"

import Billete from "../../../components/billete"
import ButtonAceptar from "../../../components/buttonAceptar"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { get_user_data } from "../../../lib/api"


export default function ConfirmacionReserva() {
  const [viajes, setViajes] = useState([])
  const [userId, setUserId] = useState(null)
  const [vagon, setVagon] = useState({})
  const [asiento, setAsiento] = useState({})
  const [billetes, setBilletes] = useState([])
  const [precioTotal, setPrecioTotal] = useState(0)
  const router = useRouter()

  useEffect(() => {
    // Verificar que estamos en el navegador antes de acceder a sessionStorage
    if (typeof window === "undefined") return

    const tipo = sessionStorage.getItem("tipoViaje")

    try {
      get_user_data()
        .then(user => {
          setUserId(user.ID_USUARIO);
        })
        .catch(err => {
          console.error("No se pudo obtener usuario:", err);
        });

      if (tipo === "idaVuelta") {
        // Para viajes de ida y vuelta
        const idaStr = sessionStorage.getItem("viajeSeleccionadoIda")
        const vueltaStr = sessionStorage.getItem("viajeSeleccionadoVuelta")

        if (!idaStr || !vueltaStr) {
          console.error("Faltan datos de viajes seleccionados")
          return
        }

        const ida = JSON.parse(idaStr)
        const vuelta = JSON.parse(vueltaStr)

        // Calcular precio total
        const total = Number.parseFloat(ida.PRECIO) + Number.parseFloat(vuelta.PRECIO)
        setPrecioTotal(total)

        setViajes([ida, vuelta])
        setVagon({
          ida: Math.floor(Math.random() * 10) + 1,
          vuelta: Math.floor(Math.random() * 10) + 1,
        })
        setAsiento({
          ida: Math.floor(Math.random() * 100) + 1,
          vuelta: Math.floor(Math.random() * 100) + 1,
        })
      } else {
        // Para viajes de solo ida
        const soloIdaStr = sessionStorage.getItem("viajeSeleccionadoIda")

        if (!soloIdaStr) {
          console.error("No se encontró viaje seleccionado")
          return
        }

        const soloIda = JSON.parse(soloIdaStr)
        // Establecer precio total para viaje de solo ida
        setPrecioTotal(Number.parseFloat(soloIda.PRECIO))

        setViajes([soloIda])
        setVagon({ ida: Math.floor(Math.random() * 10) + 1 })
        setAsiento({ ida: Math.floor(Math.random() * 100) + 1 })
      }
    } catch (error) {
      console.error("Error al procesar datos de viajes:", error)
    }
  }, [])

  const onBilletesCreado = (nuevos) => {
    setBilletes(nuevos)
  }

  if (!viajes.length || userId === null) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white rounded-xl shadow-md max-w-3xl mx-auto">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600 mb-4"></div>
        <p className="text-gray-600">Cargando información de reserva...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-xl shadow-md max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800">Confirmación de Reserva</h1>

      <div className="w-full space-y-6">
        {billetes.length > 0 ? (
          // 1) Tras pulsar "Confirmar Reserva": muestro los billetes de la API
          billetes.map((b) => (
            <Billete key={b.ID_TICKET} billete={b} />
          ))
        ) : (
          // 2) Antes de confirmar: muestro la vista previa que tú ya pintabas
          viajes.map((viaje, idx) => (
            <div key={idx} className="border border-gray-200 p-6 rounded-lg bg-gray-50">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg text-gray-800">
                  {idx === 0 ? "Viaje de Ida" : "Viaje de Vuelta"}
                </h3>
                <span className="font-bold text-xl text-red-600">
                  {viaje.PRECIO} €
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center mr-2 text-white font-bold">
                    O
                  </div>
                  <span className="font-medium text-gray-800">{viaje.ORIGEN}</span>
                  <span className="mx-2 text-gray-500">→</span>
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center mr-2 text-white font-bold">
                    D
                  </div>
                  <span className="font-medium text-gray-800">{viaje.DESTINO}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Fecha</p>
                    <p className="font-medium text-black">{viaje.FECHA}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Hora de salida</p>
                    <p className="font-medium text-black">{viaje.HORA}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Vagón</p>
                    <p className="font-medium text-black">
                      {vagon[idx === 0 ? "ida" : "vuelta"]}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Asiento</p>
                    <p className="font-medium text-black">
                      {asiento[idx === 0 ? "ida" : "vuelta"]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}

        {billetes.length === 0 && (
          <div className="flex justify-between items-center mt-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 font-medium">Precio Total:</p>
              <p className="text-2xl font-bold text-red-600">{precioTotal.toFixed(2)} €</p>
            </div>
            <ButtonAceptar
              viajes={viajes}
              vagon={vagon}
              asiento={asiento}
              onSuccess={onBilletesCreado}
            />
          </div>
        )}
      </div>

      {billetes.length > 0 && (
        <button
          className="mt-6 text-red-600 hover:text-red-700 font-medium transition-colors duration-200"
          onClick={() => router.push("/vistas/pagina_principal")}
        >
          Volver al inicio
        </button>
      )}
    </div>
  )
}
