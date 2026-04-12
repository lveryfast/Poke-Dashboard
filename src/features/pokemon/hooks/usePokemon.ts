import { useQuery } from "@tanstack/react-query";
import { fetchPokemon, fetchPokemonById, fetchPokemonTypes } from "../services/pokemonService";
import { PokemonFilters, PokemonType } from "../types";

export const POKEMON_QUERY_KEY = "pokemon";

export function usePokemon(
  page: number = 1,
  pageSize: number = 10,
  filters: PokemonFilters = { search: "", type: "" }
) {
  return useQuery({
    queryKey: [POKEMON_QUERY_KEY, page, pageSize, filters],
    queryFn: () => fetchPokemon(page, pageSize, filters),
  });
}

export function usePokemonById(id: string) {
  return useQuery({
    queryKey: [POKEMON_QUERY_KEY, id],
    queryFn: () => fetchPokemonById(id),
    enabled: !!id,
  });
}

export function usePokemonTypes() {
  return useQuery({
    queryKey: [POKEMON_QUERY_KEY, "types"],
    queryFn: fetchPokemonTypes,
    staleTime: 1000 * 60 * 10,
  });
}