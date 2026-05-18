import React, { useState } from "react";

export default function SearchInput({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(searchTerm);
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-xs">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          // Opcional: si quieres buscar en tiempo real mientras escribe, descomenta la siguiente línea:
          // if (onSearch) onSearch(e.target.value);
        }}
        placeholder="Buscar personajes..."
        className="w-full px-5 py-2 text-sm text-white placeholder-gray-400 bg-white/10 border-2 border-lime-500 rounded-full outline-none focus:bg-white/20 focus:shadow-[0_0_15px_rgba(132,204,22,0.5)] transition-all duration-300"
      />
      <button
        type="submit"
        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-lime-500 hover:scale-110 active:scale-95 transition-transform duration-200"
      >
        🔍
      </button>
    </form>
  );
}
