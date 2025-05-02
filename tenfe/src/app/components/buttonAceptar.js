"use client";
import { useRouter } from "next/navigation";
import { create_billete, get_historial } from "@/app/api";

export default function ButtonAceptar({ billete }) {
  const router = useRouter();

  const handleClick = async () => {
    try {
      const userId = sessionStorage.getItem("usuario_id");
      if (!userId) {
        alert("Usuario no identificado");
        return;
      }

      console.log("ID del usuario:", userId);

      const historial = await get_historial(userId);
      if (!historial?.ID_HISTORIAL) {
        alert("No existe historial para este usuario");
        return;
      }

      const newBillete = await create_billete({
        ID_USUARIO: userId,
        ID_VIAJE:   billete.ID_VIAJE,
        ID_HISTORIAL: historial.ID_HISTORIAL,
        VAGON:      billete.VAGON,
        ASIENTO:    billete.ASIENTO,
        ESTADO:     "reservado"
      });

      if (!newBillete) {
        alert("Error al crear el billete");
        return;
      }
      alert("¡Reserva confirmada!");
      router.push("/vistas/pagina_principal");
    } catch (err) {
      console.error(err);
      alert("Falló la confirmación de la reserva: " + err.message);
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
