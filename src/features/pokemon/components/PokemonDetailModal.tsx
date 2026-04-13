"use client";

import { X } from "lucide-react";
import { Modal } from "@/shared/components";
import { Pokemon } from "../types";
import { getPokemonTypeColor, getPokemonTypeName } from "../services/pokemonService";

interface PokemonDetailModalProps {
  pokemon: Pokemon | null;
  onClose: () => void;
}

const statNamesEs: Record<string, string> = {
  hp: "PS",
  attack: "Ataque",
  defense: "Defensa",
  "special-attack": "Ataque Especial",
  "special-defense": "Defensa Especial",
  speed: "Velocidad",
};

export function PokemonDetailModal({ pokemon, onClose }: PokemonDetailModalProps) {
  if (!pokemon) return null;

  const primaryType = pokemon.types?.[0]?.type?.name || "normal";
  const typeColor = getPokemonTypeColor(primaryType);

  return (
    <Modal isOpen={!!pokemon} onClose={onClose} title={pokemon.name.toUpperCase()} size="lg">
      <div className="flex flex-col items-center">
        <img
          src={pokemon.sprites?.other?.["official-artwork"]?.front_default || pokemon.sprites?.front_default}
          alt={pokemon.name}
          className="h-48 w-48 object-contain"
        />
        
        <div className="flex gap-2 mt-4">
          {pokemon.types?.map((t) => (
            <span
              key={t.slot}
              className={`px-3 py-1 rounded-full text-sm text-white font-medium ${getPokemonTypeColor(t.type?.name)}`}
            >
              {getPokemonTypeName(t.type?.name)}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6 w-full">
          <div className="text-center">
            <p className="text-sm text-zinc-500">Altura</p>
            <p className="font-semibold text-zinc-900 dark:text-white">{(pokemon.height / 10).toFixed(1)} m</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-zinc-500">Peso</p>
            <p className="font-semibold text-zinc-900 dark:text-white">{(pokemon.weight / 10).toFixed(1)} kg</p>
          </div>
        </div>

        <div className="mt-6 w-full">
          <p className="text-sm font-medium text-zinc-500 mb-2">Estadísticas</p>
          <div className="space-y-2">
            {pokemon.stats?.map((s) => (
              <div key={s.stat?.name} className="flex items-center gap-2">
                <span className="w-24 text-xs text-zinc-600 dark:text-zinc-400">
                  {statNamesEs[s.stat?.name] || s.stat?.name}
                </span>
                <div className="flex-1 h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${typeColor} rounded-full`}
                    style={{ width: `${Math.min(s.base_stat, 100)}%` }}
                  />
                </div>
                <span className="w-8 text-xs text-zinc-900 dark:text-white text-right">{s.base_stat}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 w-full">
          <p className="text-sm font-medium text-zinc-500 mb-2">Habilidades</p>
          <div className="flex flex-wrap gap-2">
            {pokemon.abilities?.map((a) => (
              <span
                key={a.ability?.name}
                className={`px-2 py-1 rounded text-sm ${a.ability?.is_hidden ? 'bg-zinc-100 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300' : `bg-opacity-80 ${typeColor.replace('bg-', 'bg-')} text-white`}`}
              >
                {a.ability?.name?.replace('-', ' ')}
                {a.ability?.is_hidden && ' (Oculta)'}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}