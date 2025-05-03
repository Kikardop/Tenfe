"use client";

import Billete from "@/app/components/billete";
import ButtonAceptar from "@/app/components/buttonAceptar";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ConfirmacionReserva() {
  const [viajes, setViajes] = useState([]);
  const [userId, setUserId] = useState(null);
  const [vagon, setVagon] = useState({});
  const [asiento, setAsiento] = useState({});
  const [billetes, setBilletes] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const tipo = sessionStorage.getItem("tipoViaje");
    const storedId = sessionStorage.getItem("usuario_id");
    if (!storedId) return;
    setUserId(parseInt(storedId, 10));

    if (tipo === "idaVuelta") {
      const ida = JSON.parse(sessionStorage.getItem("viajeSeleccionadoIda"));
      const vuelta = JSON.parse(sessionStorage.getItem("viajeSeleccionadoVuelta"));
      setViajes([ida, vuelta]);
      setVagon({ ida: Math.floor(Math.random() * 10) + 1, vuelta: Math.floor(Math.random() * 10) + 1 });
      setAsiento({ ida: Math.floor(Math.random() * 100) + 1, vuelta: Math.floor(Math.random() * 100) + 1 });
    } else {
      const soloIda = JSON.parse(sessionStorage.getItem("viajeSeleccionado"));
      setViajes([soloIda]);
      setVagon({ ida: Math.floor(Math.random() * 10) + 1 });
      setAsiento({ ida: Math.floor(Math.random() * 100) + 1 });
    }
  }, []);

  const onBilletesCreado = (nuevos) => {
    setBilletes(nuevos);
  };

  if (!viajes.length || userId === null) return null;

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <h1 className="text-2xl font-bold text-black">Confirmación de reserva</h1>
      <div className="w-full max-w-3xl space-y-4">
        {!billetes.length ? (
          viajes.map((viaje, idx) => (
            <div key={idx} className="border p-4 rounded text-black">
              <p><strong>De:</strong> {viaje.ORIGEN} → <strong>A:</strong> {viaje.DESTINO}</p>
              <p><strong>Fecha:</strong> {viaje.FECHA} a las {viaje.HORA}</p>
              <p><strong>Precio:</strong> {viaje.PRECIO} €</p>
              <p><strong>Vagón:</strong> {vagon[idx === 0 ? 'ida' : 'vuelta']} &nbsp;
              <strong>Asiento:</strong> {asiento[idx === 0 ? 'ida' : 'vuelta']}</p>
            </div>
          ))
        ) : (
          billetes.map((b) => <Billete key={b.ID_TICKET} billete={b} />)
        )}
        {!billetes.length && (
          <ButtonAceptar
            userId={userId}
            viajes={viajes}
            vagon={vagon}
            asiento={asiento}
            onSuccess={onBilletesCreado}
          />
        )}
      </div>
      {billetes.length > 0 && (
        <button
          className="mt-4 text-blue-600 underline"
          onClick={() => router.push("/")}
        >
          Volver al inicio
        </button>
      )}
    </div>
  );
}