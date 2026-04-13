"use client";

import { Lightbulb, AlertCircle, RefreshCw, Sparkles } from "lucide-react";

export interface AISummaryData {
  executiveSummary: string;
  dominantType: string;
  avgStats: {
    hp: number;
    attack: number;
    defense: number;
  };
  recommendations: string[];
  lastUpdated: string;
}

interface AISummaryCardProps {
  data: AISummaryData | null;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onGenerate: () => void;
}

export function AISummaryCard({
  data,
  isLoading,
  error,
  onRetry,
  onGenerate,
}: AISummaryCardProps) {
  if (isLoading) {
    return (
      <div className="rounded-xl bg-white dark:bg-zinc-800 p-6 shadow-sm border border-zinc-200 dark:border-zinc-700">
        <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-white">
          <Sparkles className="h-5 w-5 text-yellow-500" />
          Análisis de IA
        </div>
        <div className="mt-4 flex h-40 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-red-600 border-t-transparent" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl bg-white dark:bg-zinc-800 p-6 shadow-sm border border-zinc-200 dark:border-zinc-700">
        <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-white">
          <Sparkles className="h-5 w-5 text-yellow-500" />
          Análisis de IA
        </div>
        <div className="mt-4 flex flex-col items-center text-center">
          <AlertCircle className="h-8 w-8 text-red-500" />
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{error}</p>
          <button
            onClick={onRetry}
            className="mt-3 flex items-center gap-2 rounded-lg bg-zinc-100 dark:bg-zinc-700 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-600"
          >
            <RefreshCw className="h-4 w-4" />
            Intentar de nuevo
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-xl bg-white dark:bg-zinc-800 p-6 shadow-sm border border-zinc-200 dark:border-zinc-700">
        <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-white">
          <Sparkles className="h-5 w-5 text-yellow-500" />
          Análisis de IA
        </div>
        <div className="mt-4 flex flex-col items-center text-center">
          <Lightbulb className="h-12 w-12 text-yellow-500" />
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Genera un análisis inteligente de tu colección de Pokémon.
          </p>
          <button
            onClick={onGenerate}
            className="mt-3 rounded-lg bg-red-700 px-6 py-3 text-lg font-medium text-white hover:bg-red-800"
          >
            Generar Análisis
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white dark:bg-zinc-800 p-6 shadow-sm border border-zinc-200 dark:border-zinc-700">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-white">
          <Sparkles className="h-5 w-5 text-yellow-500" />
          Análisis de IA
        </div>
        <span className="text-xs text-zinc-400">
          Actualizado {new Date(data.lastUpdated).toLocaleTimeString()}
        </span>
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Resumen Ejecutivo</h3>
          <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{data.executiveSummary}</p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-lg bg-zinc-50 dark:bg-zinc-700 p-3">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Tipo Dominante</p>
            <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-white capitalize">
              {data.dominantType}
            </p>
          </div>
          <div className="rounded-lg bg-zinc-50 dark:bg-zinc-700 p-3">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Ataque Prom.</p>
            <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-white">
              {data.avgStats.attack}
            </p>
          </div>
          <div className="rounded-lg bg-zinc-50 dark:bg-zinc-700 p-3">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Defensa Prom.</p>
            <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-white">
              {data.avgStats.defense}
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Recomendaciones</h3>
          <ul className="mt-2 space-y-2">
            {data.recommendations.map((rec, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300"
              >
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-500" />
                {rec}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}