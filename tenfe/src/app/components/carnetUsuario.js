"use client";



export default function CarnetUsuario({ userData }) {
  return (
    <div className="rounded-xl shadow-md p-4 bg-gray-50 mb-4 flex items-center gap-4 text-black">
      <img src="/avatar.png" alt="Avatar" className="h-12 w-12 rounded" />
      <div>
        <div className="font-semibold">{userData.nombre}</div>
        <div className="text-sm text-gray-500">ID: {userData.idCarnet}</div>
      </div>
    </div>
  );
}