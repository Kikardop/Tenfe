"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { get_user_data } from "@/app/api";
import InformacionUsuario from "@/app/components/informacionUsuario";

export default function DatosPersonales() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const token = localStorage.getItem("access_token");
        if (!token) {
          setError("No se encontró un token de autenticación");
          router.push("/vistas/inicio_sesion");
          return;
        }

        const usuario = await get_user_data();
        setUserData(usuario);
      } catch (error) {
        setError("No se pudo cargar la información del usuario");
        console.error("Error al cargar datos del usuario", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-lg font-semibold text-gray-600">Cargando datos del usuario...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-lg font-semibold text-red-600">{error}</div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-lg font-semibold text-gray-600">No se encontraron datos del usuario.</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Encabezado */}
      <header className="bg-blue-600 text-white py-4 shadow-md">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold">Datos Personales</h1>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Información del Usuario</h2>
          {/* Componente para mostrar los datos del usuario */}
          <InformacionUsuario userData={userData} />
        </div>
      </main>

    </div>
  );
}