"use client";

import "../globals.css";
import ButtonDescargar from "./buttonDescargar";
import ButtonCancelar from "./buttonCancelar";

export default function Billete({ billete }) {
  return (
    <div className="billete-container">
      <div className="billete-details">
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
        <img src={billete.imagen} alt="viaje" className="billete-image" />
      </div>
      <div className="billete-actions">
        <span className="billete-price">{billete.precio}€</span>
        <ButtonDescargar />
        <ButtonCancelar />
      </div>
    </div>
  );
}