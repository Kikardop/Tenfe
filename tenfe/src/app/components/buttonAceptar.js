"use client"
import { create_billete, get_user_data } from "@/app/api"
import { useRouter } from "next/navigation"
import { useState, useEffect, use  } from "react"

export default function ButtonAceptar({ viajes, vagon, asiento, onSuccess }) {
  const [loading, setLoading] = useState(false)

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

  
  const handleClick = async () => {

    try {

      console.log("ID_USUARIO", userData.ID_USUARIO);
      console.log("ROL", userData.ROL);

      setLoading(true)
      const userId = userData.ID_USUARIO;
      const fechaActual = new Date().toISOString().split("T")[0]

      const payloads = viajes.map((viaje, idx) => ({
        ID_USUARIO: userId,
        ID_VIAJE:      viaje.ID_VIAJE,
        VAGON:         idx === 0 ? vagon.ida   : vagon.vuelta,
        ASIENTO:       idx === 0 ? asiento.ida : asiento.vuelta,
        PRECIO_PAGADO: viaje.PRECIO,
        ESTADO:        "CONFIRMADO",
        FECHA_COMPRA:  fechaActual,
      }))

      payloads.forEach((p, i) =>
        console.log(`Payload ${i}: ID_VIAJE =`, p.ID_VIAJE)
      )


      const nuevosBilletes = await Promise.all(
        payloads.map(cuerpo => create_billete(cuerpo))
      );
      
      // Fusiona los datos de viaje que tenías en `viajes` con la respuesta del API
      const billetesConViaje = nuevosBilletes.map((b, idx) => ({
        ...b,          // campos que devuelve el endpoint (ID_TICKET, ID_VIAJE, …)
        ...viajes[idx] // tus campos ORIGEN, DESTINO, FECHA, HORA, PRECIO…
      }));
      
      // y luego pasas ya el array combinado al onSuccess
      onSuccess(billetesConViaje);



      alert("Reserva pagada con éxito")

      if (typeof window !== "undefined") {
        sessionStorage.removeItem("viajeSeleccionado")
        sessionStorage.removeItem("viajeSeleccionadoIda")
        sessionStorage.removeItem("viajeSeleccionadoVuelta")
      }

      sessionStorage.removeItem("viajeSeleccionado");          
      sessionStorage.removeItem("viajeSeleccionadoIda");       
      sessionStorage.removeItem("viajeSeleccionadoVuelta");   

      onSuccess(nuevosBilletes)


    } catch (err) {
      console.error("Error al crear los billetes:", err)
      alert("No se pudo confirmar la reserva. Inténtalo de nuevo.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      className={`bg-red-600 hover:bg-red-700 text-white py-3 px-8 rounded-lg font-medium transition-colors duration-200 ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
      onClick={handleClick}
      disabled={loading}
    >
      {loading ? (
        <span className="flex items-center">
          <span className="inline-block animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></span>
          Procesando...
        </span>
      ) : (
        "Confirmar Reserva"
      )}
    </button>
  )
}
