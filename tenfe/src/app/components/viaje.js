export default function Viaje({ viaje, mode, viajeSeleccionado, setViajeSeleccionado }) {
  const { ID_VIAJE, ORIGEN, DESTINO, FECHA, PRECIO, HORA } = viaje;

  const isVuelta =
    typeof window !== "undefined" &&
    window.location.pathname.includes("reserva_viajes") &&
    document.querySelector("button.border-gray-800:last-child")

  return (
    <div
      className={`
        w-full                      /* ocupa el 100% */
        border rounded-lg p-4 mb-4 flex items-center justify-between shadow-md
        ${viajeSeleccionado === ID_VIAJE ? "bg-blue-50 border-blue-500" : "bg-white border-gray-300"}
      `}
    >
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
          <label className="inline-flex items-center gap-1">
            <input
              type="radio"
              name="selectedViaje"
              value={ID_VIAJE}
              checked={viajeSeleccionado === ID_VIAJE}
              onChange={() => {
                setViajeSeleccionado(ID_VIAJE)
                // Guardar en sessionStorage según si es viaje de ida o vuelta
                if (isVuelta) {
                  sessionStorage.setItem("viajeVueltaSeleccionado", JSON.stringify(viaje))
                } else {
                  sessionStorage.setItem("viajeSeleccionado", JSON.stringify(viaje))
                }
              }}
            />
            Seleccionar
          </label>
        )}
        {mode === "admin" && (
          <button className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600">Eliminar</button>
        )}
      </div>
    </div>
  )
}