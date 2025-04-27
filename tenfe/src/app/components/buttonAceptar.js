"use client";
import { useRouter } from "next/navigation";
import { createBillete, addHistorialBillete } from "@/app/api";

export default function ButtonAceptar({ billete }) {
  const router = useRouter();

  const handleClick = async () => {
    try {
      const userId = sessionStorage.getItem("usuario_id");
      if (!userId) {
        alert("Usuario no identificado");
        return;
      }

      // 1) Crear el billete en el backend
      const newBillete = await createBillete({
        ID_USUARIO: userId,
        ID_VIAJE:   billete.ID_VIAJE,
        VAGON:      billete.vagon,
        ASIENTO:    billete.asiento,
        ESTADO:     "reservado"
      });

      // 2) Añadir ese billete al historial
      await addHistorialBillete(userId, newBillete.ID_BILLETE);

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
