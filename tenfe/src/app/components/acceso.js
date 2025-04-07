"use client";

import { useState } from "react";

import "../globals.css";
import ButtonAceptar from "./buttonEntrar";

export default function Acceso({}) {
  const [usuario, setUsuario] = useState("");
  const [contraseña, setContraseña] = useState("");


  return (
    <div className="formulario-acceso">
      <h2 className="acceso-titulo">ACCESO</h2>
      <div className="acceso-row">
        <input
          type="text"
          placeholder="ID CARNET"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          className="acceso-input text-input"
        />
        <input
          type="password"
          placeholder="CONTRASEÑA"
          value={contraseña}
          onChange={(e) => setContraseña(e.target.value)}
          className="acceso-input text-input"
        />
      </div>
      <div className="acceso-row">
        <ButtonAceptar usuario={usuario} contraseña={contraseña}/>
      </div>
    </div>
  );
}
