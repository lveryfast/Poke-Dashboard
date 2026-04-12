import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Pokemon } from '../types';

interface TeamState {
  team: Pokemon[];
  addToTeam: (pokemon: Pokemon) => void;
  removeFromTeam: (pokemonId: number) => void;
  isInTeam: (pokemonId: number) => boolean;
  clearTeam: () => void;
}

export const useTeamStore = create<TeamState>()(
  persist(
    (set, get) => ({
      team: [],
      addToTeam: (pokemon) => {
        const { team } = get();
        if (team.length >= 6) return;
        if (team.some(p => p.id === pokemon.id)) return;
        set({ team: [...team, pokemon] });
      },
      removeFromTeam: (pokemonId) => {
        const { team } = get();
        set({ team: team.filter(p => p.id !== pokemonId) });
      },
      isInTeam: (pokemonId) => {
        const { team } = get();
        return team.some(p => p.id === pokemonId);
      },
      clearTeam: () => set({ team: [] }),
    }),
    {
      name: 'pokemon-team-storage',
    }
  )
);