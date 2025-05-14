"use client"

import ButtonDescargar from "./buttonDescargar"
import ButtonCancelar from "./buttonCancelar"
import { generarPDF } from "@/app/utils/generarPDF"
import { useState, useEffect } from "react"
import { get_viaje } from "@/app/lib/api"

export default function Billete({ billete, onCancel = () => {} }) {
  const [viajeInfo, setViajeInfo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchViajeInfo = async () => {
      try {
        setLoading(true)
        console.log("Obteniendo información del viaje ID:", billete.ID_VIAJE)
        const info = await get_viaje(billete.ID_VIAJE)
        console.log("Información del viaje recibida:", info)
        setViajeInfo(info)
        setError(null)
      } catch (err) {
        console.error("Error al obtener información del viaje:", err)
        setError("No se pudo cargar la información del viaje")
      } finally {
        setLoading(false)
      }
    }

    if (billete && billete.ID_VIAJE) {
      fetchViajeInfo()
    }
  }, [billete])
  if (loading) return <div className="p-6 text-center">Cargando datos del viaje…</div>
  if (error)   return <div className="p-6 text-red-500 text-center">{error}</div>

  const handleDescargar = () => {
    if (viajeInfo) {
      generarPDF(billete, viajeInfo)
    } else {
      alert("No se puede descargar el billete sin la información del viaje")
    }
  }
  const handleCancelClick = () => onCancel(billete.ID_TICKET)

  const yaCancelado = billete.ESTADO === "CANCELADO"

  // Sólo si viajeInfo existe armamos la fecha y comparamos
  let yaPasado = false
  if (viajeInfo) {
    const fechaViaje = new Date(viajeInfo.FECHA)
    const hoy        = new Date()
    yaPasado         = fechaViaje < hoy
  }

  const fechaCompra = new Date(billete.FECHA_COMPRA).toLocaleDateString("es-ES")

  // Formatear fecha del viaje si está disponible
  const formatearFecha = (fechaStr) => {
    if (!fechaStr) return ""
    const fecha = new Date(fechaStr)
    return fecha.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  // Generar un color aleatorio pero consistente basado en el ID del billete
  const getColor = () => {
    const colors = [
      "from-red-500 to-orange-500",
      "from-blue-500 to-purple-500",
      "from-green-500 to-teal-500",
      "from-purple-500 to-pink-500",
      "from-yellow-500 to-red-500",
    ]
    const index = Number.parseInt(billete.ID_TICKET.replace(/\D/g, "")) % colors.length || 0
    return colors[index]
  }

  return (
    <div className="w-full overflow-hidden rounded-xl shadow-lg">
      {/* Cabecera del billete con gradiente */}
      <div className={`bg-gradient-to-r ${getColor()} p-6 relative overflow-hidden`}>
        {/* Elementos decorativos */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-white opacity-10 rounded-full -ml-20 -mb-20"></div>

        <div className="relative flex justify-between items-start">
          <div>
            <h3 className="font-bold text-2xl text-white mb-1">Billete de Tren</h3>
            <p className="text-white opacity-80 text-sm">MasTenfe</p>
          </div>
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-4 py-2">
            <p className="font-bold text-xl text-black">#{billete.ID_TICKET}</p>
            <p className="text-xs text-white opacity-80">{fechaCompra}</p>
          </div>
        </div>

        {/* Información de origen y destino */}
        {viajeInfo && (
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <div className="text-left">
                <p className="text-xs text-white opacity-80">Origen</p>
                <p className="font-bold text-2xl text-white">{viajeInfo.ORIGEN}</p>
              </div>
              <div className="flex-1 mx-4 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-white"></div>
                <div className="flex-1 h-0.5 bg-white bg-opacity-50 mx-1"></div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div className="flex-1 h-0.5 bg-white bg-opacity-50 mx-1"></div>
                <div className="w-3 h-3 rounded-full bg-white"></div>
              </div>
              <div className="text-right">
                <p className="text-xs text-white opacity-80">Destino</p>
                <p className="font-bold text-2xl text-white">{viajeInfo.DESTINO}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Cuerpo del billete */}
      <div className="bg-white p-6">
        {/* Información del viaje */}
        {loading ? (
          <div className="flex justify-center items-center h-20">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-red-600"></div>
          </div>
        ) : error ? (
          <div className="mb-4 p-3 bg-red-50 rounded text-red-600 text-center">{error}</div>
        ) : viajeInfo ? (
          <div className="mb-6">
            <div className="flex justify-between mb-4">
              <div className="flex items-center">
                <div className="bg-red-100 p-2 rounded-full mr-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-red-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Fecha</p>
                  <p className="font-medium text-gray-800">{formatearFecha(viajeInfo.FECHA)}</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-100 p-2 rounded-full mr-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Hora de salida</p>
                  <p className="font-medium text-gray-800">{viajeInfo.HORA}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-4 p-3 bg-gray-100 rounded text-gray-600 text-center">
            No se pudo cargar la información del viaje
          </div>
        )}

        {/* Línea divisoria con patrón */}
        <div className="relative py-2 mb-6">
          <div className="absolute left-0 right-0 border-t border-dashed border-gray-300"></div>
          <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 h-16 w-16 rounded-full bg-gray-100"></div>
          <div className="absolute -right-8 top-1/2 transform -translate-y-1/2 h-16 w-16 rounded-full bg-gray-100"></div>
        </div>

        {/* Detalles del billete */}
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 bg-gray-50 p-4 rounded-lg flex items-center">
            <div className="bg-green-100 p-2 rounded-full mr-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Estado</p>
              <p className="font-medium text-gray-800 capitalize">{billete.ESTADO.toLowerCase()}</p>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg flex items-center">
            <div className="bg-purple-100 p-2 rounded-full mr-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-purple-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Precio</p>
              <p className="font-medium text-gray-800">{billete.PRECIO_PAGADO} €</p>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg flex items-center">
            <div className="bg-yellow-100 p-2 rounded-full mr-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-yellow-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Vagón</p>
              <p className="font-medium text-gray-800">{billete.VAGON}</p>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg flex items-center">
            <div className="bg-pink-100 p-2 rounded-full mr-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-pink-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Asiento</p>
              <p className="font-medium text-gray-800">{billete.ASIENTO}</p>
            </div>
          </div>
        </div>
        {/* Código QR */}
        <div className="mt-6 flex justify-center items-center">
          <div className="max-w-xs w-full bg-white p-4 border border-gray-200 rounded-lg shadow-sm text-center mx-auto">
            <img src="/qr.jpg" alt="QR Code" width={128} height={128} className="mx-auto"/>
            <p className="text-center text-xs text-gray-500 mt-1">Escanea para embarcar</p>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="mt-6 flex justify-between">
          <ButtonDescargar onClick={handleDescargar} />
          {!yaCancelado && !yaPasado && (
          <ButtonCancelar onClick={handleCancelClick} />
        )}
        </div>
      </div>
    </div>
  )
}
