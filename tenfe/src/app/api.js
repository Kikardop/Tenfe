import config from './config';

const apiBaseUrl = config.apiBaseUrl;


// 1. Obtener datos del usuario
export const get_user_data = async (idUsuario) => {
  const response = await fetch(`${apiBaseUrl}/usuarios/${idUsuario}`);
  return await response.json();
};

// 2. Obtener todos los billetes del usuario (historial)
export const get_billetes_usuario = async (idUsuario) => {
  const response = await fetch(`${apiBaseUrl}/billetes/usuarios/${idUsuario}`);
  if (response.status === 404) {
    return [];
  }
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error("Error al obtener los billetes del usuario.");
  }
  return await response.json();
}


// 2.1 Obtener un billete específico
export const get_billete = async (idBillete) => {
  const response = await fetch(`${apiBaseUrl}/billetes/${idBillete}`);
  if (!response.ok) {
    throw new Error("No se encontró el billete.");
  }
  return await response.json();
}

// 2.2 Obtener un viaje específico
export const get_viaje = async (idViaje) => {
  const response = await fetch(`${apiBaseUrl}/viajes/${idViaje}`);
  if (!response.ok) {
    // Si el servidor devuelve 404 o error
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "Viaje no encontrado");
  }
  return await response.json();
};

export const update_billete_estado = async (idTicket, estado) => {
  const resp = await fetch(
    `${apiBaseUrl}/billetes/${idTicket}/estado?estado=${estado}`,
    { method: 'PUT' }
  );
  if (!resp.ok) {
    const error = await resp.json().catch(() => ({}));
    throw new Error(error.detail || 'No se pudo actualizar el estado del billete');
  }
  return await resp.json();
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
export async function create_billete({ ID_USUARIO, ID_VIAJE, VAGON, ASIENTO, PRECIO_PAGADO, ESTADO = 'CONFIRMADO',FECHA_COMPRA }) {
  const resp = await fetch(`${apiBaseUrl}/billetes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ID_USUARIO,
      ID_VIAJE,
      VAGON,
      ASIENTO,
      PRECIO_PAGADO,
      ESTADO,
      FECHA_COMPRA
    })
  });
  if (!resp.ok){
    const error = await resp.json().catch(() => null);
    throw new Error('No se pudo crear el billete');
  } 

  return await resp.json();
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