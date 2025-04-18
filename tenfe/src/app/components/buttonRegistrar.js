/*"use client";
import { useRouter } from "next/navigation";
import { create_usuario } from "@/app/api.js"; 

export default function ButtonRegistrar({
  NOMBRE,
  APELLIDOS,
  DNI,
  EMAIL,
  TELEFONO,
  FECHA_NACIMIENTO,
  PAIS,
  CODIGO_POSTAL,
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegistro = async () => {
    // Recopila los datos del formulario con las contraseñas
    const datosRegistro = {
      NOMBRE,
      APELLIDOS,
      DNI,
      EMAIL,
      TELEFONO,
      FECHA_NACIMIENTO,
      PAIS,
      CODIGO_POSTAL,
      CONTRASEÑA: password,
    };

    try {
      // Llama a la API para registrar al usuario
      const resultado = await create_usuario(datosRegistro);

      if (resultado) {
        alert("Usuario registrado con éxito");
        router.push("./vistas/pagina_principal");
      } else {
        alert("Hubo un error al registrar al usuario.");
      }
    } catch (error) {
      console.error("Error al registrar el usuario:", error);
      alert("Ocurrió un error, por favor intenta de nuevo.");
    }
  };

  return (
    <button className="button-registrar" onClick={handleRegistro}>
      Registrar
    </button>
  );
}*/

"use client";
import { useRouter } from "next/navigation";
import { create_usuario } from "@/app/api.js"; 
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
      const resultado = await create_usuario(datosRegistro);
      if (resultado) {
        alert("Usuario registrado con éxito");
        router.push("/vistas/pagina_principal");
      } else {
        alert("Hubo un error al registrar el usuario.");
      }
    } catch (error) {
      console.error("Error al registrar el usuario:", error);
      alert("Ocurrió un error, por favor intenta de nuevo.");
    }
  };

  return (
    <button className="button-registrar" onClick={handleRegistro}>
      Registrar
    </button>
  );
}
