"use client";

export default function InformacionUsuario({ userData }) {
  // Verificar que userData existe y tiene las propiedades necesarias
  if (!userData || !userData.NOMBRE) {
    return (
      <div className="p-4 bg-gray-200 mb-4 flex items-center justify-center">
        <p className="text-gray-500">Cargando información del usuario...</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-200 mb-4">
      <div className="flex flex-col gap-4">
        <div className="h-16 w-16 rounded-full bg-red-500 flex items-center justify-center text-white text-xl font-bold">
          {userData.NOMBRE ? userData.NOMBRE.charAt(0) : "U"}
        </div>
        <div>
          <h3 className="font-bold text-lg text-gray-800 mb-4">
            {userData.NOMBRE} {userData.APELLIDOS}
          </h3>
          <div className="flex flex-col gap-2 text-sm">
            <span className="text-gray-700">DNI: {userData.DNI}</span>
            <span className="text-gray-700">Nombre: {userData.NOMBRE}</span>
            <span className="text-gray-700">Apellidos: {userData.APELLIDOS}</span>
            <span className="text-gray-700">Email: {userData.EMAIL}</span>
            <span className="text-gray-700">Teléfono: {userData.TELEFONO}</span>
            <span className="text-gray-700">ID: {userData.ID_USUARIO}</span>
            <span className="text-gray-700">Tipo: {userData.TIPO}</span>
            <span className="text-gray-700">Fecha de nacimiento: {userData.FECHA_NACIMIENTO}</span>
          </div>
        </div>
      </div>
    </div>
  );
}