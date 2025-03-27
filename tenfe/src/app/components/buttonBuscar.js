"use client";

import "../globals.css";

export default function ButtonBuscar({ onClick }) {
  return (
    <button className="button-buscar" onClick={onClick}>
      Buscar
    </button>
  );
}