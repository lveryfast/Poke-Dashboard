/**
 * MOCK de IA para Análisis de Equipo Pokémon
 * 
 * Este módulo simula un análisis de IA utilizando lógica determinística basada en los datos
 * del equipo de Pokémon del usuario.
 * 
 * Cómo funciona:
 * 1. Obtiene los Pokémon del equipo desde el store (zustand)
 * 2. Analiza las estadísticas, tipos y habilidades
 * 3. Genera recomendaciones basadas en reglas predefinidas
 * 4. Simula un "tiempo de procesamiento" para dar sensación de análisis real
 * 
 * En una implementación real, esto se conectaría a:
 * - OpenAI API (GPT-4) para análisis inteligente
 * - Claude API para recomendaciones
 * - O cualquier otro servicio de IA
 */

import { useState, useEffect } from "react";
import { useTeamStore } from "../hooks/useTeamStore";
import { Pokemon } from "../types";

export interface AnalysisData {
  summary: string;
  teamStrength: number;
  weakPoints: string[];
  recommendations: string[];
  typeCoverage: Record<string, boolean>;
  lastUpdated: string;
}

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

const typeAdvantages: Record<string, string[]> = {
  fire: ["grass", "ice", "bug", "steel"],
  water: ["fire", "ground", "rock"],
  grass: ["water", "ground", "rock"],
  electric: ["water", "flying"],
  ice: ["grass", "ground", "flying", "dragon"],
  fighting: ["normal", "ice", "rock", "dark", "steel"],
  poison: ["grass", "fairy"],
  ground: ["fire", "electric", "poison", "rock", "steel"],
  flying: ["grass", "fighting", "bug"],
  psychic: ["fighting", "poison"],
  bug: ["grass", "psychic", "dark"],
  rock: ["fire", "ice", "flying", "bug"],
  ghost: ["psychic", "ghost"],
  dragon: ["dragon"],
  dark: ["psychic", "ghost"],
  steel: ["ice", "rock", "fairy"],
  fairy: ["fighting", "dragon", "dark"],
};

