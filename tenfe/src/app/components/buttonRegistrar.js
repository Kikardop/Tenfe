"use client";

import "../globals.css";

export default function ButtonRegistrar({ onClick }) {
  return (
    <button className="button-registrar" onClick={onClick}>
      Registrar
    </button>
  );
}