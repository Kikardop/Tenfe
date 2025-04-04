"use client";



export default function ButtonBuscar({ origen, destino, fecha, onBuscar }) {
  const handleClick = () => {
    onBuscar({ origen, destino, fecha });
  };
  return (
    <button className="bg-blue-500 text-white py-3 px-5 rounded font-medium" onClick={handleClick}>
      Buscar
    </button>
  );
}