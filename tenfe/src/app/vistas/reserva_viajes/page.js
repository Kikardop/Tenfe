"use client";
import { useState, useEffect  } from "react";

import Viaje from '@/app/components/viaje';
import Siguiente from '@/app/components/buttonSiguiente';

function ReservaViajes() {

  const [viajes, setViajes] = useState([]);
  const [tipoViaje, setTipoViaje] = useState("soloIda");
  const [viajeSeleccionado, setViajeSeleccionado] = useState(null);

  useEffect(() => {
    const resultadoGuardado = sessionStorage.getItem("resultadoViaje");
    const tipo = sessionStorage.getItem("tipoViaje") || "soloIda";
    setTipoViaje(tipo);

    if (resultadoGuardado) {
      const datos = JSON.parse(resultadoGuardado);
      setViajes(datos);
    } else {
      setViajes([]);
    }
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
        <p className="text-red-600 font-semibold text-center">
          No hay viajes disponibles. Realiza una nueva búsqueda.</p>
      )}
      <Siguiente tipoViaje={tipoViaje}/>
    </div>

  );
}

export default ReservaViajes;