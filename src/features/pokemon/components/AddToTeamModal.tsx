"use client";

import { X, Plus, Trophy, Users, Eye } from "lucide-react";
import { Button } from "@/shared/components";
import { useTeamStore } from "../hooks/useTeamStore";

interface AddToTeamModalProps {
  pokemon: any;
  onClose: () => void;
  onViewDetails: (pokemon: any) => void;
}

export function AddToTeamModal({ pokemon, onClose, onViewDetails }: AddToTeamModalProps) {
  const { team, addToTeam, isInTeam } = useTeamStore();
  
  if (!pokemon) return null;
  
  const inTeam = isInTeam(pokemon.id);
  const canAdd = team.length < 6 && !inTeam;

  const handleAdd = () => {
    if (canAdd) {
      addToTeam(pokemon);
      onClose();
    }
  };

  const typeColors: Record<string, string> = {
    fire: "bg-orange-500",
    water: "bg-blue-500",
    grass: "bg-green-500",
    electric: "bg-yellow-500",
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xs rounded-xl bg-white dark:bg-zinc-800 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-700 px-4 py-3">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white capitalize">
            {pokemon.name}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="p-4 flex flex-col items-center">
          <img
            src={pokemon.sprites?.other?.["official-artwork"]?.front_default || pokemon.sprites?.front_default}
            alt={pokemon.name}
            className="h-24 w-24 mb-3"
          />

          {inTeam ? (
            <div className="flex items-center gap-2 p-3 bg-green-100 dark:bg-green-900 rounded-lg w-full mb-3">
              <Trophy className="h-4 w-4 text-green-600 dark:text-green-400" />
              <span className="text-sm font-medium text-green-700 dark:text-green-400">
                Ya está en tu equipo
              </span>
            </div>
          ) : team.length >= 6 ? (
            <div className="flex items-center gap-2 p-3 bg-red-100 dark:bg-red-900 rounded-lg w-full mb-3">
              <Users className="h-4 w-4 text-red-600 dark:text-red-400" />
              <span className="text-sm font-medium text-red-700 dark:text-red-400">
                Equipo lleno (máx 6)
              </span>
            </div>
          ) : (
            <Button onClick={handleAdd} className="w-full mb-3">
              <Plus className="h-4 w-4 mr-2" />
              Agregar
            </Button>
          )}

          <button
            onClick={() => onViewDetails(pokemon)}
            className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            <Eye className="h-4 w-4" />
            Ver más detalles
          </button>
          
          <p className="text-xs text-zinc-400 mt-3">
            Equipo: {team.length}/6
          </p>
        </div>
      </div>
    </div>
  );
}