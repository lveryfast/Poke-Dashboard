"use client";

import { X, Users, Trash2 } from "lucide-react";
import { useTeamStore } from "../hooks/useTeamStore";

const typeColors: Record<string, string> = {
  normal: "bg-zinc-400",
  fire: "bg-orange-500",
  water: "bg-blue-500",
  electric: "bg-yellow-500",
  grass: "bg-green-500",
  ice: "bg-cyan-300",
  fighting: "bg-red-600",
  poison: "bg-purple-600",
  ground: "bg-amber-600",
  flying: "bg-indigo-400",
  psychic: "bg-pink-500",
  bug: "bg-lime-500",
  rock: "bg-stone-500",
  ghost: "bg-purple-800",
  dragon: "bg-indigo-700",
  dark: "bg-zinc-700",
  steel: "bg-slate-400",
  fairy: "bg-pink-300",
};

function getTypeColor(type: string): string {
  return typeColors[type] || "bg-zinc-400";
}

interface TeamDisplayProps {
  onViewPokemon?: (pokemon: any) => void;
}

export function TeamDisplay({ onViewPokemon }: TeamDisplayProps) {
  const { team, removeFromTeam, clearTeam } = useTeamStore();

  if (team.length === 0) {
    return (
      <div className="rounded-xl bg-white dark:bg-zinc-800 p-6 shadow-md border border-zinc-200 dark:border-zinc-700 text-center">
        <Users className="h-12 w-12 mx-auto text-zinc-300" />
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Tu equipo está vacío. Agrega hasta 6 pokémon.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white dark:bg-zinc-800 p-4 shadow-md border border-zinc-200 dark:border-zinc-700">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img src="/images/pokeball.png" alt="Pokeball" className="w-8 h-8" />
          <h3 className="font-semibold text-zinc-900 dark:text-white">
            Equipo Pokémon
          </h3>
          <span className="bg-zinc-100 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300 text-xs px-2 py-0.5 rounded-full">
            {team.length}/6
          </span>
        </div>
        {team.length > 0 && (
          <button
            onClick={clearTeam}
            className="flex items-center gap-1 text-xs text-red-600 hover:text-red-700 px-2 py-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <Trash2 className="h-3 w-3" />
            Limpiar
          </button>
        )}
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-3 gap-3">
        {team.map((p) => (
          <div
            key={p.id}
            onClick={() => onViewPokemon?.(p)}
            className="relative group cursor-pointer"
          >
            <div className="bg-white dark:bg-zinc-800 rounded-xl p-3 border border-zinc-200 dark:border-zinc-700 shadow-md hover:shadow-lg transition-all">
              <div className="flex justify-center">
                <img
                  src={p.sprites?.other?.["official-artwork"]?.front_default || p.sprites?.front_default || "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png"}
                  alt={p.name}
                  className="h-16 w-16"
                />
              </div>
              <p className="text-center text-xs font-medium capitalize text-zinc-700 dark:text-zinc-300 mt-1 truncate">
                {p.name}
              </p>
              <div className="flex justify-center gap-1 mt-1">
                {p.types?.slice(0, 2).map((t: any) => (
                  <span
                    key={t.slot}
                    className={`h-3 w-3 rounded-full ${getTypeColor(t.type?.name)}`}
                    title={t.type?.name}
                  />
                ))}
              </div>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); removeFromTeam(p.id); }}
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
