const API_URL = import.meta.env.VITE_API_URL || 'https://apiperu.dev/api/dni';
const API_TOKEN = import.meta.env.VITE_API_TOKEN;

export const searchDni = async (dni) => {
  if (!dni || dni.length !== 8) {
    throw new Error('El DNI debe tener 8 dígitos');
  }

  // Si no hay token configurado, advertir o usar mock
  if (!API_TOKEN || API_TOKEN === 'your_token_here') {
    console.warn('⚠️ No se ha configurado VITE_API_TOKEN. Usando datos simulados.');
    return simulateReniecSearch(dni);
  }

  try {
    const response = await fetch(`${API_URL}/${dni}?api_token=${API_TOKEN}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      if (response.status === 404) {
        return {
          success: false,
          message: 'No se encontraron registros para el DNI proporcionado.'
        };
      }
      if (response.status === 401) {
        throw new Error('Error de autenticación: Verifique su Token.');
      }
      throw new Error(`Error del servidor: ${response.status}`);
    }

    const json = await response.json();
    
    // Validar si la API devolvió éxito
    if (!json.success) {
        return {
            success: false,
            message: json.message || 'No se encontraron datos para este DNI'
        };
    }

    const data = json.data;
    
    // Adaptar la respuesta de apiperu.dev a nuestro formato interno
    // Solo devolvemos lo que la API realmente entrega consistentemente
    return {
      success: true,
      data: {
        dni: data.numero,
        nombres: data.nombres,
        apellidos: `${data.apellido_paterno} ${data.apellido_materno}`,
        codVerifica: data.codigo_verificacion ? data.codigo_verificacion.toString() : '',
        estado: 'ACTIVO', // Asumimos activo si devuelve datos
        foto: data.foto || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' // Usa la foto de la API si existe, sino un avatar genérico
      }
    };

  } catch (error) {
    console.error('API Error:', error);
    throw new Error(error.message || 'Error al conectar con el servicio de RENIEC');
  }
};

export const simulateReniecSearch = async (dni) => {
  // Simular retraso de red
  await new Promise((resolve) => setTimeout(resolve, 1200));

  if (!dni || dni.length !== 8) {
    throw new Error('El DNI debe tener 8 dígitos');
  }

  // Datos de prueba (Mock basado en la imagen de referencia)
  if (dni === '45829104') {
    return {
      success: true,
      data: {
        dni: '45829104',
        nombres: 'ALEJANDRO SEBASTIÁN',
        apellidos: 'MENDOZA QUISPE',
        codVerifica: '5',
        estado: 'ACTIVO',
        foto: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
      }
    };
  }

  // Simular caso no encontrado
  return {
    success: false,
    message: 'No se encontraron registros para el DNI proporcionado.'
  };
};
