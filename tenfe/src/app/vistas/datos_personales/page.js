"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { get_user_data } from "@/app/api"; // Asegúrate de tener la función API importada
import InformacionUsuario from "@/app/components/informacionUsuario"; // Importamos el nuevo componente

export default function DatosPersonales() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  // Obtener datos del usuario desde la API utilizando el token
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Obtener el token desde localStorage
        const token = localStorage.getItem("access_token");
        if (!token) {
          setError("No se encontró un token de autenticación");
          router.push("/vistas/inicio_sesion");
          return;
        }

        // Llamar a la API para obtener los datos del usuario
        const usuario = await get_user_data(); // La función `get_user_data` ya utiliza el token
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