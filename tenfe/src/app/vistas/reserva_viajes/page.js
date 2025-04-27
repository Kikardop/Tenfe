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
    const date    = sessionStorage.getItem("fechaViaje") || "";

    setTipoViaje(tipo);

    if (resultadoGuardado) {
      const datos = JSON.parse(resultadoGuardado);
      setViajes(datos);
    } else {
      setViajes([]);
    }
  }, []);

  console.log("ID usuario:", sessionStorage.getItem("usuario_id"));
  
  return (
    <div className="rounded-xl shadow-md p-4 bg-gray-50 mb-4">
      <h1 className="text-xl font-bold mb-1 text-black">
        Viajes Disponibles
      </h1>

      {viajes.length > 0 ? (
        viajes.map((viaje) => (
          <div key={viaje.ID_VIAJE} className="w-full mb-3">

            <Viaje
              className="w-full"
              viaje={viaje}
              mode="user"
              viajeSeleccionado={viajeSeleccionado}
              setViajeSeleccionado={setViajeSeleccionado}
            />
          </div>
        ))
      ) : (
        <p className="text-red-600 font-semibold text-center">
          No hay viajes disponibles. Realiza una nueva búsqueda.
        </p>
      )}

      <Siguiente tipoViaje={tipoViaje} />
    </div>

  );
}

export default ReservaViajes;