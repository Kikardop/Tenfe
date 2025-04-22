"use client";


export default function DatosPersonales() {
  const userData = {
    nombre: "Juan Pérez",
    telefono: "+34 123 456 789",
    email: "juan.perez@example.com",
    dni: "12345678A",
  };

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow p-8 bg-gray-100">
        <div className="bg-white shadow-md rounded-lg p-6 max-w-md mx-auto">
          <h2 className="text-xl font-bold mb-4">Información del Usuario</h2>
          <ul className="space-y-2">
            <li>
              <strong>Nombre:</strong> {userData.nombre}
            </li>
            <li>
              <strong>Teléfono:</strong> {userData.telefono}
            </li>
            <li>
              <strong>Email:</strong> {userData.email}
            </li>
            <li>
              <strong>DNI:</strong> {userData.dni}
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}