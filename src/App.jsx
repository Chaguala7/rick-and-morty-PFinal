// src/App.jsx
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Componentes/NavBar/NavBar.jsx"; // Asegúrate de ajustar la ruta de tu Navbar
import Home from "./pages/Home.jsx";
import CharacterDetail from "./pages/CharacterDetail.jsx";

function App() {
  // 1. Creamos los estados globales para los criterios de filtrado
  const [searchTerm, setSearchTerm] = useState("");
  const [speciesFilter, setSpeciesFilter] = useState("");

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("rm-favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("rm-favorites", JSON.stringify(favorites));
  }, [favorites]);
  // 2. Funciones manejadoras que recibirá el Navbar
  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleSpeciesChange = (species) => {
    setSpeciesFilter(species);
  };

  const toggleFavorite = (character) => {
    setFavorites((prev) => {
      const isFav = prev.find((fav) => fav.id === character.id);
      if (isFav) {
        // Si ya está, lo quitamos
        return prev.filter((fav) => fav.id !== character.id);
      } else {
        // Si no está, lo agregamos
        return [...prev, character];
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 pt-24 p-8 text-white">
      {/* 3. El Navbar global siempre visible */}
      <Navbar onSearch={handleSearch} onFilterChange={handleSpeciesChange} />

      <Routes>
        {/* 
          4. Le pasamos los estados actuales a Home 
          para que pueda hacer la petición correcta a la API 
        */}
        <Route
          path="/"
          element={
            <Home
              searchTerm={searchTerm}
              speciesFilter={speciesFilter}
              toggleFavorite={toggleFavorite}
              favorites={favorites}
            />
          }
        />

        {/* La ruta de detalle se mantiene igual */}
        <Route path="/character/:id" element={<CharacterDetail />} />
      </Routes>
    </div>
  );
}

export default App;
