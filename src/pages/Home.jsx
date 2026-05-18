import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Carta from "../Componentes/CharacterCard/CharacterCard.jsx";
import Navbar from "../Componentes/NavBar/NavBar.jsx";

// 1. Recibimos las props que vienen de App.jsx
function Home({ searchTerm, speciesFilter, onSearch, onFilterChange }) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [info, setInfo] = useState({});
  const [page, setPage] = useState(1);
  const [inputPage, setInputPage] = useState(1);

  // Resetear a página 1 si cambian los filtros
  useEffect(() => {
    setPage(1);
  }, [searchTerm, speciesFilter]);

  useEffect(() => {
    const getCharacters = async () => {
      setLoading(true);

      // 2. USAMOS searchTerm (que viene de props) y speciesFilter
      const params = new URLSearchParams({
        page: page,
        name: searchTerm, // Antes tenías searchQuery (que no existía)
        species: speciesFilter,
      }).toString();

      const url = `https://rickandmortyapi.com/api/character/?${params}`;

      try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.results) {
          setCharacters(data.results);
          setInfo(data.info);
        } else {
          setCharacters([]);
          setInfo({});
        }
      } catch (error) {
        console.error("Error obteniendo datos:", error);
        setCharacters([]);
      } finally {
        setLoading(false);
      }
    };

    getCharacters();
  }, [searchTerm, speciesFilter, page]); // 3. Escuchamos las props correctas

  // Sincronizar el input de la paginación
  useEffect(() => {
    setInputPage(page);
  }, [page]);

  const triggerPageChange = () => {
    const val = parseInt(inputPage);
    if (!isNaN(val) && val >= 1 && val <= info.pages) {
      setPage(val);
    } else {
      setInputPage(page);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 pt-24 p-8">
      {/* IMPORTANTE: El Navbar aquí es redundante si ya lo tienes en App.jsx.
         Si lo dejas aquí, asegúrate de pasarle las funciones que vienen de App.
      */}

      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white tracking-tight">
          {searchTerm || speciesFilter
            ? `Resultados de la búsqueda`
            : "Characters from Rick and Morty"}
        </h1>
      </header>

      {loading ? (
        <h2 className="text-center mt-10 text-2xl text-lime-500 animate-pulse font-mono">
          CARGANDO...
        </h2>
      ) : (
        <>
          <main className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {characters.length > 0 ? (
              characters.map((p) => (
                <Link
                  key={p.id}
                  to={`/character/${p.id}`}
                  className="transform hover:scale-105 transition-all"
                >
                  <Carta character={p} />
                </Link>
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <p className="text-2xl text-gray-400">
                  No hay resultados en esta dimensión.
                </p>
              </div>
            )}
          </main>

          {/* PAGINACIÓN */}
          <footer className="flex flex-col items-center gap-4 mt-12 mb-8">
            <div className="flex justify-center items-center gap-4">
              <button
                onClick={() => setPage(page - 1)}
                disabled={!info.prev || loading}
                className={`px-6 py-2 rounded-full font-bold transition-all ${
                  !info.prev
                    ? "bg-gray-700 text-gray-500 opacity-50"
                    : "bg-lime-600 text-black hover:bg-lime-400"
                }`}
              >
                Anterior
              </button>

              <div className="flex items-center gap-2 bg-black/30 px-4 py-1 rounded-lg border border-lime-500/30">
                <span className="text-gray-400 text-sm font-mono text-white">
                  PAG
                </span>
                <input
                  type="number"
                  value={inputPage}
                  onChange={(e) => setInputPage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && triggerPageChange()}
                  onBlur={triggerPageChange}
                  className="w-12 bg-transparent text-lime-500 font-mono text-xl text-center outline-none"
                />
                <span className="text-gray-400 text-sm font-mono text-white">
                  / {info.pages || 1}
                </span>
              </div>

              <button
                onClick={() => setPage(page + 1)}
                disabled={!info.next || loading}
                className={`px-6 py-2 rounded-full font-bold transition-all ${
                  !info.next
                    ? "bg-gray-700 text-gray-500 opacity-50"
                    : "bg-lime-600 text-black hover:bg-lime-400"
                }`}
              >
                Siguiente
              </button>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

export default Home;
