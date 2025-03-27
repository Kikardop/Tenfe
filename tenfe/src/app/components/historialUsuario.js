"use client";

import Billete from "./billete";
import "../globals.css";

export default function HistorialUsuario({ historial }) {
  return (
    <div className="historial-container">
      <h2 className="historial-title">Mis Viajes</h2>
      <div className="historial-list">
        {historial.map((billete) => (
          <Billete key={billete.id} billete={billete} />
        ))}
      </div>
    </div>
  );
}