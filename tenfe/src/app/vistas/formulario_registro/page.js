"use client";

import React, { useState } from 'react';
import { useRouter } from "next/navigation";
import { comprobar_datos_basicos_usuarios, comprobar_datos_basicos_administrador } from "@/app/api"; 

export default function Home() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        NOMBRE: "", APELLIDOS: "", DNI: "", 
        EMAIL: "", TELEFONO: "", FECHA_NACIMIENTO: "", PAIS: "", CODIGO_POSTAL:"" 
    });
  
    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };
  
    const handleSiguiente = async () => {
      try {
        console.log("Datos del formulario:", formData);
  
        const tipo = sessionStorage.getItem("tipo") === "administrador"
          ? "administrador"
          : "usuario";

        console.log("Tipo de usuario:", tipo);
  
        let valido;
        if (tipo === "administrador") {
          console.log("Validando como ADMIN...");
          valido = await comprobar_datos_basicos_administrador(formData);
        } else {
          console.log("Validando como USUARIO...");
          valido = await comprobar_datos_basicos_usuarios(formData);
        }
  
        if (valido) {
          console.log("Datos básicos válidos:", valido);
          router.push(
            `/vistas/registro_contrasenia?${new URLSearchParams(formData)}`
          );
        }
      } catch (error) {
        console.error("Error al comprobar los datos:", error.message);
        alert(error.message);
      }
    };
  
  return (
    <div className="formulario-registro">
      <h2 className="datos-titulo">DATOS BÁSICOS</h2>
        <div className="registro-row">
            <label>
            Trato
                <select name="trato">
                    <option value="hombre">Sr.   </option>
                    <option value="mujer">Sra.   </option>
                </select>
            </label>

            <input
                type="text"
                name="NOMBRE"
                placeholder="Nombre"
                className="registro-input text-input"
                onChange={handleChange} value={formData.NOMBRE}
            />

            <input
                type="text"
                name="APELLIDOS"
                placeholder="Apellido"
                className="registro-input text-input"
                onChange={handleChange} value={formData.APELLIDOS}
            />
        </div>
        <div className="registro-row">
            <label>
                Documento
                <select name="doc">
                    <option value="DNI">DNI</option>
                    <option value="NIE">NIE</option>
                    <option value="pasaporte">PASAPORTE</option>
                </select>
            </label>

            <input
                type="text"
                name="DNI"
                placeholder="Nº de documento"
                className="doc-input text-input"
                onChange={handleChange} value={formData.DNI}
            />
        </div>
        <div className="registro-row">
            <input
                type="email"
                name="EMAIL"
                placeholder="Correo electrónico"
                className="correo-input text-input"
                onChange={handleChange} value={formData.EMAIL}
            />

            <label>
                Prefijo
                <select name="prefijo">
                    <option value="+34">+34 España </option>
                    <option value="+1">+1 EE.UU.</option>
                    <option value="+44">+44 Reino Unido</option>
                    <option value="+33">+33 Francia</option>
                    <option value="+49">+49 Alemania</option>
                    <option value="+55">+55 Brasil</option>
                    <option value="+61">+61 Australia</option>
                    <option value="+52">+52 México</option>
                    <option value="+54">+54 Argentina</option>
                    <option value="+91">+91 India</option>
                
                </select>
            </label>

            <input
                type="tel"
                name="TELEFONO"
                placeholder="Teléfono"
                className="tel-input text-input"
                onChange={handleChange} value={formData.TELEFONO}
            />
        </div>
        <div className="registro-row">
            <label>
                Fecha de nacimiento
            </label>

            <input 
                type="date" 
                name="FECHA_NACIMIENTO"
                placeholder="Fecha de nacimiento"
                className="date-input" 
                style={{ color: "black" }}
                onChange={handleChange} value={formData.FECHA_NACIMIENTO}
            />
  
            <label>
                País
                <select name="pais" onChange={(e) => setFormData({ ...formData, PAIS: e.target.value })}>
                    <option value="España">España</option>
                    <option value="EE.UU.">EE.UU.</option>
                    <option value="Reino Unido">Reino Unido</option>
                    <option value="Francia">Francia</option>
                    <option value="Alemania">Alemania</option>
                    <option value="Brasil">Brasil</option>
                    <option value="Australia">Australia</option>
                    <option value="México">México</option>
                    <option value="Argentina">Argentina</option>
                    <option value="India">India</option>
                </select>
            </label>

            <input
                type="text"
                name="CODIGO_POSTAL"
                placeholder="Código Postal"
                className="codpos-input text-input"
                onChange={handleChange} value={formData.CODIGO_POSTAL}
            />
        </div>

        <div className="flex justify-end mt-4">
            <button 
                onClick={handleSiguiente}
                className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600"
            >
                Siguiente
            </button>
        </div>
    </div>
  );
}