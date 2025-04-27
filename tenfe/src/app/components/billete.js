"use client";

import ButtonDescargar from "./buttonDescargar";
import ButtonCancelar from "./buttonCancelar";
import { generarPDF } from "@/app/utils/generarPDF";
import Image from "next/image";
export default function Billete({ billete }) {

  const handleDescargar = () => {
    generarPDF(billete);
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg p-6 flex gap-6">
      {/* 1) Datos en grid */}
      <div className="flex-1 grid grid-cols-2 gap-4 text-black">
        {/* Origen → Destino */}
        <div className="col-span-2 text-xl font-bold text-gray-900">
          {billete.origen} → {billete.destino}
        </div>

        {/* Fecha */}
        <div className="bg-white border border-gray-200 rounded-lg p-2 text-center text-black">
          <div className="text-sm font-semibold">Fecha</div>
          <div>{billete.fecha}</div>
        </div>

        {/* Hora */}
        <div className="bg-white border border-gray-200 rounded-lg p-2 text-center text-black">
          <div className="text-sm font-semibold">Hora</div>
          <div>{billete.hora}</div>
        </div>

        {/* Vagón */}
        <div className="bg-white border border-gray-200 rounded-lg p-2 text-center text-black">
          <div className="text-sm font-semibold">Vagón</div>
          <div>{billete.vagon}</div>
        </div>

        {/* Asiento */}
        <div className="bg-white border border-gray-200 rounded-lg p-2 text-center text-black">
          <div className="text-sm font-semibold">Asiento</div>
          <div>{billete.asiento}</div>
        </div>

        {/* ID Carnet */}
        <div className="col-span-2 bg-white border border-gray-200 rounded-lg p-2 text-center text-black">
          <div className="text-sm font-semibold">ID Carnet</div>
          <div>{billete.idCarnet}</div>
        </div>

        {/* Botones Descargar / Cancelar */}
        <div className="col-span-2 flex gap-4 justify-start">
          <ButtonDescargar onClick={handleDescargar} />
          <ButtonCancelar />
        </div>
      </div>

           {/* 2) Imagen arriba y precio justo debajo (derecha) */}
     <div className="flex flex-col items-center gap-4">
       <div className="w-40 h-32 relative overflow-hidden rounded-lg">
         <Image
           src={billete.imagen}
           alt="viaje"
           fill
           className="object-cover"
         />
       </div>
       <span className="text-3xl font-extrabold text-gray-900">
         {billete.precio}€
       </span>
     </div>
    </div>
  );
}