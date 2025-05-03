"use client";
import { create_billete } from "@/app/api";

import { useRouter } from "next/navigation";
export default function ButtonAceptar({ userId, viajes, vagon, asiento, onSuccess }) {
  const router = useRouter();

  const handleClick = async () => {
    try {
      // Crear billete(s) según el tipo de viaje
      const promises = viajes.map((viaje, idx) => {
        const cuerpo = {
          ID_USUARIO: userId,
          ID_VIAJE: viaje.ID_VIAJE,
          VAGON: idx === 0 ? vagon.ida : vagon.vuelta,
          ASIENTO: idx === 0 ? asiento.ida : asiento.vuelta,
          PRECIO_PAGADO: viaje.PRECIO,
          ESTADO: 'CONFIRMADO'
        };
        return create_billete(cuerpo);
      });
      const nuevosBilletes = await Promise.all(promises);
      onSuccess(nuevosBilletes);
      // Redirigir a la página principal del usuario
      router.push("/");
    } catch (err) {
      console.error("Error al crear los billetes:", err);
      alert("No se pudo confirmar la reserva. Inténtalo de nuevo.");
    }
  };


  return (
    <button
      className="bg-blue-500 text-white py-3 px-5 rounded font-medium"
      onClick={handleClick}
    >
      Aceptar
    </button>
  );
}
