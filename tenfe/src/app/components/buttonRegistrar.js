
"use client";
import { useRouter } from "next/navigation";
import { create_usuario} from "@/app/api.js"; 
import React from 'react';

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
      ROL: 0
    };

    try {
      const resultado = await create_usuario(datosRegistro);
      
      if (resultado) {
        alert(
          datosRegistro.ROL === 1
            ? "Administrador registrado con éxito"
            : "Usuario registrado con éxito"
          );

          if(datosRegistro.ROL === 1) {
            router.push("/vistas/opcion_admin");
          }
          else {
            router.push("/vistas/inicio_sesion");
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
