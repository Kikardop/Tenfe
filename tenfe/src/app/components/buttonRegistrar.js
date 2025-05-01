
"use client";
import { useRouter } from "next/navigation";
import { create_usuario, create_administrador } from "@/app/api.js"; 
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
    };

    try {

      const tipo = sessionStorage.getItem("tipo");

      console.log("Tipo de usuario:", tipo);
      
      let resultado;
      if (tipo === "administrador") {
        resultado = await create_administrador(datosRegistro);
      } else {
        resultado = await create_usuario(datosRegistro);
      }


      if (resultado) {
        alert(
          tipo === "administrador"
            ? "Administrador registrado con éxito"
            : "Usuario registrado con éxito"
        );


        if (tipo === "administrador") {
          router.push("/vistas/formulario_viaje");
        } else {
          router.push("/vistas/pagina_principal");
        }
      } else {
        alert("Hubo un error al registrar.");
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
