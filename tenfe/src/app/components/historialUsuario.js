"use client"

import Billete from "./billete"
import { useState, useEffect } from "react"
import { update_billete_estado, get_billetes_usuario } from "@/app/api"

export default function HistorialUsuario({ historial, setHistorial }) {
  const [filtro, setFiltro] = useState("todos")

  useEffect(() => {
    const fetchHistorial = async () => {
      try {
        const todos = await get_billetes_usuario();
        setHistorial(todos);
      } catch (err) {
        console.error(err);
      }
    }
    fetchHistorial();
  }, []);

  // Filtrar billetes según el estado seleccionado
  const billetesFiltrados = !Array.isArray(historial)
    ? []
    : filtro === "todos"
      ? historial
      : historial.filter((b) => b.ESTADO.toLowerCase() === filtro.toLowerCase())

      const handleCancel = async (idTicket) => {
        try {
          const actualizado = await update_billete_estado(idTicket, "CANCELADO")
          // Actualizamos el historial local
          setHistorial((prev) =>
            prev.map((b) =>
              b.ID_TICKET === idTicket ? actualizado : b
            )
          )
        } catch (err) {
          console.error(err)
          alert("No se pudo cancelar el billete.")
        }
      }

  if (!Array.isArray(historial) || historial.length === 0) {
    return (
      <div className="rounded-xl shadow-md p-6 bg-white">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Mis Viajes</h2>
        </div>
        <div className="bg-gray-50 p-8 rounded-lg text-center">
          <div className="w-20 h-20 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-gray-700 mb-2">No hay historial de viajes</h3>
          <p className="text-gray-500 max-w-md mx-auto">
            Tus billetes aparecerán aquí una vez que hayas realizado una reserva. ¡Explora nuestros destinos y comienza
            tu aventura!
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl shadow-md p-6 bg-white">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Mis Viajes</h2>

        {/* Filtros */}
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setFiltro("todos")}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              filtro === "todos" ? "bg-white shadow-sm text-gray-800" : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => setFiltro("confirmado")}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              filtro === "confirmado" ? "bg-white shadow-sm text-gray-800" : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Confirmados
          </button>
          <button
            onClick={() => setFiltro("cancelado")}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              filtro === "cancelado" ? "bg-white shadow-sm text-gray-800" : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Cancelados
          </button>
        </div>
      </div>

      {/* Contador de billetes */}
      <div className="mb-4 text-sm text-gray-500">
        Mostrando {billetesFiltrados.length} de {historial.length} billetes
      </div>

      {/* Lista de billetes */}
      <div className="space-y-6">
        {billetesFiltrados.length > 0 ? (
          billetesFiltrados.map((billete) => <Billete key={billete.ID_TICKET} billete={billete} onCancel={handleCancel} />)
        ) : (
          <div className="bg-gray-50 p-4 rounded-lg text-center text-gray-600">
            No hay billetes que coincidan con el filtro seleccionado
          </div>
        )}
      </div>
    </div>
  )
}
