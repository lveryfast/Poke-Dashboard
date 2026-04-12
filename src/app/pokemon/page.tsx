"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { Button, TableSkeleton, EmptyState, ErrorState, Pagination } from "@/shared/components";
import { PokemonFiltersComponent, PokemonTable, PokemonDetailModal, TeamSelector, TeamDisplay, TeamAnalysisCard } from "@/features/pokemon/components";
import { usePokemon, usePokemonTypes } from "@/features/pokemon/hooks/usePokemon";
import { PokemonFilters } from "@/features/pokemon/types";
import { useQueryClient } from "@tanstack/react-query";

const defaultFilters: PokemonFilters = {
  search: "",
  type: "",
};

export default function PokemonPage() {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<PokemonFilters>(defaultFilters);
  const [viewPokemon, setViewPokemon] = useState<any>(null);
  const queryClient = useQueryClient();

  const pageSize = 12;

  const { data, isLoading, isError, refetch } = usePokemon(page, pageSize, filters);
  const { data: types } = usePokemonTypes();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleFiltersChange = (newFilters: PokemonFilters) => {
    setFilters(newFilters);
    setPage(1);
    queryClient.invalidateQueries({ queryKey: ["pokemon"] });
  };

  const typeOptions = types?.map(t => ({ value: t, label: t.charAt(0).toUpperCase() + t.slice(1) })) || [];

  if (isError) {
    return (
      <div className="min-h-screen bg-zinc-50 p-8">
        <div className="mx-auto max-w-7xl">
          <ErrorState
            title="Error al cargar"
            message="Hubo un error al cargar los pokémon. Por favor intenta de nuevo."
            onRetry={refetch}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-zinc-900">Pokédex</h1>
              <p className="mt-1 text-sm text-zinc-500">
                Explora y agrega Pokémon a tu equipo
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="outline">
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Equipo en el header */}
        <div className="mb-4">
          <TeamDisplay />
        </div>

        <div className="mb-6">
          <PokemonFiltersComponent
            filters={filters}
            typeOptions={typeOptions}
            onFiltersChange={handleFiltersChange}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl bg-white shadow-sm border border-zinc-200">
            {isLoading ? (
              <div className="p-6">
                <TableSkeleton rows={5} />
              </div>
            ) : data?.data.length === 0 ? (
              <EmptyState
                title="No se encontraron pokémon"
                description="Intenta con otros términos de búsqueda."
              />
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-zinc-200">
                        <th className="px-4 py-3 text-left text-sm font-medium text-zinc-500">#</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-zinc-500">Nombre</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-zinc-500">Imagen</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-zinc-500">Tipos</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-zinc-500">Estadísticas</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-zinc-500 w-[80px]">Equipo</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-zinc-500 w-[60px]"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {data?.data.map((pokemon) => (
                        <tr key={pokemon.id} className="border-b border-zinc-100 hover:bg-zinc-50">
                          <td className="px-4 py-3 font-medium text-zinc-900">#{pokemon.id}</td>
                          <td className="px-4 py-3 font-medium text-zinc-900 capitalize">{pokemon.name}</td>
                          <td className="px-4 py-3">
                            <img
                              src={pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default}
                              alt={pokemon.name}
                              className="h-12 w-12"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex gap-1">
                              {pokemon.types.map((t) => (
                                <span
                                  key={t.slot}
                                  className={`px-2 py-0.5 rounded-full text-xs text-white font-medium ${
                                    t.type.name === "fire" ? "bg-orange-500" :
                                    t.type.name === "water" ? "bg-blue-500" :
                                    t.type.name === "grass" ? "bg-green-500" :
                                    t.type.name === "electric" ? "bg-yellow-500" :
                                    t.type.name === "ice" ? "bg-cyan-300" :
                                    t.type.name === "fighting" ? "bg-red-600" :
                                    t.type.name === "poison" ? "bg-purple-600" :
                                    t.type.name === "ground" ? "bg-amber-600" :
                                    t.type.name === "flying" ? "bg-indigo-400" :
                                    t.type.name === "psychic" ? "bg-pink-500" :
                                    t.type.name === "bug" ? "bg-lime-500" :
                                    t.type.name === "rock" ? "bg-stone-500" :
                                    t.type.name === "ghost" ? "bg-purple-800" :
                                    t.type.name === "dragon" ? "bg-indigo-700" :
                                    t.type.name === "dark" ? "bg-zinc-700" :
                                    t.type.name === "steel" ? "bg-slate-400" :
                                    t.type.name === "fairy" ? "bg-pink-300" :
                                    "bg-zinc-400"
                                  }`}
                                >
                                  {t.type.name}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-xs text-zinc-500">
                            <div>AT: {pokemon.stats.find(s => s.stat.name === "attack")?.base_stat}</div>
                            <div>DF: {pokemon.stats.find(s => s.stat.name === "defense")?.base_stat}</div>
                            <div>VL: {pokemon.stats.find(s => s.stat.name === "speed")?.base_stat}</div>
                          </td>
                          <td className="px-4 py-3">
                            <TeamSelector pokemon={pokemon} compact />
                          </td>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => setViewPokemon(pokemon)}
                              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                            >
                              Ver
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {data && (
                  <Pagination
                    page={page}
                    pageSize={pageSize}
                    total={data.total}
                    totalPages={data.totalPages}
                    onPageChange={setPage}
                  />
                )}
              </>
            )}
          </div>

          {/* Análisis del equipo */}
          <div className="lg:col-span-1">
            <TeamAnalysisCard />
          </div>
        </div>
      </main>

      <PokemonDetailModal
        pokemon={viewPokemon}
        onClose={() => setViewPokemon(null)}
      />
    </div>
  );
}