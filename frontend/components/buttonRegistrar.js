
"use client";
import { useRouter } from "next/navigation";
import { create_usuario, create_usuario_admin, get_user_data} from "@/app/lib/api.js"; 
import React from 'react';
import { useState, useEffect } from "react"

export default function ButtonRegistrar({
  NOMBRE,
  APELLIDOS,
  DNI,
  EMAIL,
  TELEFONO,
  FECHA_NACIMIENTO,
  PAIS,
  CODIGO_POSTAL,
  CONTRASEÑA,
  CONFIRMAR_CONTRASEÑA
}) {
    const router = useRouter();
    const [userData, setUserData] = useState(null);
    const [errorUser, setErrorUser] = useState(null);
  
    useEffect(() => {
      get_user_data()
        .then(data => {
          setUserData(data);
        })
        .catch(err => {
          console.error("Error cargando usuario:", err);
          setErrorUser("No se pudo cargar la información del usuario.");
        });
    }, []);

  const rol = userData?.ROL === 1 ? 1 : 0;

  const handleRegistro = async () => {
    if (CONTRASEÑA !== CONFIRMAR_CONTRASEÑA) {
      alert("Las contraseñas no coinciden.");
      return;
    }


    const datosRegistro = {
      NOMBRE,
      APELLIDOS,
      DNI,
      EMAIL,
      TELEFONO,
      FECHA_NACIMIENTO,
      PAIS,
      CODIGO_POSTAL,
      CONTRASEÑA,
      ROL: rol
    };

    try {
      if(datosRegistro.ROL === 1){
        const resultado = await create_usuario_admin(datosRegistro);
        if (resultado) {
          alert("Administrador registrado con éxito");
          router.push("/vistas/opcion_admin");
        }
      }else{
        const resultado = await create_usuario(datosRegistro);
        if (resultado) {
          alert("Usuario registrado con éxito");
          router.push("/vistas/pagina_principal");
        }
      }
    } catch (error) {
      console.error("Error al registrar:", error);
      alert("Ocurrió un error: " + error.message);
    }

  };

  return (
    <button className="button-registrar" onClick={handleRegistro}>
      Registrar
    </button>
  );
}
