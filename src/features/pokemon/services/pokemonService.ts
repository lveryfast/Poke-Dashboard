import { Pokemon, PokemonListItem, PaginatedResponse, PokemonFilters, PokemonType } from "../types";

interface PokemonTypeResponse {
  type: {
    name: string;
  };
}

const POKE_API_BASE = "https://pokeapi.co/api/v2";
const MAX_POKEMON = 1000;

let listCache: PokemonListItem[] = [];
let listCachePromise: Promise<{ results: PokemonListItem[]; count: number }> | null = null;

async function fetchAllPokemonList(): Promise<{ results: PokemonListItem[]; count: number }> {
  if (listCache.length > 0) {
    return { results: listCache, count: listCache.length };
  }
  if (listCachePromise) {
    const data = await listCachePromise;
    return data;
  }
  listCachePromise = fetch(`${POKE_API_BASE}/pokemon?offset=0&limit=${MAX_POKEMON}`)
    .then(res => {
      if (!res.ok) throw new Error("Failed to fetch pokemon list");
      return res.json();
    })
    .then(data => {
      listCache = data.results;
      return data;
    });
  const data = await listCachePromise;
  listCachePromise = null;
  return data;
}

export async function fetchPokemon(
  page: number = 1,
  pageSize: number = 12,
  filters: PokemonFilters = { search: "", type: "" }
): Promise<PaginatedResponse<Pokemon>> {
  // Asegurar que la lista esté cargada
  const listData = await fetchAllPokemonList();
  let filtered = listData.results;

  // Filtrar por nombre primero
  if (filters.search) {
    const search = filters.search.toLowerCase();
    filtered = filtered.filter((p) => p.name.includes(search));
    
    if (filtered.length === 0) {
      return {
        data: [],
        total: 0,
        page,
        pageSize,
        totalPages: 0,
      };
    }
  }

  // Si hay filtro de tipo, usar el endpoint de tipos
  const filterType = filters.type as string;
  if (filterType && filterType !== "") {
    try {
      const typeRes = await fetch(`${POKE_API_BASE}/type/${filterType}`);
      if (!typeRes.ok) throw new Error("Type not found");
      const typeData = await typeRes.json();
      
      const typePokemonUrls = typeData.pokemon?.map((p: { pokemon: { url: string } }) => p.pokemon.url) || [];
      const typePokemonNames = new Set(typePokemonUrls.map((url: string) => url.split('/').filter(Boolean).pop()));
      
      filtered = filtered.filter((p) => {
        const id = p.url.split('/').filter(Boolean).pop();
        return typePokemonNames.has(id);
      });
      
      if (filtered.length === 0) {
        return {
          data: [],
          total: 0,
          page,
          pageSize,
          totalPages: 0,
        };
      }
    } catch (e) {
      console.error("Error filtering by type:", e);
    }
  }

  // Ahora paginar los resultados filtrados
  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const paginatedItems = filtered.slice(start, start + pageSize);

  // Obtener los detalles de Pokémon para la página
  const pokemonPromises = paginatedItems.map(async (p) => {
    const id = p.url.split('/').filter(Boolean).pop();
    const res = await fetch(`${POKE_API_BASE}/pokemon/${id}`);
    if (!res.ok) return null;
    return res.json();
  });

  const pokemonData = await Promise.all(pokemonPromises);
  const data = pokemonData.filter((p): p is Pokemon => p !== null);

  return {
    data,
    total,
    page,
    pageSize,
    totalPages,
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
  electric: "Electrico",
  grass: "Planta",
  ice: "Hielo",
  fighting: "Lucha",
  poison: "Veneno",
  ground: "Tierra",
  flying: "Volador",
  psychic: "Psiquico",
  bug: "Bicho",
  rock: "Roca",
  ghost: "Fantasma",
  dragon: "Dragon",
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