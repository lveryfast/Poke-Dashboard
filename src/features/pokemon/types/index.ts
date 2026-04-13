export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  sprites?: {
    front_default?: string;
    front_shiny?: string;
    other?: {
      "official-artwork"?: {
        front_default?: string;
      };
    };
  };
  types?: {
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }[];
  stats?: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  abilities?: {
    ability: {
      name: string;
      is_hidden: boolean;
    };
  }[];
}

export type PokemonType = 
  | "normal" | "fire" | "water" | "electric" | "grass" | "ice" 
  | "fighting" | "poison" | "ground" | "flying" | "psychic" | "bug" 
  | "rock" | "ghost" | "dragon" | "dark" | "steel" | "fairy";

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface PokemonFilters {
  search: string;
  type: PokemonType | "";
}