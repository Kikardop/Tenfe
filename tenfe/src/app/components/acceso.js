"use client";

import "../globals.css";
import ButtonAceptar from "./buttonAceptar";

export default function Acceso() {

  return (
    <div className="formulario-acceso">
      <h2 className="acceso-titulo">ACCESO</h2>
      <div className="acceso-row">
        <input
          type="text"
          placeholder="ID CARNET"
          className="acceso-input text-input"
        />
        <input
          type="text"
          placeholder="CONTRASEÑA"
          className="acceso-input text-input"
        />
      </div>
      <div className="acceso-row">
        <ButtonAceptar />
      </div>
    </div>
  );
}
