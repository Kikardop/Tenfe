"use client";

import ButtonDescargar from "./buttonDescargar";
import ButtonCancelar from "./buttonCancelar";
import { generarPDF } from "@/app/utils/generarPDF";
export default function Billete({ billete }) {

  const handleDescargar = () => {
    generarPDF(billete);
  };

  return (
    <div className="rounded-xl shadow p-4 bg-white flex gap-4 items-center">
      <div className="flex-1 flex flex-col gap-1">
        <div>
          {billete.origen} → {billete.destino}
        </div>
        <div>
          {billete.fecha} | {billete.hora}
        </div>
        <div>
          Vagón: {billete.vagon} | Asiento: {billete.asiento}
        </div>
        <div>ID Carnet: {billete.idCarnet}</div>
      </div>
      <div className="billete-image-container">
        <img src={billete.imagen} alt="viaje" className="rounded-md w-full h-auto" />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-lg font-semibold">{billete.precio}€</span>
        <ButtonDescargar onClick={handleDescargar}/>
        <ButtonCancelar />
      </div>
    </div>
  );
}