// src/components/CharacterCard.jsx
import React from "react";

export const CharacterCard = ({ character }) => {
  const handleFavoriteClick = (e) => {
    // 1. Evitamos que el Link se active
    e.preventDefault();
    // 2. Evitamos que el clic "suba" al Link
    e.stopPropagation();

    // 3. Ejecutamos la lógica de favoritos
    toggleFavorite(character);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 max-w-sm mx-auto w-full">
      {/* Imagen del personaje */}
      <div className="relative">
        <img
          src={character.image}
          alt={character.name}
          className="w-full h-64 object-cover"
        />
        {/* Botón de Favorito (Estrella) */}
      </div>

      {/* Información */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-1">
          {character.name}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <span
            className={`h-2 w-2 rounded-full ${character.status === "Alive" ? "bg-green-500" : "bg-red-500"}`}
          ></span>
          <p className="text-sm font-medium text-gray-600">
            {character.status} - {character.species}
          </p>
        </div>

        <div className="pt-3 border-t border-gray-50">
          <p className="text-xs text-gray-400 uppercase font-semibold">
            Last location:
          </p>
          <p className="text-sm text-gray-700">{character.location.name}</p>
        </div>
      </div>
    </div>
  );
};

export default CharacterCard;
