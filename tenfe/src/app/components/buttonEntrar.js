"use client";

import "../globals.css";
import { useRouter } from "next/navigation";

export default function ButtonEntrar({ dni, contraseña }) {
  const router = useRouter();
  
  const onClick = async () => {
    try {
      console.log("Enviando:",{
        DNI:dni,
        CONTRASEÑA:contraseña
      });
      const response = await fetch("http://localhost:8000/usuarios/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          DNI: dni,            
          CONTRASEÑA: contraseña    
        })
      });

      if (response.ok) {
        const userData = await response.json();
        console.log("Usuario encontrado:", userData);
        alert("Inicio de sesión exitoso. User ID: " + userData.ID_USUARIO);

        sessionStorage.setItem("usuario_id", userData.ID_USUARIO);
        sessionStorage.setItem("nombre", userData.NOMBRE);

        router.push("/vistas/pagina_principal");
      } else {
        const errorData = await response.json();
        console.error("Error:", errorData);
        alert("Usuario no encontrado o contraseña incorrecta");
      }
    } catch (error) {
      console.error("Error al conectarse con la API:", error);
      alert("Error de red al intentar iniciar sesión");
    }
  };

  return (
    <button className="button-aceptar" onClick={onClick}>
      ENTRAR
    </button>
  );
}