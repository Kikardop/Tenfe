import config from './config';

const apiBaseUrl = config.apiBaseUrl;


// 1. Obtener datos del usuario
export const get_user_data = async (idUsuario) => {
  const response = await fetch(`${apiBaseUrl}/usuarios/${idUsuario}`);
  return await response.json();
};

// 2. Obtener historial de billetes
export const get_billetes = async (idUsuario) => {
  const response = await fetch(`${apiBaseUrl}/historiales/${idUsuario}`);
  return await response.json();
};

// 3. Buscar viajes
export const buscarViajesUsuario = async ({ origen, destino, fecha }) => {
  const formattedDate = new Date(fecha).toISOString().split("T")[0];
  const encodedOrigen  = encodeURIComponent(origen.trim());
  const encodedDestino = encodeURIComponent(destino.trim());
  const response = await fetch(`${apiBaseUrl}/viajes/buscar/${encodedOrigen}/${encodedDestino}/${formattedDate}`);
  
  if (!response.ok) {
    throw new Error("No se encontraron viajes.");
  }

  return await response.json();
};

//4. Crear usuario o administrador
//4.1 comprobar datos básicos usuario
export const comprobar_datos_basicos_usuarios = async (datos) => {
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

//4.3 comprobar datos básicos administrador
export const comprobar_datos_basicos_administrador = async (datos) => {
  try{
  const response = await fetch(`${apiBaseUrl}/administradores/validar`, {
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
//4.4 crear administrador con contraseña
export async function create_administrador(administrador) {
  const response = await fetch(`${apiBaseUrl}/administradores/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(administrador),
  });

  if (!response.ok) {
    throw new Error("Error al registrar el administrador.");
  }

  return await response.json();
};

//5. iniciar sesión
  //5.1 usuarios
  export async function login_usuario(dni, contraseña) {
    console.log("Intentando iniciar sesión como USUARIO:", dni);
    const response = await fetch(`${apiBaseUrl}/usuarios/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ DNI: dni, CONTRASEÑA: contraseña })
    });
  
    if (!response.ok) {
      throw new Error("DNI o contraseña incorrectos");
    }
    return await response.json();
  }

  //5.2 administradores
  export async function login_admin(dni, contraseña) {
    console.log("Intentando iniciar sesión como ADMIN:", dni);
    const response = await fetch(`${apiBaseUrl}/administradores/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ DNI: dni, CONTRASEÑA: contraseña })
    });
  
    if (!response.ok) {
      throw new Error("No es un administrador");
    }
    return await response.json();
  }

//6. Crear billete
export async function create_billete({ ID_USUARIO, ID_VIAJE, VAGON, ASIENTO }) {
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
export async function add_Historial_billete(userId, billeteId) {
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
export async function get_billete_usuario(billeteId) {
  const resp = await fetch(`${apiBaseUrl}/billetes/${billeteId}`);
  if (!resp.ok) throw new Error('No se pudon obtener el billete');
  return resp.json();
}


//9. Crear viaje
export async function crear_viaje(viaje) {
  const response = await fetch(`${apiBaseUrl}/viajes/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(viaje),
  });
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.detail || 'Error creando el viaje');
  }
  return await response.json();
}

// 10. Obtener todas las estaciones
export async function obtener_estaciones() {
  const res = await fetch(`${apiBaseUrl}/estaciones/`);
  if (!res.ok) throw new Error('Error cargando estaciones');
  return await res.json();
}

// 11. Obtener todos los trenes
export async function obtener_trenes() {
  const res = await fetch(`${apiBaseUrl}/trenes/`);
  if (!res.ok) throw new Error('Error cargando trenes');
  return await res.json();
}