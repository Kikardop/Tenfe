"use client";

import "../globals.css";

export default function ButtonAceptar({ onClick }) {
  return (
    <button className="button-aceptar" onClick={onClick}>
      ACEPTAR
    </button>
  );
}