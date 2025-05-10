"use client";
import React from "react";
import { useSearchParams } from "next/navigation";
import ButtonRegistrar from "./buttonRegistrar";



export default function Contrasenia_form() {
    const searchParams = useSearchParams();           // ← hook de cliente
    const [password, setPassword] = React.useState("");
    const [confirmPassword, setConfirmPassword] = React.useState("");

    const formData = {
      NOMBRE:         searchParams.get("NOMBRE"),
      APELLIDOS:      searchParams.get("APELLIDOS"),
      /* …el resto de params… */
      CONTRASEÑA:     password,
      CONFIRMAR_CONTRASEÑA: confirmPassword,
    };

    return (
      <div style={{ /* tus estilos… */ }}>
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Repite contraseña"
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
        />
        <ButtonRegistrar {...formData} />
      </div>
    );
}