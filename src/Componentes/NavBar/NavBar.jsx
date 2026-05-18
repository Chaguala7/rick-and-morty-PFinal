import React from "react";
import { Link, useLocation } from "react-router-dom"; // Importamos Link y useLocation
import mortyLogo from "../../assets/morty-smith.svg";
import SearchInput from "./SearchInput";
import FilterSelect from "./FilterSelect";

export default function Navbar({ onSearch, onFilterChange }) {
  const location = useLocation();

  // Determinamos si estamos en la página principal
  const isHomePage = location.pathname === "/";

  const speciesOptions = [
    { value: "human", label: "Humano" },
    { value: "alien", label: "Alien" },
    { value: "humanoid", label: "Humanoide" },
    { value: "poopybutthole", label: "Poopybutthole" },
    { value: "mythological", label: "Mitológico" },
    { value: "unknown", label: "Desconocido" },
  ];
  // holaaaa

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-3 bg-black/40 backdrop-blur-md border-b border-lime-500/20 box-border">
      {/* El Logo ahora es un Link que siempre lleva a / */}
      <Link
        to="/"
        className="flex items-center hover:opacity-80 transition-opacity"
      >
        <img
          src={mortyLogo}
          alt="Rick and Morty Logo"
          className="h-11 object-contain"
        />
      </Link>

      {/* Solo renderizamos los controles si es la página de inicio */}
      {isHomePage && (
        <div className="flex items-center space-x-4 ml-4 w-full justify-end max-w-2xl animate-fade-in">
          <SearchInput onSearch={onSearch} />
          <FilterSelect
            label="Especie"
            options={speciesOptions}
            onFilterChange={onFilterChange}
          />
        </div>
      )}
    </nav>
  );
}
