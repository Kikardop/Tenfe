"use client";



export default function ButtonDescargar({ onClick }) {
  return (
    <button className="bg-green-500 text-white py-1 px-3 rounded font-medium" onClick={onClick}>
      Descargar Billete
    </button>
  );
}