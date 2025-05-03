"use client";

import ButtonDescargar from "./buttonDescargar";
import ButtonCancelar from "./buttonCancelar";
import { generarPDF } from "@/app/utils/generarPDF";
import Image from "next/image";

export default function Billete({ billete }) {

  const handleDescargar = () => {
    generarPDF(billete);
  };
  const fechaCompra = new Date(billete.FECHA_COMPRA).toLocaleDateString("es-ES");

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row md:justify-between gap-6 text-black">
      {/* Información del billete */}
      <div className="flex-1 grid grid-cols-2 gap-4">
        {/* Ticket ID */}
        <div className="col-span-2 text-xl font-bold">
          Ticket #{billete.ID_TICKET}
        </div>

        {/* Fecha de compra */}
        <div className="bg-white border border-gray-200 rounded-lg p-2 text-center">
          <div className="text-sm font-semibold">Fecha de compra</div>
          <div className="text-base">{fechaCompra}</div>
        </div>

        {/* Estado */}
        <div className="bg-white border border-gray-200 rounded-lg p-2 text-center">
          <div className="text-sm font-semibold">Estado</div>
          <div className="text-base">{billete.ESTADO.toLowerCase()}</div>
        </div>

        {/* Vagón */}
        <div className="bg-white border border-gray-200 rounded-lg p-2 text-center">
          <div className="text-sm font-semibold">Vagón</div>
          <div className="text-base">{billete.VAGON}</div>
        </div>

        {/* Asiento */}
        <div className="bg-white border border-gray-200 rounded-lg p-2 text-center">
          <div className="text-sm font-semibold">Asiento</div>
          <div className="text-base">{billete.ASIENTO}</div>
        </div>

        {/* Precio pagado */}
        <div className="col-span-2 bg-white border border-gray-200 rounded-lg p-2 text-center">
          <div className="text-sm font-semibold">Precio pagado</div>
          <div className="text-base">{billete.PRECIO_PAGADO} €</div>
        </div>

        {/* IDs */}
        <div className="col-span-2 flex flex-wrap gap-4 justify-start">
          <div className="text-sm">
            <span className="font-semibold">ID Usuario:</span> {billete.ID_USUARIO}
          </div>
          <div className="text-sm">
            <span className="font-semibold">ID Viaje:</span> {billete.ID_VIAJE}
          </div>
        </div>

        {/* Botones */}
        <div className="col-span-2 flex gap-4 justify-start">
          <ButtonDescargar onClick={handleDescargar} />
          <ButtonCancelar />
        </div>
      </div>
    </div>
  );
}
