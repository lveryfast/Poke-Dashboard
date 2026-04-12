import { Pokemon, PokemonListItem, PaginatedResponse, PokemonFilters, PokemonType } from "../types";

interface PokemonTypeResponse {
  type: {
    name: string;
  };
}

const POKE_API_BASE = "https://pokeapi.co/api/v2";

async function fetchPokemonList(offset: number = 0, limit: number = 20): Promise<{ results: PokemonListItem[]; count: number }> {
  const res = await fetch(`${POKE_API_BASE}/pokemon?offset=${offset}&limit=${limit}`);
  if (!res.ok) throw new Error("Failed to fetch pokemon list");
  return res.json();
}

export async function fetchPokemon(
  page: number = 1,
  pageSize: number = 10,
  filters: PokemonFilters = { search: "", type: "" }
): Promise<PaginatedResponse<Pokemon>> {
  const offset = (page - 1) * pageSize;
  
  const listRes = await fetchPokemonList(offset, pageSize);
  let filtered = listRes.results;

  if (filters.search) {
    const search = filters.search.toLowerCase();
    filtered = filtered.filter((p) => p.name.toLowerCase().includes(search));
  }

  if (filters.type) {
    const pokemonPromises = filtered.map(async (p) => {
      const res = await fetch(p.url);
      if (!res.ok) return null;
      return res.json();
    });
    const pokemonData = await Promise.all(pokemonPromises);
    const data = pokemonData.filter((p): p is Pokemon => 
      p !== null && p.types.some((t: PokemonTypeResponse) => t.type.name === filters.type)
    );
    filtered = data.map(p => ({ name: p.name, url: `${POKE_API_BASE}/pokemon/${p.id}/` }));
  }

  const pokemonPromises = filtered.map(async (p) => {
    const id = p.url.split('/').filter(Boolean).pop();
    const res = await fetch(`${POKE_API_BASE}/pokemon/${id}`);
    if (!res.ok) return null;
    return res.json();
  });

  const pokemonData = await Promise.all(pokemonPromises);
  const data = pokemonData.filter((p): p is Pokemon => p !== null);
  const total = listRes.count;

  return {
    data,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
}

export async function fetchPokemonById(id: string): Promise<Pokemon | null> {
  try {
    const res = await fetch(`${POKE_API_BASE}/pokemon/${id}`);
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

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

const typeNamesEs: Record<string, string> = {
  normal: "Normal",
  fire: "Fuego",
  water: "Agua",
  electric: "Eléctrico",
  grass: "Planta",
  ice: "Hielo",
  fighting: "Lucha",
  poison: "Veneno",
  ground: "Tierra",
  flying: "Volador",
  psychic: "Psíquico",
  bug: "Bicho",
  rock: "Roca",
  ghost: "Fantasma",
  dragon: "Dragón",
  dark: "Siniestro",
  steel: "Acero",
  fairy: "Hada",
};

export function getPokemonTypeColor(type: string): string {
  return typeColors[type] || "bg-zinc-400";
}

export function getPokemonTypeName(type: string): string {
  return typeNamesEs[type] || type;
}

export async function fetchPokemonTypes(): Promise<PokemonType[]> {
  const res = await fetch(`${POKE_API_BASE}/type`);
  if (!res.ok) throw new Error("Failed to fetch types");
  const data = await res.json();
  return data.results
    .map((t: { name: string }) => t.name)
    .filter((name: string) => name !== "unknown" && name !== "shadow") as PokemonType[];
}