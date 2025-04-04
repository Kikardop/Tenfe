"use client";

import Billete from "@/app/components/billete";
import ButtonAceptar from "@/app/components/buttonAceptar";


export default function Home() {
    const billetes = []; // Aquí deberías obtener los billetes de la reserva, por ejemplo, desde un contexto o una API
  
  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <h1 className="text-2xl font-bold">Confirmación de reserva</h1>

      {billetes.map((b, i) => (
        <div key={i} className="w-full max-w-3xl">
          <Billete billete={b} />
        </div>
      ))}

      <ButtonAceptar />
    </div>
  );
}