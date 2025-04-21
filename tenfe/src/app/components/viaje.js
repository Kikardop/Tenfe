"use client"

export default function Viaje({ viaje, mode, viajeSeleccionado, setViajeSeleccionado }) {
  const { ID_VIAJE, ORIGEN, DESTINO, FECHA, PRECIO, HORA } = viaje;

  return (
    <div className={`border rounded-lg p-4 mb-4 flex items-center justify-between shadow-md 
      ${viajeSeleccionado === ID_VIAJE ? "bg-blue-50 border-blue-500" : "bg-white border-gray-300"}`}>

    <div className="border rounded-lg p-4 mb-4 flex items-center justify-between bg-white shadow-md">
      {/* Información del viaje */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <p className="font-bold text-black">{ORIGEN}</p>
          <span className="text-black">→</span>
          <p className="font-bold text-black">{DESTINO}</p>
        </div>
        <div className="flex gap-4 text-sm text-gray-600">
          <p>
            <strong>Hora Salida:</strong> {HORA}
          </p>
          <p>
            <strong>Fecha:</strong> {FECHA}
          </p>
        </div>
      </div>

      {/* Precio y botón */}
      <div className="flex items-center gap-4">
        <p className="font-bold text-lg text-black">{PRECIO}</p>
        {mode === "user" && (
          <label className="mr-2 inline-flex items-center gap-1">
            <input
              type="radio"
              name="tipoViaje"
              value={ID_VIAJE}
              checked={viajeSeleccionado === ID_VIAJE}
              onChange={() => {
                setViajeSeleccionado(ID_VIAJE);
                sessionStorage.setItem("viajeSeleccionado", JSON.stringify(viaje));
              }}
            />
             Seleccionar
          </label>
        )}
        {mode === "admin" && (
          <button className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600">
            Eliminar
          </button>
        )}
      </div>
    </div>
  </div>
  );
}