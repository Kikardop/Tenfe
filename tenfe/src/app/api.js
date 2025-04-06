import config from './config';
const apiBaseUrl = config.apiBaseUrl;

// 1. Obtener datos del usuario
export const fetchUserData = async (idUsuario) => {
  const response = await fetch(`${apiBaseUrl}/usuario/${idUsuario}`);
  return await response.json();
};

// 2. Obtener historial de billetes
export const fetchHistorialBilletes = async (idUsuario) => {
  const response = await fetch(`${apiBaseUrl}/billetes/${idUsuario}`);
  return await response.json();
};

// 3. Buscar viajes
export const buscarViajes = async (datosBusqueda) => {
  const response = await fetch(`${apiBaseUrl}/viajes/buscar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosBusqueda),
  });
  return await response.json();
};