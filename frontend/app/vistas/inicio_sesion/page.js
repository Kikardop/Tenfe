"use client";

import Acceso from "../../../components/acceso";
import Registro from "../../../components/registro";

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

