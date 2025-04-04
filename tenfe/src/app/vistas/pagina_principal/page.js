"use client";

import Navbar from "@/app/components/navbar";
import Buscador from "@/app/components/buscador";
import CarnetUsuario from "@/app/components/carnetUsuario";
import HistorialUsuario from "@/app/components/historialUsuario";
import Footer from "@/app/components/footer";

export default function Home() {
  // Datos de ejemplo para el carnet del usuario
  const userData = {
    nombre: "Juan Pérez",
    idCarnet: "12345"
  };

  // Datos de ejemplo para el historial de billetes
  const historial = [
    {
      id: "1",
      origen: "Madrid",
      destino: "Barcelona",
      fecha: "2025-04-15",
      hora: "10:00",
      vagon: "A",
      asiento: "12",
      idCarnet: "12345",
      imagen: "/viaje1.jpg",
      precio: "50"
    },
    {
      id: "2",
      origen: "Valencia",
      destino: "Sevilla",
      fecha: "2025-05-01",
      hora: "14:30",
      vagon: "B",
      asiento: "24",
      idCarnet: "12345",
      imagen: "/viaje2.jpg",
      precio: "70"
    }
  ];

  return (
    <div className="pagina-principal">
        <Navbar />
        <main className="main-content">
            <Buscador />
            <CarnetUsuario userData={userData} />
            <HistorialUsuario historial={historial} />
        </main>
        <Footer/>
    </div>
  );
}