import React from "react";

export default function FilterSelect({ label, options, onFilterChange }) {
  return (
    <div className="flex items-center space-x-2">
      {label && (
        <span className="text-xs text-lime-400 font-mono hidden sm:inline">
          {label}:
        </span>
      )}
      <select
        onChange={(e) => onFilterChange && onFilterChange(e.target.value)}
        className="px-4 py-2 text-sm text-white bg-black/60 border-2 border-lime-500/50 rounded-full outline-none focus:border-lime-500 focus:shadow-[0_0_10px_rgba(132,204,22,0.3)] transition-all duration-300 cursor-pointer appearance-none"
        defaultValue=""
      >
        <option value="" className="bg-zinc-900 text-gray-400">
          Todos
        </option>
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-zinc-900 text-white"
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
