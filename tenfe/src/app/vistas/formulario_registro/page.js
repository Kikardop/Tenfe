"use client";

import ButtonRegistrar from "@/app/components/buttonRegistrar";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";

export default function Home() {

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
                placeholder="Nombre"
                className="registro-input text-input"
            />

            <input
                type="text"
                placeholder="Apellido"
                className="registro-input text-input"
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
                placeholder="Nº de documento"
                className="doc-input text-input"
            />
        </div>
        <div className="registro-row">
            <input
                type="email"
                placeholder="Correo electrónico"
                className="correo-input text-input"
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
                type="tel" //hay que comprobar que el formato sea correcto
                placeholder="Teléfono"
                className="tel-input text-input"
            />
        </div>
        <div className="registro-row">
            <label>
                Fecha de nacimiento
            </label>

            <input 
                type="date" 
                placeholder="Fecha de nacimiento"
                className="date-input date-input" 
            />
  
            <label>
                País
                <select name="pais">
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
                placeholder="Código Postal"
                className="codpos-input text-input"
            />
        </div>
        <div className="registro-row">
            <ButtonRegistrar />
        </div>
    </div>
  );
}