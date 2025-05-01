"use client";
import { useRouter } from "next/navigation";
import { buscarViajes, buscarViajesUsuario } from "@/app/api";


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
    
    const datosViaje ={origen, destino, fecha};
    const resultadoIda = await buscarViajesUsuario(datosViaje);
    
    if(tipoViaje === "idaVuelta"){
      const datosViajeVuelta ={destino, origen, fechaVuelta};
      const resultadoVuelta = await buscarViajesUsuario(datosViajeVuelta);
      if(resultadoIda && resultadoVuelta){
        sessionStorage.setItem("resultadoIda", JSON.stringify(resultadoIda));
        sessionStorage.setItem("resultadoVuelta", JSON.stringify(resultadoVuelta));
        sessionStorage.setItem("tipoViaje", tipoViaje);
        router.push("/vistas/reserva_viajes");
      }else{
        alert("No se encontraron viajes disponibles.");
      }
    }

    if (resultadoIda) {
      sessionStorage.setItem("resultadoViaje", JSON.stringify(resultadoIda)); 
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