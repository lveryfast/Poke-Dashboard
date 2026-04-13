"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Users, Heart, Sparkles, Search, X, Plus, Zap } from "lucide-react";
import { Button, ErrorState, LoadingSpinner, Select } from "@/shared/components";
import { StatCard } from "@/features/dashboard/components";
import { TeamDisplay, TeamAnalysisCard, ThemeToggle, AddToTeamModal, PokemonDetailModal, Logo } from "@/features/pokemon/components";
import { useTeamStore } from "@/features/pokemon/hooks/useTeamStore";
import { useTeamAnalysis } from "@/features/pokemon/hooks/useTeamAnalysis";
import { useAISummary } from "@/features/pokemon/hooks/useAISummary";
import { usePokemon, usePokemonTypes } from "@/features/pokemon/hooks/usePokemon";

async function fetchPokemonCount() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1000");
  if (!res.ok) throw new Error("Error al obtener datos");
  const data = await res.json();
  return data.count;
}

const backgroundPokemon = [
  { id: 1, name: "bulbasaur", x: 5, scale: 1 },
  { id: 4, name: "charmander", x: 15, scale: 0.8 },
  { id: 7, name: "squirtle", x: 25, scale: 1.2 },
  { id: 10, name: "caterpie", x: 35, scale: 0.9 },
  { id: 16, name: "pidgey", x: 45, scale: 1 },
  { id: 25, name: "pikachu", x: 55, scale: 1.1 },
  { id: 29, name: "nidoran", x: 65, scale: 0.8 },
  { id: 35, name: "clefairy", x: 75, scale: 1 },
  { id: 43, name: "oddish", x: 85, scale: 0.9 },
  { id: 50, name: "diglett", x: 92, scale: 0.7 },
  { id: 56, name: "mankey", x: 8, scale: 1 },
  { id: 63, name: "abra", x: 18, scale: 0.8 },
  { id: 74, name: "geodude", x: 28, scale: 1.1 },
  { id: 81, name: "magnemite", x: 38, scale: 0.9 },
  { id: 92, name: "gastly", x: 48, scale: 1 },
  { id: 96, name: "drowzee", x: 58, scale: 1.2 },
  { id: 104, name: "cubone", x: 68, scale: 1 },
  { id: 108, name: "lickitung", x: 78, scale: 0.9 },
  { id: 115, name: "kangaskhan", x: 88, scale: 1.1 },
  { id: 133, name: "eevee", x: 98, scale: 1 },
  { id: 138, name: "omanyte", x: 3, scale: 0.8 },
  { id: 147, name: "dratini", x: 13, scale: 1 },
  { id: 152, name: "chikorita", x: 23, scale: 0.9 },
  { id: 155, name: "cyndaquil", x: 33, scale: 1.1 },
  { id: 158, name: "totodile", x: 43, scale: 1 },
  { id: 175, name: "togepi", x: 53, scale: 0.8 },
  { id: 187, name: "hoppip", x: 63, scale: 1 },
  { id: 191, name: "sunkern", x: 73, scale: 0.7 },
  { id: 200, name: "misdreavus", x: 83, scale: 1.1 },
  { id: 220, name: "swinub", x: 93, scale: 0.9 },
];

