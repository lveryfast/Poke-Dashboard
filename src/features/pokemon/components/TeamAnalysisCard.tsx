"use client";

import { Lightbulb, AlertCircle, RefreshCw, Sparkles, Trophy, Target, Zap, Shield } from "lucide-react";
import { useTeamAnalysis } from "../hooks/useTeamAnalysis";
import { TeamDisplay } from "./TeamSelector";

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

export function TeamAnalysisCard() {
  const { analysis, isLoading, error, analyzeTeam, teamSize } = useTeamAnalysis();

  if (isLoading) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-sm border border-zinc-200">
        <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
          <Sparkles className="h-5 w-5 text-yellow-500" />
          Análisis de Equipo
        </div>
        <div className="mt-4 flex flex-col items-center justify-center h-40">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          <p className="mt-3 text-sm text-zinc-500">Analizando equipo...</p>
        </div>
      </div>
    );
  }

  if (teamSize === 0) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-sm border border-zinc-200">
        <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
          <Sparkles className="h-5 w-5 text-yellow-500" />
          Análisis de Equipo
        </div>
        <div className="mt-4 flex flex-col items-center text-center">
          <Lightbulb className="h-12 w-12 text-yellow-500" />
          <p className="mt-2 text-sm text-zinc-600">
            Agrega Pokémon a tu equipo para obtener análisis inteligente.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-sm border border-zinc-200">
        <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
          <Sparkles className="h-5 w-5 text-yellow-500" />
          Análisis de Equipo
        </div>
        <div className="mt-4 flex flex-col items-center text-center">
          <AlertCircle className="h-8 w-8 text-red-500" />
          <p className="mt-2 text-sm text-zinc-600">{error}</p>
          <button
            onClick={analyzeTeam}
            className="mt-3 flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-200"
          >
            <RefreshCw className="h-4 w-4" />
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-sm border border-zinc-200">
        <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
          <Sparkles className="h-5 w-5 text-yellow-500" />
          Análisis de Equipo
        </div>
        <div className="mt-4 flex flex-col items-center text-center">
          <p className="text-sm text-zinc-600">
            Genera un análisis estratégico de tu equipo.
          </p>
          <button
            onClick={analyzeTeam}
            className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Analizar Equipo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm border border-zinc-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
          <Sparkles className="h-5 w-5 text-yellow-500" />
          Análisis de Equipo
        </div>
        <button
          onClick={analyzeTeam}
          className="p-1.5 rounded-lg text-zinc-400 hover:bg-zinc-100"
          title="Actualizar análisis"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {/* Resumen */}
        <div>
          <h3 className="text-sm font-medium text-zinc-500">Resumen</h3>
          <p className="mt-1 text-sm text-zinc-700">{analysis.summary}</p>
        </div>

        {/* Fuerza del equipo */}
        <div>
          <h3 className="text-sm font-medium text-zinc-500">Fuerza del Equipo</h3>
          <div className="mt-2 flex items-center gap-3">
            <div className="flex-1 h-3 bg-zinc-200 rounded-full overflow-hidden">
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
            <span className="text-sm font-semibold text-zinc-700">
              {analysis.teamStrength}%
            </span>
          </div>
        </div>

        {/* Tipo coverage visual */}
        <div>
          <h3 className="text-sm font-medium text-zinc-500">Cobertura de Tipos</h3>
          <div className="mt-2 flex flex-wrap gap-1">
            {Object.entries(analysis.typeCoverage).slice(0, 9).map(([type, has]) => (
              <span
                key={type}
                className={`px-2 py-0.5 rounded text-xs ${
                  has ? "bg-green-100 text-green-700" : "bg-zinc-100 text-zinc-400"
                }`}
              >
                {typeNamesEs[type] || type}
              </span>
            ))}
          </div>
        </div>

        {/* Recomendaciones */}
        {analysis.recommendations.length > 0 && (
          <div>
            <h3 className="text-sm font-medium text-zinc-500">Recomendaciones</h3>
            <ul className="mt-2 space-y-1">
              {analysis.recommendations.map((rec, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm text-zinc-700"
                >
                  <Target className="h-4 w-4 mt-0.5 text-blue-500 flex-shrink-0" />
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}