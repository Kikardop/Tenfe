"use client";

import { useRouter } from "next/navigation";
import { login_usuario } from "@/app/api";

export default function ButtonEntrar({ dni, contraseña }) {
  const router = useRouter();

  const onClick = async () => {

    try {
      const userData = await login_usuario(dni, contraseña);
      console.log("Usuario autenticado:", userData);

      const { ROL, ID_USUARIO } = userData;
      // determinar tipo según rol: 1 = admin, 0 = usuario
      ROL === 1 ? "administrador" : "usuario";

      //sessionStorage.setItem("rol", ROL);
      //sessionStorage.setItem("usuario_id", ID_USUARIO);
      localStorage.setItem("access_token", userData.access_token);


      if (ROL === 1) {
        router.push("/vistas/opcion_admin");
      } else {
        router.push("/vistas/pagina_principal");
      }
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