"use client";

import Acceso from "@/app/components/acceso";
import Registro from "@/app/components/registro";

export default function Home() {
  return (
    <div className="inicio-sesion">
      <main className="main-content">
        <div className="contenedor-acceso">
            <Acceso />
            <Registro />
        </div>
      </main>
    </div>
  );
}

