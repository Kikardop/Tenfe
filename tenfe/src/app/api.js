import config from './config';
const apiBaseUrl = config.apiBaseUrl;


// 1. Obtener datos del usuario
export const get_user_data = async (idUsuario) => {
  const response = await fetch(`${apiBaseUrl}/usuarios/${idUsuario}`);
  return await response.json();
};

// 2. Obtener historial de billetes
export const get_historial = async (idUsuario) => {
  const response = await fetch(`${apiBaseUrl}/historiales/${idUsuario}`);
  if (!response.ok) {
    throw new Error("No se encontró historial para el usuario " + idUsuario);
  }
  return await response.json();
};

// 3. Buscar viajes
export const buscarViajesUsuario = async ({ origen, destino, fecha }) => {

  const formattedDate = new Date(fecha).toISOString().split("T")[0]; // Formato YYYY-MM-DD
  const encodedOrigen  = encodeURIComponent(origen.trim()); //por si llevan caracteres especiales
  const encodedDestino = encodeURIComponent(destino.trim());
  const response = await fetch(`${apiBaseUrl}/viajes/buscar/${encodedOrigen}/${encodedDestino}/${fecha}`);
  
  if (!response.ok) {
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

//6. Crear billete
export async function createBillete({ ID_USUARIO, ID_VIAJE, VAGON, ASIENTO }) {
  const resp = await fetch(`${apiBaseUrl}/billetes/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ID_USUARIO,
      ID_VIAJE,
      VAGON,
      ASIENTO,
      ESTADO: 'reservado'
    })
  });
  if (!resp.ok) throw new Error('No se pudo crear el billete');
  return await resp.json();
}


//7. Añadir billete al historial
export async function addHistorialBillete(user, billeteId) {
  const resp = await fetch(
    `${apiBaseUrl}/historiales/${userId}/billete/`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ID_USUARIO: Number(userId),
        ID_BILLETE: billeteId
      })
    }
  );
  if (!resp.ok) throw new Error('No se pudo añadir al historial');
  return resp.json();
}

//8. Obtener billetes de un usuario
export const get_billetes = async (historial_id) => {
  const res = await fetch(`${apiBaseUrl}/historiales/${historial_id}`);
  if (!res.ok) throw new Error("No hay historial");
  return await res.json();            //List<BilleteResponse>
};
