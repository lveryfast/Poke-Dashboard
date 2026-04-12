"use client";

import { Lightbulb, AlertCircle, RefreshCw } from "lucide-react";

export interface AISummaryData {
  executiveSummary: string;
  mainSource: string;
  totalLeads: number;
  conversionRate: number;
  avgBudget: number;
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
      <div className="rounded-xl bg-white p-6 shadow-sm border border-zinc-200">
        <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
          <Lightbulb className="h-5 w-5 text-yellow-500" />
          AI Summary
        </div>
        <div className="mt-4 flex h-40 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-sm border border-zinc-200">
        <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
          <Lightbulb className="h-5 w-5 text-yellow-500" />
          AI Summary
        </div>
        <div className="mt-4 flex flex-col items-center text-center">
          <AlertCircle className="h-8 w-8 text-red-500" />
          <p className="mt-2 text-sm text-zinc-600">{error}</p>
          <button
            onClick={onRetry}
            className="mt-3 flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-200"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-sm border border-zinc-200">
        <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
          <Lightbulb className="h-5 w-5 text-yellow-500" />
          AI Summary
        </div>
        <div className="mt-4 flex flex-col items-center text-center">
          <p className="text-sm text-zinc-600">
            Generate an AI-powered summary of your leads data.
          </p>
          <button
            onClick={onGenerate}
            className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Generate Summary
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm border border-zinc-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
          <Lightbulb className="h-5 w-5 text-yellow-500" />
          AI Summary
        </div>
        <span className="text-xs text-zinc-400">
          Updated {new Date(data.lastUpdated).toLocaleTimeString()}
        </span>
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <h3 className="text-sm font-medium text-zinc-500">Executive Summary</h3>
          <p className="mt-1 text-sm text-zinc-700">{data.executiveSummary}</p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-lg bg-zinc-50 p-3">
            <p className="text-xs text-zinc-500">Total Leads</p>
            <p className="mt-1 text-lg font-semibold text-zinc-900">
              {data.totalLeads}
            </p>
          </div>
          <div className="rounded-lg bg-zinc-50 p-3">
            <p className="text-xs text-zinc-500">Main Source</p>
            <p className="mt-1 text-lg font-semibold text-zinc-900">
              {data.mainSource}
            </p>
          </div>
          <div className="rounded-lg bg-zinc-50 p-3">
            <p className="text-xs text-zinc-500">Conversion</p>
            <p className="mt-1 text-lg font-semibold text-zinc-900">
              {data.conversionRate}%
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-zinc-500">Recommendations</h3>
          <ul className="mt-2 space-y-2">
            {data.recommendations.map((rec, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm text-zinc-700"
              >
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-500" />
                {rec}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}