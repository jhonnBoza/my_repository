import { useState, useEffect } from 'react';
import { getEntities } from '../services/api';

const Entities = () => {
  const [entities, setEntities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEntities = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getEntities(100);
        
        // La API devuelve un objeto con items, meta y links
        const entitiesList = data.items || [];
        
        setEntities(entitiesList);
      } catch (err) {
        const errorMessage = err.message || 'Error al cargar las entidades. Por favor, intenta de nuevo.';
        setError(errorMessage);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEntities();
  }, []);

  return (
    <div className="min-h-screen bg-black py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-orange-500 mb-8 text-center">
          Listado de Entidades
        </h1>

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
            <p className="mt-4 text-gray-300">Cargando entidades...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-center">
            {error}
          </div>
        )}

        {!loading && !error && entities.length === 0 && (
          <div className="text-center py-12 text-gray-300">
            No se encontraron entidades.
          </div>
        )}

        {!loading && !error && entities.length > 0 && (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-gray-900 rounded-lg shadow-lg overflow-hidden border border-orange-500">
              <thead className="bg-gradient-to-r from-orange-600 to-orange-500 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase">Nombre</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase">Ki</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase">Raza</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase">Género</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {entities.map((entity) => (
                  <tr key={entity.id || Math.random()} className="hover:bg-gray-800 transition">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {entity.image && (
                          <div className="h-16 w-16 mr-3 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center flex-shrink-0">
                            <img 
                              src={entity.image} 
                              alt={entity.name}
                              className="h-full w-full object-contain object-center"
                              onError={(e) => {
                                e.target.style.display = 'none';
                              }}
                            />
                          </div>
                        )}
                        <span className="font-medium text-white">
                          {entity.name || 'N/A'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      {entity.ki || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      {entity.race || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      {entity.gender || 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Entities;

