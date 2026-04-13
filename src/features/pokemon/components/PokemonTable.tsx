"use client";

import { Edit, Trash2, Eye } from "lucide-react";
import { Pokemon } from "../types";
import { Table, Th, Td, Thead, Tbody, Tr } from "@/shared/components";
import { getPokemonTypeColor, getPokemonTypeName } from "../services/pokemonService";

interface PokemonTableProps {
  pokemonList: Pokemon[];
  onView: (pokemon: Pokemon) => void;
}

const statNamesEs: Record<string, string> = {
  hp: "PS",
  attack: "Ataque",
  defense: "Defensa",
  "special-attack": "Ataque Esp.",
  "special-defense": "Defensa Esp.",
  speed: "Velocidad",
};

export function PokemonTable({ pokemonList, onView }: PokemonTableProps) {
  if (pokemonList.length === 0) {
    return null;
  }

  return (
    <Table>
      <Thead>
        <Tr>
          <Th>#</Th>
          <Th>Nombre</Th>
          <Th>Imagen</Th>
          <Th>Tipos</Th>
          <Th>Altura</Th>
          <Th>Peso</Th>
          <Th>Estadísticas</Th>
          <Th className="w-[80px]">Acciones</Th>
        </Tr>
      </Thead>
      <Tbody>
        {pokemonList.map((pokemon) => (
          <Tr key={pokemon.id}>
            <Td>
              <span className="font-medium text-zinc-900">#{pokemon.id}</span>
            </Td>
            <Td>
              <span className="font-medium text-zinc-900 capitalize">
                {pokemon.name}
              </span>
            </Td>
            <Td>
              <img
                src={pokemon.sprites?.other?.["official-artwork"]?.front_default || pokemon.sprites?.front_default}
                alt={pokemon.name}
                className="h-16 w-16 object-contain"
              />
            </Td>
            <Td>
              <div className="flex gap-1">
                {pokemon.types?.map((t) => (
                  <span
                    key={t.slot}
                    className={`px-2 py-0.5 rounded-full text-xs text-white font-medium ${getPokemonTypeColor(t.type?.name)}`}
                  >
                    {getPokemonTypeName(t.type?.name)}
                  </span>
                ))}
              </div>
            </Td>
            <Td>
              <span className="text-sm text-zinc-600">{(pokemon.height / 10).toFixed(1)} m</span>
            </Td>
            <Td>
              <span className="text-sm text-zinc-600">{(pokemon.weight / 10).toFixed(1)} kg</span>
            </Td>
            <Td>
              <div className="flex flex-wrap gap-1 max-w-[200px]">
                {pokemon.stats?.slice(0, 3).map((s) => (
                  <span key={s.stat?.name} className="text-xs text-zinc-500">
                    {statNamesEs[s.stat?.name] || s.stat?.name}: {s.base_stat}
                  </span>
                ))}
              </div>
            </Td>
            <Td>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onView(pokemon)}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="Ver pokemon"
                >
                  <Eye className="h-4 w-4" />
                </button>
              </div>
            </Td>
          </Tr>
        ))}
      </Tbody>
    </Table>
  );
}