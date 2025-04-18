/*"use client";
import { useRouter, useSearchParams } from "next/navigation";
import ButtonRegistrar from '../../components/buttonRegistrar.js';
import React, { useState } from 'react';

export default function RegistroContraseña() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const formData = {
    NOMBRE: searchParams.get("NOMBRE"),
    APELLIDOS: searchParams.get("APELLIDOS"),
    DNI: searchParams.get("DNI"),
    EMAIL: searchParams.get("EMAIL"),
    TELEFONO: searchParams.get("TELEFONO"),
    FECHA_NACIMIENTO: searchParams.get("FECHA_NACIMIENTO"),
    PAIS: searchParams.get("PAIS"),
    CODIGO_POSTAL: searchParams.get("CODIGO_POSTAL"),
  };

  const handleSubmit = () => {
    if (password === confirmPassword) {
      // Si las contraseñas coinciden, pasar los datos a ButtonRegistrar
      return <ButtonRegistrar {...formData} />;
    } else {
      alert("Las contraseñas no coinciden. Por favor, intente nuevamente.");
    }
  };


  return (
    <div>
      <input type="password" placeholder="Contraseña" onChange={e => setPassword(e.target.value)} value={password} />
      <input type="password" placeholder="Confirmar Contraseña" onChange={e => setConfirmPassword(e.target.value)}  value={confirmPassword}/>
      <button 
        className="button-registrar"
        onClick={handleSubmit}>Registrar
        </button>
    </div>
  );
}
*/

"use client";
import { useSearchParams } from "next/navigation";
import React, { useState } from 'react';
import ButtonRegistrar from '../../components/buttonRegistrar.js';

export default function RegistroContraseña() {
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const formData = {
    NOMBRE: searchParams.get("NOMBRE"),
    APELLIDOS: searchParams.get("APELLIDOS"),
    DNI: searchParams.get("DNI"),
    EMAIL: searchParams.get("EMAIL"),
    TELEFONO: searchParams.get("TELEFONO"),
    FECHA_NACIMIENTO: searchParams.get("FECHA_NACIMIENTO"),
    PAIS: searchParams.get("PAIS"),
    CODIGO_POSTAL: searchParams.get("CODIGO_POSTAL"),
    CONTRASEÑA: password,
    CONFIRMAR_CONTRASEÑA: confirmPassword,
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      width: "300px",
      margin: "auto",
      gap: "15px",
      border: "1px solid #ccc",
      padding: "20px",
      borderRadius: "8px",
      backgroundColor: "#f9f9f9",
      color: "#000"
    }}>
      <input
        type="password"
        placeholder="Contraseña"
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        style={{ padding: "10px", fontSize: "16px" }}
      />
      <input
        type="password"
        placeholder="Repite contraseña"
        onChange={(e) => setConfirmPassword(e.target.value)}
        value={confirmPassword}
        style={{ padding: "10px", fontSize: "16px" }}
      />
      <ButtonRegistrar {...formData} />
    </div>
  );
}
