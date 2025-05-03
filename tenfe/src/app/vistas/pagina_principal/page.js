"use client";
import { useEffect, useState } from "react";
import { get_user_data, get_billetes_usuario } from "@/app/api";
import Buscador from "@/app/components/buscador";
import CarnetUsuario from "@/app/components/carnetUsuario";
import HistorialUsuario from "@/app/components/historialUsuario";

export default function Home() {
  // Estado para almacenar los datos del usuario y el historial de billetes
  const [userData, setUserData] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [idUsuario, setIdUsuario] = useState(null);
  

    // 1) Al montar el componente, leemos el ID de sessionStorage
    useEffect(() => {
      const storedId = sessionStorage.getItem("usuario_id");
      if (storedId) {
        setIdUsuario(storedId);
        console.log("ID de usuario:", storedId);
      }
    }, []);

  useEffect(() => {
    if (!idUsuario) return;    // Esperamos a tener el ID
    const fetchData = async () => {
      try {
        const [usuario, billetes] = await Promise.all([
          get_user_data(idUsuario),
          get_billetes_usuario(idUsuario),
          console.log(idUsuario),
        ]);
        setUserData(usuario);
        setHistorial(billetes);
      } catch (error) {
        console.error("Error al cargar datos:", error);
      }
    };

    fetchData();
  }, [idUsuario]);

  return (
    <div className="pagina-principal">
        <main className="main-content">
            <Buscador />
            {userData ? (
              <CarnetUsuario userData={userData} />
            ) : (
              <p>Cargando datos del usuario...</p>
            )}
            <HistorialUsuario historial={historial} />
        </main>
    </div>
  );
}



