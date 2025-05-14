"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { comprobar_datos_basicos_usuarios } from '../../../lib/api';

export default function RegistroBasicoPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    TRATO: 'Sr.',
    TIPO_DOCUMENTO: 'DNI',
    NOMBRE: '',
    APELLIDOS: '',
    DNI: '',
    EMAIL: '',
    PREFIJO: '+34',
    TELEFONO: '',
    FECHA_NACIMIENTO: '',
    PAIS: 'España',
    CODIGO_POSTAL: '',
    ROL: '0'
  });

  const [rolActual, setRolActual] = useState(null);

  useEffect(() => {
    const rolSesion = sessionStorage.getItem('rol') || '0';
    setRolActual(rolSesion);
    if (rolSesion !== '1') {
      setFormData(prev => ({ ...prev, ROL: '0' }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSiguiente = async () => {
    try {
      await comprobar_datos_basicos_usuarios(formData);
      router.push(
        `/vistas/registro_contrasenia?${new URLSearchParams(formData)}`
      );
    } catch (err) {
      console.error('Error al validar datos:', err);
      let mensaje = 'Error al validar datos';
      if (err && Array.isArray(err.detail)) {
        mensaje = err.detail.map(e => `${e.loc[1]}: ${e.msg}`).join('\n');
      } else if (err && err.detail) {
        mensaje = err.detail;
      }
      alert(mensaje);
    }
  };

  return (
    <div className="formulario-registro">
      <h2 className="datos-titulo">DATOS BÁSICOS</h2>

      <div className="registro-row">
        <label className="flex flex-col">
          Trato
          <select
            name="TRATO"
            value={formData.TRATO}
            onChange={handleChange}
            className="text-input"
          >
            <option value="Sr.">Sr.</option>
            <option value="Sra.">Sra.</option>
          </select>
        </label>
        <input
          type="text"
          name="NOMBRE"
          value={formData.NOMBRE}
          onChange={handleChange}
          placeholder="Nombre"
          className="registro-input text-input"
        />
        <input
          type="text"
          name="APELLIDOS"
          value={formData.APELLIDOS}
          onChange={handleChange}
          placeholder="Apellidos"
          className="registro-input text-input"
        />
      </div>

      <div className="registro-row">
        <label className="flex flex-col">
          Tipo de documento
          <select
            name="TIPO_DOCUMENTO"
            value={formData.TIPO_DOCUMENTO}
            onChange={handleChange}
            className="text-input"
          >
            <option value="DNI">DNI</option>
            <option value="NIE">NIE</option>
            <option value="PASAPORTE">Pasaporte</option>
          </select>
        </label>
        <input
          type="text"
          name="DNI"
          value={formData.DNI}
          onChange={handleChange}
          placeholder="Nº de documento"
          className="doc-input text-input"
        />
      </div>

      <div className="registro-row">
        <input
          type="email"
          name="EMAIL"
          value={formData.EMAIL}
          onChange={handleChange}
          placeholder="Correo electrónico"
          className="correo-input text-input"
        />
        <label className="flex flex-col">
          Prefijo
          <select
            name="PREFIJO"
            value={formData.PREFIJO}
            onChange={handleChange}
            className="text-input"
          >
            <option value="+34">+34 España</option>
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
          value={formData.TELEFONO}
          onChange={handleChange}
          placeholder="Teléfono"
          className="tel-input text-input"
        />
      </div>

      <div className="registro-row">
        <label className="flex flex-col">
          Fecha de nacimiento
          <input
            type="date"
            name="FECHA_NACIMIENTO"
            value={formData.FECHA_NACIMIENTO}
            onChange={handleChange}
            className="date-input"
          />
        </label>
        <label className="flex flex-col">
          País
          <select
            name="PAIS"
            value={formData.PAIS}
            onChange={handleChange}
            className="text-input"
          >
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
          value={formData.CODIGO_POSTAL}
          onChange={handleChange}
          placeholder="Código Postal"
          className="codpos-.input text-input"
        />

        {rolActual === '1' && (
          <label className="flex flex-col">
            Rol
            <select
              name="ROL"
              value={formData.ROL}
              onChange={handleChange}
              className="text-input"
            >
              <option value="0">Usuario</option>
              <option value="1">Administrador</option>
            </select>
          </label>
      )}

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
