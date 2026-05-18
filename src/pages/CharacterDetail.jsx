import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const CharacterDetail = () => {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then((res) => res.json())
      .then((data) => setCharacter(data));
  }, [id]);

  if (!character)
    return (
      <h2 className="text-center mt-10 text-xl animate-pulse">
        Cargando base de datos...
      </h2>
    );

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-10">
      <Link
        to="/"
        className="text-gray-500 hover:text-blue-600 font-bold mb-8 inline-flex items-center gap-2 transition-all group"
      >
        <span className="group-hover:-translate-x-1 transition-transform">
          ←
        </span>{" "}
        Volver al listado
      </Link>

      <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100 min-h-[500px]">
        {/* Lado Izquierdo: Imagen */}
        <div className="w-full md:w-2/5 relative">
          <img
            src={character.image}
            alt={character.name}
            className="w-full h-full object-cover"
          />
          {/* Badge de ID flotante */}
          <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md text-white px-4 py-1 rounded-full text-sm font-mono">
            ID: #{character.id}
          </div>
        </div>

        {/* Lado Derecho: Información detallada */}
        <div className="p-8 md:p-12 flex flex-col w-full md:w-3/5 bg-gradient-to-br from-white to-gray-50">
          <div className="flex items-center gap-3 mb-2">
            <span
              className={`h-3 w-3 rounded-full ${character.status === "Alive" ? "bg-green-500 shadow-[0_0_8px_#22c55e]" : "bg-red-500 shadow-[0_0_8px_#ef4444]"}`}
            ></span>
            <span className="text-gray-400 font-bold tracking-widest text-xs uppercase">
              {character.status} — {character.species}
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 leading-tight tracking-tighter">
            {character.name}
          </h1>

          {/* Grid de Especificaciones Técnicas */}
          <div className="grid grid-cols-2 gap-y-8 gap-x-4 mb-10">
            <DetailItem label="Gender" value={character.gender} />
            <DetailItem label="Type" value={character.type || "N/A"} />
            <DetailItem label="Origin" value={character.origin.name} />
            <DetailItem
              label="Current Location"
              value={character.location.name}
            />
            <DetailItem
              label="Total Episodes"
              value={character.episode.length}
            />
          </div>

          {/* Sección de Episodios (Chips) */}
          <div className="mt-auto">
            <h3 className="text-gray-400 text-xs font-black uppercase tracking-widest mb-4">
              Appears in episodes
            </h3>
            <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
              {character.episode.map((ep, index) => (
                <span
                  key={index}
                  className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-xs font-bold border border-blue-100 hover:bg-blue-600 hover:text-white transition-colors cursor-default"
                >
                  EP-{ep.split("/").pop()}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sub-componente para no repetir código del grid
const DetailItem = ({ label, value }) => (
  <div>
    <p className="text-blue-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">
      {label}
    </p>
    <p className="text-slate-700 font-semibold text-lg leading-snug">{value}</p>
  </div>
);

export default CharacterDetail;
