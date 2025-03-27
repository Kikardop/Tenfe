"use client";

import "../globals.css";

export default function CarnetUsuario({ userData }) {
  return (
    <div className="carnet-container">
      <img src="/avatar.png" alt="Avatar" className="carnet-avatar" />
      <div className="carnet-details">
        <div className="carnet-name">{userData.nombre}</div>
        <div className="carnet-id">ID: {userData.idCarnet}</div>
      </div>
    </div>
  );
}