"use client";
import { useRouter } from "next/navigation";
import { buscarViajes, buscarViajesUsuario } from "@/app/api";


export default function ButtonBuscar({ origen, destino, fecha, tipoViaje}) {
  const router = useRouter();
  const handleClick = async() => {
    if (!origen || !destino || !fecha) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    try {
    const datosViaje ={origen, destino, fecha, tipoViaje};

    const resultado = await buscarViajesUsuario(datosViaje);

    if (resultado) {
      sessionStorage.setItem("resultadoViaje", JSON.stringify(resultado)); 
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
    <button className="bg-blue-500 text-white py-3 px-5 rounded font-medium" onClick={handleClick}>
      Buscar
    </button>
  );
}