"use client";

import { useRouter } from "next/navigation";
import { login_admin, login_usuario } from "@/app/api";

export default function ButtonEntrar({ dni, contraseña }) {
  const router = useRouter();

  const onClick = async () => {
    try {
      // comprobar si es admin
      const adminData = await login_admin(dni, contraseña);
      console.log("Admin autenticado:", adminData);

      sessionStorage.setItem("tipo", "administrador");
      sessionStorage.setItem("usuario_id", adminData.ID_ADMIN);
      sessionStorage.setItem("nombre", adminData.NOMBRE);

      router.push("/vistas/opcion_admin");
      return;
    } catch (adminErr) {
      console.log("No es admin, pruebo como usuario...");
    }

    try {
      // comprobar si es usuario
      const userData = await login_usuario(dni, contraseña);
      console.log("Usuario autenticado:", userData);

      sessionStorage.setItem("tipo", "usuario");
      sessionStorage.setItem("usuario_id", userData.ID_USUARIO);
      sessionStorage.setItem("nombre", userData.NOMBRE);

      router.push("/vistas/pagina_principal");
    } catch (userErr) {
      console.error("Login fallido:", userErr);
      alert("DNI o contraseña incorrectos");
    }
  };

  return (
    <button 
     className="bg-blue-500 text-white py-3 px-5 rounded font-medium"
     onClick={onClick}>
      ENTRAR
    </button>
  );
}