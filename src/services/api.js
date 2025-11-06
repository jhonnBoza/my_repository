// Intentar diferentes URLs base posibles
const API_BASE_URLS = [
  'https://www.dragonball-api.com/api',
  'https://dragonball-api.com/api',
];

const API_BASE_URL = API_BASE_URLS[0];

/**
 * Obtiene todos los personajes
 */
export const getCharacters = async (limit = 100) => {
  let lastError = null;
  
  // Intentar con cada URL base
  for (const baseUrl of API_BASE_URLS) {
    try {
      const url = `${baseUrl}/characters?limit=${limit}`;
      console.log('Fetching from:', url);
      
      const response = await fetch(url, {
        method: 'GET',
        mode: 'cors',
        headers: {
          'Accept': 'application/json',
        },
      });
      
      console.log('Response received:', response.status, response.statusText);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        lastError = new Error(`Error al obtener personajes: ${response.status} ${response.statusText}`);
        continue; // Intentar siguiente URL
      }
      
      const data = await response.json();
      console.log('Data parsed successfully:', data);
      return data;
    } catch (error) {
      console.error(`Error with ${baseUrl}:`, error);
      lastError = error;
      continue; // Intentar siguiente URL
    }
  }
  
  // Si todas las URLs fallaron
  if (lastError && (lastError.message === 'Failed to fetch' || lastError.message.includes('NetworkError'))) {
    throw new Error('Error de conexión. Verifica tu conexión a internet o si la API está disponible.');
  }
  throw lastError || new Error('No se pudo conectar con la API');
};

/**
 * Obtiene todas las entidades (personajes, transformaciones, etc.)
 */
export const getEntities = async (limit = 100) => {
  let lastError = null;
  
  // Intentar con cada URL base
  for (const baseUrl of API_BASE_URLS) {
    try {
      const url = `${baseUrl}/characters?limit=${limit}`;
      console.log('Fetching entities from:', url);
      
      const response = await fetch(url, {
        method: 'GET',
        mode: 'cors',
        headers: {
          'Accept': 'application/json',
        },
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        lastError = new Error(`Error al obtener entidades: ${response.status} ${response.statusText}`);
        continue;
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`Error with ${baseUrl}:`, error);
      lastError = error;
      continue;
    }
  }
  
  // Si todas las URLs fallaron
  if (lastError && (lastError.message === 'Failed to fetch' || lastError.message.includes('NetworkError'))) {
    throw new Error('Error de conexión. Verifica tu conexión a internet o si la API está disponible.');
  }
  throw lastError || new Error('No se pudo conectar con la API');
};

