import config from './config';
const apiBaseUrl = config.apiBaseUrl;


// 1. Obtener datos del usuario
export const fetchUserData = async (idUsuario) => {
  const response = await fetch(`${apiBaseUrl}/usuarios/${idUsuario}`);
  return await response.json();
};

// 2. Obtener historial de billetes
export const fetchHistorialBilletes = async (idUsuario) => {
  const response = await fetch(`${apiBaseUrl}/historiales/${idUsuario}`);
  return await response.json();
};

// 3. Buscar viajes
export const buscarViajesUsuario = async ({ origen, destino, fecha }) => {
  const [dia, mes, año] = fecha.split("/");
  const isoDate = `${año}-${mes.padStart(2,"0")}-${dia.padStart(2,"0")}`; 
  const encodedOrigen  = encodeURIComponent(origen.trim());
  const encodedDestino = encodeURIComponent(destino.trim());
  const response = await fetch(`${apiBaseUrl}/viajes/buscar/${encodedOrigen}/${encodedDestino}/${isoDate}`);
  
  if (!response.ok) {
    if (response.status === 404) return [];
    throw new Error("No se encontraron viajes.");
  }

  return await response.json();
};

//4. Crear usuario
//4.1 comprobar datos básicos
export const comprobar_datos_basicos = async (datos) => {
  try{
  const response = await fetch(`${apiBaseUrl}/usuarios/validar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Datos inválidos");
  }

    return true;
  }catch (error) {
    throw new Error("Error al comprobar los datos: " + error.message);
  }

};

//4.2 crear usuario con contraseña
export async function create_usuario(usuario) {
  const response = await fetch(`${apiBaseUrl}/usuarios/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(usuario),
  });

  if (!response.ok) {
    throw new Error("Error al registrar el usuario.");
  }

  return await response.json();
};

//5. iniciar sesión
export async function login_usuario(dni, contraseña) {
  console.log("Intentando iniciar sesión con DNI:", dni);
  const response = await fetch(`${apiBaseUrl}/usuarios/login?dni=${dni}&contraseña=${contraseña}`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("DNI o contraseña incorrectos");
  }

  return await response.json();
}