export function useTeamAnalysis() {
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { team } = useTeamStore();

  // Calcular tipos únicos en el equipo
  const getUniqueTypes = () => {
    const teamTypes = new Set<string>();
    team.forEach((p) => {
      p.types?.forEach((t) => {
        if (t.type?.name) teamTypes.add(t.type.name);
      });
    });
    return teamTypes.size;
  };

  // Calcular fuerza del equipo en tiempo real
  const calculateTeamStrength = () => {
    if (team.length === 0) return 0;

    let avgAttack = 0;
    let avgDefense = 0;
    let avgSpeed = 0;

    team.forEach((p) => {
      avgAttack += p.stats?.find(s => s.stat.name === "attack")?.base_stat || 0;
      avgDefense += p.stats?.find(s => s.stat.name === "defense")?.base_stat || 0;
      avgSpeed += p.stats?.find(s => s.stat.name === "speed")?.base_stat || 0;
    });

    avgAttack = Math.round(avgAttack / team.length);
    avgDefense = Math.round(avgDefense / team.length);
    avgSpeed = Math.round(avgSpeed / team.length);

    return Math.min(100, Math.round(
      (avgAttack / 150 * 30) +
      (avgDefense / 150 * 25) +
      (avgSpeed / 150 * 25) +
      (team.length === 6 ? 20 : team.length * 3)
    ));
  };

  const analyzeTeam = async () => {
    if (team.length === 0) {
      setError("Agrega Pokémon a tu equipo primero");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Simular tiempo de procesamiento de IA
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // ANALISIS DEL EQUIPO
      // =================
      
      // 1. Calcular estadísticas promedio
      let avgAttack = 0;
      let avgDefense = 0;
      let avgSpAttack = 0;
      let avgSpDefense = 0;
      let avgSpeed = 0;
      
      team.forEach((p) => {
        const attack = p.stats?.find(s => s.stat.name === "attack")?.base_stat || 0;
        const defense = p.stats?.find(s => s.stat.name === "defense")?.base_stat || 0;
        const spAttack = p.stats?.find(s => s.stat.name === "special-attack")?.base_stat || 0;
        const spDefense = p.stats?.find(s => s.stat.name === "special-defense")?.base_stat || 0;
        const speed = p.stats?.find(s => s.stat.name === "speed")?.base_stat || 0;
        
        avgAttack += attack;
        avgDefense += defense;
        avgSpAttack += spAttack;
        avgSpDefense += spDefense;
        avgSpeed += speed;
      });

      avgAttack = Math.round(avgAttack / team.length);
      avgDefense = Math.round(avgDefense / team.length);
      avgSpAttack = Math.round(avgSpAttack / team.length);
      avgSpDefense = Math.round(avgSpDefense / team.length);
      avgSpeed = Math.round(avgSpeed / team.length);

      // 2. Analizar cobertura de tipos
      const teamTypes = new Set<string>();
      team.forEach((p) => {
        p.types?.forEach((t) => teamTypes.add(t.type?.name));
      });

      const typeCoverage: Record<string, boolean> = {};
      Object.keys(typeAdvantages).forEach((type) => {
        typeCoverage[type] = teamTypes.has(type);
      });

      // 3. Encontrar debilidades y fortalezas
      const weakPoints: string[] = [];
      const recommendations: string[] = [];

      // Verificar balance ofensivo
      const totalAttackPower = avgAttack + avgSpAttack;
      if (totalAttackPower < 100) {
        weakPoints.push("Bajo poder ofensivo");
        recommendations.push("Considera agregar Pokémon con alto ataque especial o físico");
      }

      // Verificar velocidad
      if (avgSpeed < 60) {
        weakPoints.push("Equipo lento");
        recommendations.push("Agrega Pokémon rápidos para iniciar combate");
      }

      // Verificar defensa
      if (avgDefense < 70) {
        weakPoints.push("Defensa limitada");
        recommendations.push("Considera Pokémon con buena defensa física");
      }

      // Verificar tipos
      if (!teamTypes.has("fire") && !teamTypes.has("ice") && !teamTypes.has("dragon")) {
        recommendations.push("No hay coverage contra dragones. Considera un Pokémon de tipo fuego o hielo.");
      }
      
      if (!teamTypes.has("ground") && !teamTypes.has("water")) {
        recommendations.push("Vulnerable a eléctricos. Agrega接地 o agua tipo.");
      }

      // Recomendaciones positivas
      if (avgSpeed > 80) {
        recommendations.push("¡Equipo rápido!Excelente para sweeps ofensivos.");
      }

      if (totalAttackPower > 140) {
        recommendations.push("¡Gran poder ofensivo!Equipo muy potente.");
      }

      // Calcular fortalezas del equipo
      let strengths = 0;
      if (avgAttack > 80) strengths++;
      if (avgSpAttack > 90) strengths++;
      if (avgSpeed > 70) strengths++;

      // 4. Generar resumen
      let summary = `Tu equipo tiene ${team.length} Pokémon. `;
      
      if (strengths >= 2) {
        summary += "Es un equipo ofensivo fuerte. ";
      } else if (avgDefense > avgAttack) {
        summary += "Es un equipo más defensivo. ";
      } else {
        summary += "Tiene un balance mixto. ";
      }
      
      summary += `Estadísticas promedio: Ataque ${avgAttack}, Defensa ${avgDefense}, Velocidad ${avgSpeed}.`;

      // 5. Calcular "fuerza" del equipo (score arbitrario)
      const teamStrength = Math.min(100, Math.round(
        (avgAttack / 150 * 30) +
        (avgDefense / 150 * 25) +
        (avgSpeed / 150 * 25) +
        (team.length === 6 ? 20 : team.length * 3)
      ));

      const result: AnalysisData = {
        summary,
        teamStrength,
        weakPoints,
        recommendations,
        typeCoverage,
        lastUpdated: new Date().toISOString(),
      };

      setAnalysis(result);
    } catch (e) {
      setError("Error al analizar equipo");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    analysis,
    isLoading,
    error,
    analyzeTeam,
    teamSize: team.length,
    getUniqueTypes,
    calculateTeamStrength,
  };
}