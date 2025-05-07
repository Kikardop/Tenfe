"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { get_user_data } from "@/app/api"; // Asegúrate de tener la función API importada
import InformacionUsuario from "@/app/components/informacionUsuario"; // Importamos el nuevo componente

export default function DatosPersonales() {
  const [userData, setUserData] = useState(null);
  const [idUsuario, setIdUsuario] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  // Obtener ID de usuario desde sessionStorage
  useEffect(() => {
    if (typeof window === "undefined") return;

    const storedId = sessionStorage.getItem("usuario_id");
    if (storedId) {
      setIdUsuario(storedId);
    } else {
      setError("No se encontró ID de usuario en la sesión");
      setLoading(false);
      router.push("/vistas/inicio_sesion");
    }
  }, [router]);

  // Obtener datos del usuario desde la API
  useEffect(() => {
    if (!idUsuario) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const usuario = await get_user_data(idUsuario); // Llamamos a la API para obtener los datos
        setUserData(usuario);
      } catch (error) {
        setError("No se pudo cargar la información del usuario");
        console.error("Error al cargar datos del usuario", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [idUsuario]);

  if (loading) {
    return (
      <div className="p-6 text-center">Cargando datos del usuario...</div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-600">{error}</div>
    );
  }

  if (!userData) {
    return (
      <div className="p-6 text-center">No se encontraron datos del usuario.</div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow p-8 bg-gray-100">
        {/* Usamos el componente InformacionUsuario para mostrar los datos principales */}
        <InformacionUsuario userData={userData} />
      </main>
    </div>
  );
}
