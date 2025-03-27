"use client";

import { useState } from "react";
import "../globals.css";
import ButtonBuscar from "./buttonBuscar";

export default function Buscador() {
  const [tipoViaje, setTipoViaje] = useState("soloIda");

  return (
    <div className="buscador-container">
      <div className="buscador-row">
        <input
          type="text"
          placeholder="Origen"
          className="buscador-input text-input"
        />
        <input
          type="text"
          placeholder="Destino"
          className="buscador-input text-input"
        />
      </div>
      <div className="buscador-row">
        <input type="date" className="buscador-input date-input" />
        {tipoViaje === "idaVuelta" && (
          <input type="date" className="buscador-input date-input" />
        )}
        <ButtonBuscar />
      </div>
      <div className="buscador-options">
        <label className="buscador-option-label">
          <input
            type="radio"
            name="tipoViaje"
            value="soloIda"
            checked={tipoViaje === "soloIda"}
            onChange={(e) => setTipoViaje(e.target.value)}
          />
          Solo Ida
        </label>
        <label className="buscador-option-label">
          <input
            type="radio"
            name="tipoViaje"
            value="idaVuelta"
            checked={tipoViaje === "idaVuelta"}
            onChange={(e) => setTipoViaje(e.target.value)}
          />
          Ida y Vuelta
        </label>
      </div>
    </div>
  );
}