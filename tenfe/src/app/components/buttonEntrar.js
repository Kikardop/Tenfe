"use client";

import "../globals.css";

export default function ButtonEntrar({ usuario, contraseña }) {
  const onClick = async () => {
    try {
      // Enviar los datos del usuario y contraseña en el cuerpo de la solicitud
      const response = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: parseInt(usuario),  
          contraseña: contraseña       
        })
      });

      if (response.ok) {
        const userData = await response.json();
        console.log("Usuario encontrado:", userData);
        alert("Inicio de sesión exitoso");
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