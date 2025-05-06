"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DatosPersonales() {
  const [userData, setUserData] = useState(null);
  const router = useRouter();

  useEffect(() => {
    // Check if the user is signed in
    const usuarioId = sessionStorage.getItem("usuario_id");
    const nombre = sessionStorage.getItem("nombre");
    const telefono = sessionStorage.getItem("telefono");
    const email = sessionStorage.getItem("email");
    const dni = sessionStorage.getItem("dni");

    if (!usuarioId) {
      // Redirect to inicio_sesion if not signed in
      router.push("/vistas/inicio_sesion");
    } else {
      // Set user data if signed in
      setUserData({ nombre, telefono, email, dni });
    }
  }, [router]);

  if (!userData) {
    // Show a loading state while checking session
    return <div>Cargando...</div>;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow p-8 bg-gray-100">
        <div className="bg-white shadow-md rounded-lg p-6 max-w-md mx-auto">
          <h2 className="text-xl font-bold mb-4">Información del Usuario</h2>
          <ul className="space-y-2">
            <li>
              <strong>Nombre:</strong> {userData.nombre}
            </li>
            <li>
              <strong>Teléfono:</strong> {userData.telefono}
            </li>
            <li>
              <strong>Email:</strong> {userData.email}
            </li>
            <li>
              <strong>DNI:</strong> {userData.dni}
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}