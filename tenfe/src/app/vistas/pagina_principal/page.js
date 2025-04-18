"use client";
import { useEffect, useState } from "react";
import { fetchUserData, fetchHistorialBilletes } from "@/app/api";
import Navbar from "@/app/components/navbar";
import Buscador from "@/app/components/buscador";
import CarnetUsuario from "@/app/components/carnetUsuario";
import HistorialUsuario from "@/app/components/historialUsuario";
import Footer from "@/app/components/footer";

export default function Home() {
  // Estado para almacenar los datos del usuario y el historial de billetes
  const [userData, setUserData] = useState(null);
  const [historial, setHistorial] = useState([]);
  const idUsuario = 1; // Obtener tras login real

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usuario, historial] = await Promise.all([
          fetchUserData(idUsuario),
          fetchHistorialBilletes(idUsuario)
        ]);
        setUserData(usuario);
        setHistorial(historial);
      } catch (error) {
        console.error("Error al cargar datos:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="pagina-principal">
        <Navbar />
        <main className="main-content">
            <Buscador />
            {userData ? (
              <CarnetUsuario userData={userData} />
            ) : (
              <p>Cargando datos del usuario...</p>
            )}
            <HistorialUsuario historial={historial} />
        </main>
        <Footer />
    </div>
  );
}