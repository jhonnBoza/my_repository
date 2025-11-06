import { useState, useEffect } from 'react';
import { getCharacters } from '../services/api';
import CharacterCard from '../components/CharacterCard';

const Home = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getCharacters(12);
        
        // La API devuelve un objeto con items, meta y links
        const charactersList = data.items || [];
        
        setCharacters(charactersList);
      } catch (err) {
        const errorMessage = err.message || 'Error al cargar los personajes. Por favor, intenta de nuevo.';
        setError(errorMessage);
        console.error('Error completo:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <div className="bg-black text-white py-16 border-b border-orange-500">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 text-orange-500">🐉 Dragon Ball Explorer</h1>
          <p className="text-xl max-w-2xl mx-auto text-gray-300">
            Explora el universo de Dragon Ball y descubre información sobre tus personajes favoritos
          </p>
        </div>
      </div>

      {/* Characters List */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-orange-500 mb-8 text-center">
          Personajes Destacados
        </h2>
        
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
            <p className="mt-4 text-gray-300">Cargando personajes...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-center">
            {error}
          </div>
        )}

        {!loading && !error && characters.length === 0 && (
          <div className="text-center py-12 text-gray-300">
            No se encontraron personajes.
          </div>
        )}

        {!loading && !error && characters.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {characters.map((character) => (
              <CharacterCard key={character.id || Math.random()} character={character} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;

