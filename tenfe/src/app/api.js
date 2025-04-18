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
  const response = await fetch(`${apiBaseUrl}/viajes/buscar/${origen}/${destino}/${fecha}`);
  
  if (!response.ok) {
    throw new Error("No se encontraron viajes.");
  }

  return await response.json();
};


