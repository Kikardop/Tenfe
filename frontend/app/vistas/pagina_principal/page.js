"use client"
import { useEffect, useState, useCallback } from "react"
import { get_user_data, get_billetes_usuario } from "../../../lib/api"
import Buscador from "../../../components/buscador"
import CarnetUsuario from "../../../components/carnetUsuario"
import HistorialUsuario from "../../../components/historialUsuario"
import { usePathname } from "next/navigation"

export default function Home() {
  const [userData, setUserData]     = useState(null)
  const [historial, setHistorial]   = useState([])
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState(null)
  const pathname = usePathname()

  const fetchData = useCallback(async () => {
    if (typeof window === "undefined") return
    const accessToken = localStorage.getItem("access_token")
    if (!accessToken) {
      setLoading(false)
      setError("No se encontró token de usuario en la sesión")
      return
    }
    setLoading(true)
    try {
      const [usuario, billetes] = await Promise.all([
        get_user_data(),
        get_billetes_usuario()
      ])
      setUserData(usuario)
      setHistorial(billetes || [])
      setError(null)
    } catch (err) {
      console.error("Error al cargar datos:", err)
      setError("Error al cargar los datos del usuario")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (pathname === "/vistas/pagina_principal") {
      fetchData()
    }
  }, [pathname, fetchData])

  return (
    <div className="max-w-4xl mx-auto p-4">
      <main className="space-y-6">
        <Buscador />

        {loading ? (
          <div className="rounded-xl shadow-md p-6 bg-white flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-red-600 mr-3" />
            <p className="text-gray-600">Cargando datos del usuario...</p>
          </div>
        ) : error ? (
          <div className="rounded-xl shadow-md p-6 bg-white">
            <p className="text-red-600">{error}</p>
          </div>
        ) : userData ? (
          <CarnetUsuario/>
        ) : (
          <div className="rounded-xl shadow-md p-6 bg-white">
            <p className="text-red-600">No se pudieron cargar los datos del usuario</p>
          </div>
        )}

        <HistorialUsuario historial={historial} setHistorial={setHistorial} />
      </main>
    </div>
  )
}