export default function DashboardPage() {
  const { data: totalCount, isLoading: loadingTotal, isError: errorTotal } = useQuery({
    queryKey: ["pokemon-count"],
    queryFn: fetchPokemonCount,
  });

  const { team, addToTeam, isInTeam } = useTeamStore();
  const { generateSummary, summary, isLoading: aiLoading } = useAISummary();
  const { getUniqueTypes, calculateTeamStrength } = useTeamAnalysis();

  const [showPokemonSelector, setShowPokemonSelector] = useState(false);
  const [addPokemon, setAddPokemon] = useState<any>(null);
  const [viewPokemon, setViewPokemon] = useState<any>(null);
  const [searchPokemon, setSearchPokemon] = useState("");
  const [filterType, setFilterType] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const { data: pokemonTypes } = usePokemonTypes();
  const { data: pokemonData, isLoading: loadingPokemon, refetch } = usePokemon(page, pageSize, { search: searchPokemon, type: filterType as any });

  useEffect(() => {
    if (showPokemonSelector) {
      setPage(1);
      setSearchPokemon("");
      setFilterType("");
      setTimeout(() => refetch(), 100);
    }
  }, [showPokemonSelector, refetch]);

  const isLoading = loadingTotal;
  const isError = errorTotal;

  const handlePokemonClick = (pokemon: any) => {
    setViewPokemon(pokemon);
  };

  const handleAddPokemon = (pokemon: any, e: React.MouseEvent) => {
    e.stopPropagation();
    addToTeam(pokemon);
    setAddPokemon(pokemon);
  };

  if (isError) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 p-8">
        <div className="mx-auto max-w-7xl">
          <ErrorState
            title="Error al cargar el dashboard"
            message="Hubo un error al cargar los datos. Por favor intenta de nuevo."
          />
        </div>
      </div>
    );
  }

  const filteredPokemon = pokemonData?.data.filter(p => !isInTeam(p.id)) || [];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 overflow-hidden relative">
      {/* Pokémon de fondo cayendo */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {backgroundPokemon.map((p, i) => (
          <div
            key={p.id}
            className="absolute animate-fall opacity-30 dark:opacity-15"
            style={{
              left: `${p.x}%`,
              top: '-120px',
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${10 + Math.random() * 5}s`,
              transform: `scale(${p.scale * 1.3})`,
            }}
          >
            <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`}
              alt={p.name}
              className="h-20 w-20"
            />
          </div>
        ))}
      </div>

      <header className="relative z-10 border-b border-zinc-200 dark:border-zinc-700 bg-white/90 dark:bg-zinc-800/90 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Logo />
              <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Poke Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link href="/pokemon">
                <Button variant="outline">
                  Pokédex
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="flex h-64 items-center justify-center">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <>
            <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                title="Total Pokémon"
                value={totalCount || 0}
                icon={Users}
              />
              <StatCard
                title="Tipos Pokémon"
                value={18}
                icon={Sparkles}
              />
              <StatCard
                title="Tipos en Equipo"
                value={getUniqueTypes()}
                icon={Heart}
              />
              <StatCard
                title="Fuerza del Equipo"
                value={calculateTeamStrength()}
                icon={Zap}
              />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <TeamDisplay onViewPokemon={(p) => setViewPokemon(p)} />
                {team.length === 0 ? (
                  <button
                    onClick={() => setShowPokemonSelector(true)}
                    className="mt-4 w-full bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-500 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                  >
                    Agregar Pokémon
                  </button>
                ) : (
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => setShowPokemonSelector(true)}
                      className="flex-1 bg-zinc-300 dark:bg-zinc-600 hover:bg-zinc-400 dark:hover:bg-zinc-500 text-zinc-700 dark:text-zinc-200 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                    >
                      + Agregar más
                    </button>
                  </div>
                )}
              </div>

              <div>
                <TeamAnalysisCard />
              </div>
            </div>
          </>
        )}
      </main>

      {showPokemonSelector && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setShowPokemonSelector(false)}>
          <div className="w-full max-w-2xl bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl max-h-[85vh] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-700 px-6 py-4">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Seleccionar Pokémon</h2>
              <button onClick={() => setShowPokemonSelector(false)} className="p-2 text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg transition-colors">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-4 border-b border-zinc-200 dark:border-zinc-700">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="text"
                    placeholder="Buscar pokémon por nombre..."
                    value={searchPokemon}
                    onChange={(e) => { setSearchPokemon(e.target.value); setPage(1); }}
                    className="w-full h-12 pl-12 pr-4 rounded-xl border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
                <select
                  value={filterType}
                  onChange={(e) => { setFilterType(e.target.value); setPage(1); }}
                  className="h-12 px-3 rounded-xl border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="">Todos los tipos</option>
                  {pokemonTypes?.map(type => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-y-auto max-h-[55vh] p-4">
              {loadingPokemon ? (
                <div className="flex justify-center p-8">
                  <LoadingSpinner size="lg" />
                </div>
              ) : filteredPokemon.length === 0 ? (
                <p className="text-center p-8 text-zinc-500 text-lg">No se encontraron pokémon</p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {filteredPokemon.map((pokemon) => (
                    <div 
                      key={pokemon.id} 
                      onClick={() => handlePokemonClick(pokemon)}
                      className="bg-white dark:bg-zinc-700 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer border border-zinc-200 dark:border-zinc-600 overflow-hidden hover:scale-[1.02]"
                    >
                      <div className="flex justify-center p-4 bg-gradient-to-b from-zinc-50 to-zinc-100 dark:from-zinc-600 dark:to-zinc-700">
                        <img
                          src={pokemon.sprites?.other?.["official-artwork"]?.front_default || pokemon.sprites?.front_default || ""}
                          alt={pokemon.name}
                          className="h-20 w-20"
                        />
                      </div>
                      <div className="p-3">
                        <p className="text-center font-semibold text-zinc-900 dark:text-white capitalize text-sm mb-3">{pokemon.name}</p>
                        <button
                          onClick={(e) => handleAddPokemon(pokemon, e)}
                          className="w-full flex items-center justify-center gap-1 py-1.5 px-2 text-sm bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 rounded-lg hover:bg-green-200 dark:hover:bg-green-900/60 transition-colors font-medium"
                        >
                          <Plus className="h-3 w-3" />
                          Agregar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {pokemonData && pokemonData.totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 p-4 border-t border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-700/50">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 text-sm font-medium bg-zinc-200 dark:bg-zinc-600 text-zinc-700 dark:text-zinc-200 rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Anterior
                </button>
                <span className="text-sm text-zinc-600 dark:text-zinc-300 font-medium">
                  {page} / {pokemonData.totalPages}
                </span>
                <button
                  onClick={() => setPage(p => Math.min(pokemonData.totalPages, p + 1))}
                  disabled={page === pokemonData.totalPages}
                  className="px-4 py-2 text-sm font-medium bg-zinc-200 dark:bg-zinc-600 text-zinc-700 dark:text-zinc-200 rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Siguiente
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <PokemonDetailModal
        pokemon={viewPokemon}
        onClose={() => setViewPokemon(null)}
      />

      <AddToTeamModal
        pokemon={addPokemon}
        onClose={() => setAddPokemon(null)}
        onViewDetails={handlePokemonClick}
      />
    </div>
  );
}
