"use client";

import "../globals.css";

export default function ButtonCancelar({ onClick }) {
  return (
    <button className="button-cancelar" onClick={onClick}>
      Cancelar Billete
    </button>
  );
}