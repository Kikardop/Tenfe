"use client"
import { useEffect, useState } from "react"
import { get_user_data, get_billetes_usuario } from "@/app/api"
import Buscador from "@/app/components/buscador"
import CarnetUsuario from "@/app/components/carnetUsuario"
import HistorialUsuario from "@/app/components/historialUsuario"

export default function Home() {
  // Estado para almacenar los datos del usuario y el historial de billetes
  const [userData, setUserData] = useState(null)
  const [historial, setHistorial] = useState([])
  const [idUsuario, setIdUsuario] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // 1) Al montar el componente, leemos el ID de sessionStorage
  useEffect(() => {
    // Verificar que estamos en el navegador antes de acceder a sessionStorage
    if (typeof window === "undefined") return

    const storedId = sessionStorage.getItem("usuario_id")
    if (storedId) {
      setIdUsuario(storedId)
      console.log("ID de usuario:", storedId)
    } else {
      setLoading(false)
      setError("No se encontró ID de usuario en la sesión")
    }
  }, [])

  useEffect(() => {
    if (!idUsuario) return // Esperamos a tener el ID

    const fetchData = async () => {
      try {
        setLoading(true)
        const [usuario, billetes] = await Promise.all([get_user_data(idUsuario), get_billetes_usuario(idUsuario)])

        console.log("Datos de usuario recibidos:", usuario)
        setUserData(usuario)
        setHistorial(billetes || [])
      } catch (error) {
        console.error("Error al cargar datos:", error)
        setError("Error al cargar los datos del usuario")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [idUsuario])

  return (
    <div className="max-w-4xl mx-auto p-4">
      <main className="space-y-6">
        <Buscador />

        {loading ? (
          <div className="rounded-xl shadow-md p-6 bg-white flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-red-600 mr-3"></div>
            <p className="text-gray-600">Cargando datos del usuario...</p>
          </div>
        ) : error ? (
          <div className="rounded-xl shadow-md p-6 bg-white">
            <p className="text-red-600">{error}</p>
          </div>
        ) : userData ? (
          <CarnetUsuario userData={userData} />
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
