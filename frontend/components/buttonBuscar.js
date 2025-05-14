"use client";
import { useRouter } from "next/navigation";
import { buscarViajesUsuario } from "@/app/lib/api";


export default function ButtonBuscar({ origen, destino, fecha, tipoViaje, fechaVuelta }) {
  const router = useRouter();
  const handleClick = async() => {
    if (!origen || !destino || !fecha) {
      alert("Por favor, completa todos los campos.");
      return;
    }
    if (tipoViaje === "idaVuelta" && !fechaVuelta) {
      alert("Por favor, selecciona la fecha de vuelta.");
      return;
    }
    if (origen === destino) {
      alert("El origen y el destino no pueden ser iguales.");
      return;
    }

    try {
      // Petición de ida
      sessionStorage.clear();
      const datosIda = { origen, destino, fecha };
      const resultadoIda = await buscarViajesUsuario(datosIda);

      if (tipoViaje === "idaVuelta") {
        // Petición de vuelta: intercambiamos origen y destino y usamos fechaVuelta
        const datosVuelta = {
          origen: destino,
          destino: origen,
          fecha: fechaVuelta
        };
        const resultadoVuelta = await buscarViajesUsuario(datosVuelta);

        if (resultadoIda.length > 0 && resultadoVuelta.length > 0) {
          sessionStorage.setItem("resultadoIda", JSON.stringify(resultadoIda));
          sessionStorage.setItem("resultadoVuelta", JSON.stringify(resultadoVuelta));
          sessionStorage.setItem("tipoViaje", tipoViaje);
          router.push("/vistas/reserva_viajes");
          return;
        } else {
          alert("No se encontraron viajes disponibles para ida y/o vuelta.");
          return;
        }
      }

      // Solo ida
      if (resultadoIda.length > 0) {
        sessionStorage.setItem("resultadoIda", JSON.stringify(resultadoIda));
        sessionStorage.setItem("tipoViaje", tipoViaje);
        router.push("/vistas/reserva_viajes");
      } else {
        alert("No se encontraron viajes disponibles.");
      }
    } catch (error) {
      console.error("Error al buscar viajes:", error);
      alert("Ocurrió un error al buscar viajes. Por favor, inténtalo de nuevo más tarde.");
    }
  };
  return (
    <button
      className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium transition-colors duration-200 h-12 flex items-center justify-center"
      onClick={handleClick}
    >
      Buscar
    </button>
  );
}