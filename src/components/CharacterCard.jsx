const CharacterCard = ({ character }) => {
  return (
    <div className="bg-gray-900 border border-orange-500 rounded-lg shadow-md overflow-hidden hover:shadow-orange-500/50 hover:border-orange-400 transition-shadow duration-300 flex flex-col">
      <div className="flex-1 flex flex-col">
        {character.image && (
          <div className="w-full h-64 bg-gray-100 flex items-center justify-center overflow-hidden">
            <img 
              src={character.image} 
              alt={character.name} 
              className="w-full h-full object-contain object-center"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x400?text=No+Image';
              }}
            />
          </div>
        )}
        <div className="p-4 flex flex-col flex-1">
          <h3 className="text-xl font-bold text-orange-500 mb-3 text-center">
            {character.name || 'Nombre no disponible'}
          </h3>
          <div className="space-y-1 text-sm text-gray-300 mt-auto">
            {character.ki && <p><span className="font-semibold">Ki:</span> {character.ki}</p>}
            {character.race && <p><span className="font-semibold">Raza:</span> {character.race}</p>}
            {character.affiliation && <p><span className="font-semibold">Afiliación:</span> {character.affiliation}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterCard;

