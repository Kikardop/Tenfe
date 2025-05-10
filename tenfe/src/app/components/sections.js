"use client";

import { useRouter, usePathname } from "next/navigation";
import { get_user_data } from "@/app/api"; // Usa la función existente para obtener los datos del usuario


export default function Sections() {
  const router = useRouter();
  const path = usePathname();

  const handleRedirect = async () => {
    const token = localStorage.getItem("access_token");

    if (token) {
      try {
        // Obtener los datos del usuario desde la API
        const userData = await get_user_data();
        const userRole = userData.ROL; // Asegúrate de que "ROL" sea el campo correcto en la respuesta

        console.log("Rol del usuario:", userRole);

        if (userRole === 1) {
          // Si el rol es "1" (administrador), redirige a la página de opciones de administrador
          router.push("/vistas/opcion_admin");
        } else {
          // Si el rol no es "1", redirige a la página principal
          router.push("/vistas/pagina_principal");
        }
      } catch (error) {
        console.error("Error al obtener los datos del usuario:", error);
        alert("Error: No se pudo validar el usuario. Por favor, inicie sesión nuevamente.");
        router.push("/vistas/inicio_sesion");
      }
    } else {
      if (path === "/") {
        // en home, no hacer nada
        return;
      }
      // en login o registro, volver a home
      router.push("/");
    }
  };

  return (
    <div className="flex gap-6">
      <button
        onClick={handleRedirect}
        className="text-white hover:text-gray-300 focus:outline-none"
      >
        Tenfe
      </button>
    </div>
  );
}