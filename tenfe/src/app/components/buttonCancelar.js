"use client";



export default function ButtonCancelar({ onClick }) {
  return (
    <button className="bg-red-500 text-white py-1 px-3 rounded font-medium" onClick={onClick}>
      Cancelar Billete
    </button>
  );
}