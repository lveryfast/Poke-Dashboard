"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Users, Scale, Ruler, Heart, Swords, Shield, Zap, Sparkles } from "lucide-react";
import { Button, ErrorState, LoadingSpinner } from "@/shared/components";
import { StatCard } from "@/features/dashboard/components";
import { TeamDisplay, TeamAnalysisCard } from "@/features/pokemon/components";
import { useTeamStore } from "@/features/pokemon/hooks/useTeamStore";
import { useAISummary } from "@/features/pokemon/hooks/useAISummary";

async function fetchPokemonCount() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1000");
  if (!res.ok) throw new Error("Error al obtener datos");
  const data = await res.json();
  return data.count;
}

export default function DashboardPage() {
  const { data: totalCount, isLoading: loadingTotal, isError: errorTotal } = useQuery({
    queryKey: ["pokemon-count"],
    queryFn: fetchPokemonCount,
  });

  const { team } = useTeamStore();
  const { generateSummary, summary, isLoading: aiLoading } = useAISummary();

  const isLoading = loadingTotal;
  const isError = errorTotal;

  if (isError) {
    return (
      <div className="min-h-screen bg-zinc-50 p-8">
        <div className="mx-auto max-w-7xl">
          <ErrorState
            title="Error al cargar el dashboard"
            message="Hubo un error al cargar los datos. Por favor intenta de nuevo."
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-zinc-900">Pokédex Dashboard</h1>
              <p className="mt-1 text-sm text-zinc-500">
                Gestiona tu equipo Pokémon
              </p>
            </div>
            <Link href="/pokemon">
              <Button variant="outline">
                Ver Pokédex
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="flex h-64 items-center justify-center">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <>
            {/* Estadísticas Generales */}
            <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                title="Total Pokémon"
                value={totalCount || 0}
                icon={Users}
              />
              <StatCard
                title="En Equipo"
                value={team.length}
                icon={Heart}
              />
              <StatCard
                title="Tipos Disponibles"
                value={18}
                icon={Sparkles}
              />
              <StatCard
                title="Equipo Máximo"
                value="6"
                icon={Users}
              />
            </div>

            {/* Equipo y Análisis */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Selector de Equipo */}
              <div>
                <h2 className="mb-4 text-lg font-semibold text-zinc-900">
                  Mi Equipo
                </h2>
                <TeamDisplay />
                <Link href="/pokemon" className="block mt-4">
                  <Button className="w-full">
                    Agregar Pokémon
                  </Button>
                </Link>
              </div>

              {/* Análisis de IA */}
              <div>
                <TeamAnalysisCard />
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}