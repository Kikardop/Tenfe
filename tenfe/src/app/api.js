import config from './config';
//const apiBaseUrl = config.apiBaseUrl; // localhost
const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL;

// 0. Obtener el token de autenticación
export function token() {
  const token = localStorage.getItem('access_token');
  if (!token) throw new Error('No authentication token found');
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  };
}


// 1. Obtener datos del usuario
export const get_user_data = async () => {
  const resp = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/me`, {
    method: 'GET',
    headers: token(),
  });
  if (!resp.ok) throw new Error('No autorizado');
  return resp.json();
};

// 2. Obtener todos los billetes del usuario (historial)
export const get_billetes_usuario = async () => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/billetes/usuarios/`,{
    method: 'GET',
    headers: token(),
  });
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
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/billetes/${idBillete}`,{
    method: 'GET',
    headers: token(),
  });
  if (!response.ok) {
    throw new Error("No se encontró el billete.");
  }
  return await response.json();
}

// 2.2 Obtener un viaje específico
export const get_viaje = async (idViaje) => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/viajes/${idViaje}`,{
    method: 'GET',
    headers: token(),
  });
  if (!response.ok) {
    // Si el servidor devuelve 404 o error
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "Viaje no encontrado");
  }
  return await response.json();
};

export const update_billete_estado = async (idTicket, estado) => {
  const resp = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/billetes/${idTicket}/estado?estado=${estado}`,{
      method: 'PUT',
      headers: token(),
    });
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
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/viajes/buscar/${encodedOrigen}/${encodedDestino}/${formattedDate}`,{
    headers: token(),
  });
  
  if (!response.ok) {
    throw new Error("No se encontraron viajes.");
  }

  return await response.json();
};

export const buscar_viajes_administrador = async ({ origen, destino, fecha }) => {
  const params = new URLSearchParams();
  if (origen)  params.append("origen", origen);
  if (destino) params.append("destino", destino);
  if (fecha) {
    const f = new Date(fecha).toISOString().split("T")[0];
    params.append("fecha", f);
  }

  const url =
    `${process.env.NEXT_PUBLIC_API_URL}/viajes` +
    (params.toString() ? `?${params.toString()}` : "");
  const resp = await fetch(url,{
    headers: token(),
  });

  if (!resp.ok) throw new Error("No se encontraron viajes.");
  return resp.json();
};

//4. Crear usuario o administrador
//4.1 comprobar datos básicos usuario

export const comprobar_datos_basicos_usuarios = async (datos) => {
  try{
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/usuarios/validar`, {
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
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/usuarios`, {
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

export async function create_usuario_admin(usuario) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/usuarios/admin`, {
    method: "POST",
    headers: token()
    ,
    body: JSON.stringify(usuario),
  });

  if (!response.ok) {
    throw new Error("Error al registrar el usuario.");
  }

  return await response.json();
};


//5. iniciar sesión
  export async function login_usuario(dni, contraseña) {
    const formData = new URLSearchParams();
    formData.append('username', dni);
    formData.append('password', contraseña);
  
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: formData
    });
  
    if (!response.ok) {
      throw new Error("DNI o contraseña incorrectos");
    }
  
    const { access_token } = await response.json();
    localStorage.setItem("access_token", access_token);

    const userData = await get_user_data();
    return userData;
  }


//6. Crear billete
export async function create_billete({ ID_USUARIO, ID_VIAJE, VAGON, ASIENTO, PRECIO_PAGADO, ESTADO = 'CONFIRMADO',FECHA_COMPRA }) {
  const resp = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/billetes`, {
    method: 'POST',
    headers: token(), 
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
    //const error = await resp.json().catch(() => ({}));
    //throw new Error(`No se pudo crear el billete: ${JSON.stringify(error)}`);
    const validation = await resp.json().catch(() => ({}));
    console.error("Errores de validación al crear billete:\n", JSON.stringify(validation, null, 2));
    throw new Error(`No se pudo crear el billete: ${JSON.stringify(validation)}`);
  } 

  return await resp.json();
}


//9. Crear viaje
export async function crear_viaje(viaje) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/viajes/`, {
    method: 'POST',
    headers: token(),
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
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/estaciones/`, {
    method: 'GET',
    headers: token(),
  });
  if (!res.ok) throw new Error('Error cargando estaciones');
  return await res.json();
}

// 11. Obtener todos los trenes
export async function obtener_trenes() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/trenes/`, {
    method: 'GET',
    headers: token(),
  });
  if (!res.ok) throw new Error('Error cargando trenes');
  return await res.json();
}

//12. Eliminar viaje
export const eliminar_viaje = async (id) => {
  const resp = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/viajes/${id}`, {
    method: 'DELETE',
    headers: token(),
  });
  if (!resp.ok) throw new Error("Error al eliminar viaje");
};