"use client";

import { get_user_data } from "@/app/lib/api";
import { useEffect, useState } from "react";

export default function CarnetUsuario() {

  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    get_user_data()
      .then(data => setUserData(data))
      .catch(err => {
        console.error("Error cargando usuario:", err);
        setError("No se pudo cargar la información del usuario.");
      });
  }, []);

// Verificar que userData existe y tiene las propiedades necesarias
if (!userData || !userData.NOMBRE) {
  return (
    <div className="rounded-xl shadow-md p-4 bg-white mb-4 flex items-center justify-center">
      <p className="text-gray-500">Cargando información del usuario...</p>
    </div>
  )
}

  return (
    <div className="rounded-xl shadow-md p-6 bg-white mb-4 border-l-4 border-red-500">
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-red-500 flex items-center justify-center text-white text-xl font-bold">
          {userData.NOMBRE ? userData.NOMBRE.charAt(0) : "U"}
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg text-gray-800">
            {userData.NOMBRE} {userData.APELLIDOS}
          </h3>
          <div className="flex flex-col sm:flex-row sm:gap-4 text-sm">
            <span className="text-gray-600">DNI: {userData.DNI}</span>
            <span className="text-gray-600">ID: {userData.ID_USUARIO}</span>
          </div>
        </div>
      </div>
    </div>
  );
}