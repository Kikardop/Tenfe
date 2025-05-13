"use client";

import { useRouter } from "next/navigation";
import { login_usuario } from "@/app/api";

export default function ButtonEntrar({ dni, contraseña }) {
  const router = useRouter();

  const onClick = async () => {
    try {
      const userData = await login_usuario(dni, contraseña);
      console.log("Usuario tras login (con login usuario):", userData.ROL);

      const { ROL } = userData;

      // Convierto a número, independientemente de si venía "1" o 1
      const rolNum = typeof ROL === "string" ? parseInt(ROL, 10) : ROL;

      if (rolNum === 1) {
        router.push("/vistas/opcion_admin");
      } else {
        router.push("/vistas/pagina_principal");
      }

      // Emitir evento personalizado para notificar el cambio de autenticación
      window.dispatchEvent(new Event("authChange"));
    } catch (userErr) {
      console.error("Login fallido:", userErr);
      alert("DNI o contraseña incorrectos");
    }
  };

  return (
    <button
      className="bg-blue-500 text-white py-3 px-5 rounded font-medium"
      onClick={onClick}
    >
      ENTRAR
    </button>
  );
}