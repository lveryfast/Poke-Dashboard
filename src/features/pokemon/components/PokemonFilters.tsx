"use client";

import { Search, FilterX } from "lucide-react";
import { Input, Select, Button } from "@/shared/components";
import { PokemonFilters, PokemonType } from "../types";
import { useState, useEffect } from "react";

interface PokemonFiltersProps {
  filters: PokemonFilters;
  typeOptions: { value: string; label: string }[];
  onFiltersChange: (filters: PokemonFilters) => void;
}

export function PokemonFiltersComponent({ filters, typeOptions, onFiltersChange }: PokemonFiltersProps) {
  const [localSearch, setLocalSearch] = useState(filters.search);

  // Debounce para la búsqueda
  useEffect(() => {
    const timer = setTimeout(() => {
      const newFilters = { ...filters, search: localSearch };
      onFiltersChange(newFilters);
    }, 500);
    return () => clearTimeout(timer);
  }, [localSearch]);

  const handleReset = () => {
    setLocalSearch("");
    onFiltersChange({
      search: "",
      type: "",
    });
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newType = e.target.value as PokemonType;
    onFiltersChange({ ...filters, type: newType || "" });
  };

  const hasFilters = filters.search || filters.type;

  return (
    <div className="flex flex-wrap items-end gap-4 rounded-xl bg-white dark:bg-zinc-800 p-4 shadow-sm border border-zinc-200 dark:border-zinc-700">
      <div className="min-w-[200px] flex-1">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <Input
            type="text"
            placeholder="Buscar pokemon..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="min-w-[150px]">
        <Select
          value={filters.type}
          onChange={handleTypeChange}
          options={[{ value: "", label: "Todos los tipos" }, ...typeOptions]}
        />
      </div>

      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={handleReset}>
          <FilterX className="h-4 w-4 mr-1" />
          Limpiar
        </Button>
      )}
    </div>
  );
}