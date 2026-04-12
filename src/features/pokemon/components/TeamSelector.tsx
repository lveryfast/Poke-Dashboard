"use client";

import { Plus, X, Users, Trophy } from "lucide-react";
import { Button } from "@/shared/components";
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

export function TeamSelector({ pokemon, compact = false }: { pokemon: any; compact?: boolean }) {
  const { team, addToTeam, removeFromTeam, isInTeam } = useTeamStore();
  const inTeam = isInTeam(pokemon.id);
  const canAdd = team.length < 6 && !inTeam;

  if (compact) {
    return (
      <button
        onClick={() => inTeam ? removeFromTeam(pokemon.id) : addToTeam(pokemon)}
        disabled={!canAdd && !inTeam}
        className={`p-1.5 rounded-lg transition-colors ${
          inTeam 
            ? "bg-green-100 text-green-600 hover:bg-green-200" 
            : "bg-zinc-100 text-zinc-400 hover:bg-zinc-200"
        }`}
        title={inTeam ? "Quitar del equipo" : "Agregar al equipo"}
      >
        {inTeam ? <Trophy className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
      </button>
    );
  }

  return (
    <Button
      variant={inTeam ? "secondary" : "primary"}
      size="sm"
      onClick={() => inTeam ? removeFromTeam(pokemon.id) : addToTeam(pokemon)}
      disabled={!canAdd && !inTeam}
    >
      {inTeam ? "En equipo" : "Agregar"}
    </Button>
  );
}

export function TeamDisplay() {
  const { team, removeFromTeam, clearTeam } = useTeamStore();

  if (team.length === 0) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-sm border border-zinc-200 text-center">
        <Users className="h-12 w-12 mx-auto text-zinc-300" />
        <p className="mt-2 text-sm text-zinc-500">
          Tu equipo esta vacio. Agrega hasta 6 Pokemon.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white p-4 shadow-sm border border-zinc-200">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-zinc-900">Tu Equipo ({team.length}/6)</h3>
        {team.length > 0 && (
          <button
            onClick={clearTeam}
            className="text-xs text-red-600 hover:text-red-700"
          >
            Limpiar todo
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {team.map((p) => (
          <div
            key={p.id}
            className="relative flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-1.5"
          >
            <img
              src={p.sprites.front_default}
              alt={p.name}
              className="h-8 w-8"
            />
            <span className="text-sm font-medium capitalize text-zinc-700">
              {p.name}
            </span>
            <div className="flex gap-0.5">
              {p.types.map((t: any) => (
                <span
                  key={t.slot}
                  className={`h-2 w-2 rounded-full ${getTypeColor(t.type.name)}`}
                />
              ))}
            </div>
            <button
              onClick={() => removeFromTeam(p.id)}
              className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white flex items-center justify-center"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}