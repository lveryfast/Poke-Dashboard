"use client";

import { Target, Sparkles } from "lucide-react";
import { Button } from "@/shared/components";
import { useTeamStore } from "../hooks/useTeamStore";
import { useTeamAnalysis } from "../hooks/useTeamAnalysis";

export function TeamAnalysisCard() {
  const { team } = useTeamStore();
  const { analysis, isLoading, error, analyzeTeam, teamSize } = useTeamAnalysis();

  const getAvgStats = () => {
    if (team.length === 0) return { attack: 0, defense: 0, speed: 0 };
    
    let totalAttack = 0, totalDefense = 0, totalSpeed = 0;
    team.forEach(p => {
      totalAttack += p.stats?.find(s => s.stat.name === "attack")?.base_stat || 0;
      totalDefense += p.stats?.find(s => s.stat.name === "defense")?.base_stat || 0;
      totalSpeed += p.stats?.find(s => s.stat.name === "speed")?.base_stat || 0;
    });
    
    return {
      attack: Math.round(totalAttack / team.length),
      defense: Math.round(totalDefense / team.length),
      speed: Math.round(totalSpeed / team.length)
    };
  };

  const avgStats = getAvgStats();

  const handleAnalyze = () => {
    analyzeTeam();
  };

  const typeNamesEs: Record<string, string> = {
    normal: "Normal", fire: "Fuego", water: "Agua", electric: "Electrico",
    grass: "Planta", ice: "Hielo", fighting: "Lucha", poison: "Veneno",
    ground: "Tierra", flying: "Volador", psychic: "Psiquico", bug: "Bicho",
    rock: "Roca", ghost: "Fantasma", dragon: "Dragon", dark: "Siniestro",
    steel: "Acero", fairy: "Hada",
  };

  if (team.length === 0) {
    return (
      <div className="rounded-xl bg-white dark:bg-zinc-800 p-6 shadow-md border border-zinc-200 dark:border-zinc-700">
        <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-white">
          <Sparkles className="h-5 w-5 text-red-500" />
          Analisis de Equipo
        </div>
        <div className="mt-4 flex flex-col items-center text-center">
          <Sparkles className="h-12 w-12 text-red-500" />
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Agrega pokémon a tu equipo para obtener analisis estrategico.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white dark:bg-zinc-800 p-6 shadow-md border border-zinc-200 dark:border-zinc-700">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-white">
          <Sparkles className="h-5 w-5 text-red-500" />
          Analisis de Equipo
        </div>
      </div>

      {/* Botón de análisis siempre visible */}
      <div className="mt-4">
        <Button 
          onClick={handleAnalyze} 
          disabled={isLoading}
          className="w-full bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-500"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Analizando...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Sparkles className="h-4 w-4 text-white" />
              Analizar Equipo
            </span>
          )}
        </Button>
      </div>

      {isLoading && (
        <div className="mt-4 flex flex-col items-center justify-center h-40">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-red-500 border-t-transparent" />
          <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">Analizando equipo...</p>
        </div>
      )}

      {error && (
        <div className="mt-4 flex flex-col items-center text-center">
          <p className="mt-2 text-sm text-red-600">{error}</p>
        </div>
      )}

      {analysis && !isLoading && (
        <div className="mt-4 space-y-4">
          {/* Resumen */}
          <div>
            <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Resumen</h3>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{analysis.summary}</p>
          </div>

          {/* Fuerza del equipo */}
          <div>
            <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Fuerza del Equipo</h3>
            <div className="mt-2 flex items-center gap-3">
              <div className="flex-1 h-3 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    analysis.teamStrength >= 70
                      ? "bg-green-500"
                      : analysis.teamStrength >= 40
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }`}
                  style={{ width: `${analysis.teamStrength}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                {analysis.teamStrength}%
              </span>
            </div>
          </div>

          {/* Recomendaciones */}
          {analysis.recommendations.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Recomendaciones</h3>
              <ul className="mt-2 space-y-1">
                {analysis.recommendations.slice(0, 3).map((rec, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <Target className="h-4 w-4 mt-0.5 text-red-500 flex-shrink-0" />
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Stats del equipo */}
          <div>
            <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Estadísticas</h3>
            <div className="mt-2 flex gap-2">
              <button className="flex-1 py-1.5 px-2 bg-red-100 dark:bg-red-900/40 rounded text-xs font-medium text-red-700 dark:text-red-300">
                AT: {avgStats.attack}
              </button>
              <button className="flex-1 py-1.5 px-2 bg-blue-100 dark:bg-blue-900/40 rounded text-xs font-medium text-blue-700 dark:text-blue-300">
                DF: {avgStats.defense}
              </button>
              <button className="flex-1 py-1.5 px-2 bg-green-100 dark:bg-green-900/40 rounded text-xs font-medium text-green-700 dark:text-green-300">
                VL: {avgStats.speed}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}