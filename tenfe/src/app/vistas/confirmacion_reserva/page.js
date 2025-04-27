"use client";

import Billete from "@/app/components/billete";
import ButtonAceptar from "@/app/components/buttonAceptar";
import { useState, useEffect } from "react";


export default function ConfirmacionReserva() {
  const [billete, setBillete] = useState(null);

  useEffect(() => {
    const sel = sessionStorage.getItem("viajeSeleccionado");
    const userId = sessionStorage.getItem("usuario_id") || "";
    if (sel && userId) {
      const viaje = JSON.parse(sel);
      const randomAsiento = () => Math.floor(Math.random() * 100) + 1;
      const randomVagon = () => Math.floor(Math.random() * 10) + 1;
      setBillete({
        ID_VIAJE: viaje.ID_VIAJE,
        origen: viaje.ORIGEN,
        destino: viaje.DESTINO,
        fecha: viaje.FECHA,
        hora: viaje.HORA,
        precio: viaje.PRECIO,
        vagon: randomVagon(),
        asiento: randomAsiento(),
        idCarnet: Number(userId),
        imagen: "/logo_mastenfe.jpeg",
      });
    }
  }, []);

  if (!billete) return null;

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <h1 className="text-2xl font-bold">Confirmación de reserva</h1>
      <div className="w-full max-w-3xl">
        <Billete billete={billete} />
      </div>
      <ButtonAceptar billete={billete} />
    </div>
  );
}