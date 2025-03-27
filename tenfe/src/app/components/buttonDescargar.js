"use client";

import "../globals.css";

export default function ButtonDescargar({ onClick }) {
  return (
    <button className="button-descargar" onClick={onClick}>
      Descargar Billete
    </button>
  );
}