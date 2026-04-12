import { useState } from "react";
import { useLeadStats } from "@/features/leads/hooks/useLeads";
import { AISummaryData } from "../components/AISummaryCard";
import { LeadSource } from "@/features/leads/types";

const sourceLabels: Record<LeadSource, string> = {
  website: "Website",
  referral: "Referral",
  linkedin: "LinkedIn",
  "cold-call": "Cold Call",
  advertisement: "Advertisement",
  event: "Event",
};

export function useAISummary() {
  const [summary, setSummary] = useState<AISummaryData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { data: stats } = useLeadStats();

  const generateSummary = async () => {
    setIsLoading(true);
    setError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (!stats) {
        throw new Error("No data available");
      }

      const mainSource = Object.entries(stats.bySource).reduce<[string, number]>(
        (max, [source, count]) =>
          (count as number) > max[1] ? [source, count as number] : max,
        ["", 0]
      )[0] as LeadSource;

      const recommendations: string[] = [];

      if (stats.bySource.website < stats.total * 0.3) {
        recommendations.push(
          "Consider increasing website lead generation efforts through SEO and content marketing."
        );
      }

      if (stats.bySource.referral < stats.total * 0.2) {
        recommendations.push(
          "Start a referral program to leverage existing satisfied customers."
        );
      }

      if (stats.averageBudget < 20000) {
        recommendations.push(
          "Focus on upselling existing leads to increase average deal size."
        );
      }

      if (stats.last7Days < stats.total * 0.1) {
        recommendations.push(
          "Increase lead generation activities to maintain pipeline health."
        );
      }

      recommendations.push(
        "Prioritize leads with budget above $30,000 for higher conversion value."
      );

      const data: AISummaryData = {
        executiveSummary: `You have ${stats.total} total leads with an average budget of $${Math.round(stats.averageBudget).toLocaleString()}. The ${sourceLabels[mainSource]} channel is your primary source, accounting for ${Math.round((stats.bySource[mainSource] / stats.total) * 100)}% of all leads. Focus on high-value leads and diversify your acquisition channels.`,
        mainSource: sourceLabels[mainSource],
        totalLeads: stats.total,
        conversionRate: 12,
        avgBudget: Math.round(stats.averageBudget),
        recommendations,
        lastUpdated: new Date().toISOString(),
      };

      setSummary(data);
    } catch {
      setError("Failed to generate summary. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    summary,
    isLoading,
    error,
    generateSummary,
  };
}