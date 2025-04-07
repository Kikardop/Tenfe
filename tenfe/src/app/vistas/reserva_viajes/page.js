"use client";
import { useState, useEffect  } from "react";

import Viaje from '@/app/components/viaje';
import Siguiente from '@/app/components/buttonSiguiente';
import Buscador from '@/app/components/buscador';

function ReservaViajes() {

/*
  const billetePrueba ={
      ID_VIAJE: 1,
      ORIGEN: "Madrid",
      DESTINO: "Barcelona",
      FECHA: "2025-04-10",
      HORA: "10:00",
      PRECIO: "50€",
  }
  
  const billetePrueba2 = {
    ID_VIAJE: 2,
    ORIGEN: "Sevilla",
    DESTINO: "Valencia",
    FECHA: "2025-04-12",
    HORA: "14:00",
    PRECIO: "45€",
  };

  const billetePrueba3 = {
    ID_VIAJE: 3,
    ORIGEN: "Granada",
    DESTINO: "Málaga",
    FECHA: "2025-04-15",
    HORA: "09:30",
    PRECIO: "30€",
  };

  const billetesPrueba = [billetePrueba, billetePrueba2, billetePrueba3];
  const [viajeSeleccionado, setViajeSeleccionado] = useState(null);
*/

  const [viajes, setViajes] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      // Leer los datos guardados previamente por ButtonBuscar
      const datosGuardados = sessionStorage.getItem("datosBusqueda");

      if (datosGuardados) {
        const { origen, destino, fecha } = JSON.parse(datosGuardados);

        const resultados = await get_viajes_odf({ origen, destino, fecha });
        if (resultados) {
          setViajes(resultados);
        } else {
          alert("No se encontraron viajes.");
        }
      }
    };

    fetchData();
  }, []);

  return (
    <div className="rounded-xl shadow-md p-4 bg-gray-50 mb-4">
      <h1 className="text-xl font-bold mb-4 text-black">Viajes Disponibles</h1>
      {/* Renderiza los viajes obtenidos */}
      {viajes.length > 0 ? (
        viajes.map((viaje) => (
          <Viaje
            key={viaje.ID_VIAJE}
            viaje={viaje}
            mode="user"
            viajeSeleccionado={viajeSeleccionado}
            setViajeSeleccionado={setViajeSeleccionado}
          />
        ))
      ) : (
        <p className="text-red-600 font-semibold text-center">No hay viajes disponibles. Realiza una nueva búsqueda.</p>
      )}
      <Siguiente />
    </div>

  );
}

export default ReservaViajes;