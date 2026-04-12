"use client";

import { useState } from "react";
import { AISummaryData } from "../components/AISummaryCard";

const typeNamesEs: Record<string, string> = {
  normal: "normal",
  fire: "fuego",
  water: "agua",
  electric: "eléctrico",
  grass: "planta",
  ice: "hielo",
  fighting: "lucha",
  poison: "veneno",
  ground: "tierra",
  flying: "volador",
  psychic: "psíquico",
  bug: "bicho",
  rock: "roca",
  ghost: "fantasma",
  dragon: "dragón",
  dark: "siniestro",
  steel: "acero",
  fairy: "hada",
};

export function useAISummary() {
  const [summary, setSummary] = useState<AISummaryData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateSummary = async () => {
    setIsLoading(true);
    setError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");
      if (!res.ok) throw new Error("Error al obtener datos");
      
      const data = await res.json();
      
      const promises = data.results.slice(0, 100).map(async (p: any) => {
        const detailRes = await fetch(p.url);
        return detailRes.json();
      });
      
      const pokemonDetails = await Promise.all(promises);
      
      const typeCount: Record<string, number> = {};
      let totalHp = 0;
      let totalAttack = 0;
      let totalDefense = 0;
      
      pokemonDetails.forEach((p: any) => {
        p.types.forEach((t: any) => {
          typeCount[t.type.name] = (typeCount[t.type.name] || 0) + 1;
        });
        
        const hpStat = p.stats.find((s: any) => s.stat.name === "hp");
        const attStat = p.stats.find((s: any) => s.stat.name === "attack");
        const defStat = p.stats.find((s: any) => s.stat.name === "defense");
        
        totalHp += hpStat?.base_stat || 0;
        totalAttack += attStat?.base_stat || 0;
        totalDefense += defStat?.base_stat || 0;
      });
      
      const dominantType = Object.entries(typeCount).reduce((a, b) => b[1] > a[1] ? b : a)[0];
      const count = pokemonDetails.length;
      
      const avgStats = {
        hp: Math.round(totalHp / count),
        attack: Math.round(totalAttack / count),
        defense: Math.round(totalDefense / count),
      };
      
      const recommendations: string[] = [];
      
      if (avgStats.attack < 70) {
        recommendations.push("Considera agregar Pokémon con alto ataque para equilibrar tu equipo.");
      }
      
      if (avgStats.defense < 65) {
        recommendations.push("Tu defensa promedio es baja. Añade Pokémon defensivos.");
      }
      
      if (typeCount.normal > 30) {
        recommendations.push("Hay muchos Pokémon normal. Prueba otros tipos para variedad.");
      }
      
      if (typeCount.water < 10 && typeCount.fire < 10) {
        recommendations.push("Agrega algunos Pokémon de tipo fuego o agua para equilibrar.");
      }
      
      recommendations.push("Diversifica los tipos de tu equipo para mayores ventajas.");
      
      const summaryData: AISummaryData = {
        executiveSummary: `Tienes ${count} Pokémon en tu colección. El tipo ${typeNamesEs[dominantType] || dominantType} es el más común (${typeCount[dominantType]} Pokémon). Tus estadísticas promedio son: PS ${avgStats.hp}, Ataque ${avgStats.attack}, Defensa ${avgStats.defense}.`,
        dominantType: typeNamesEs[dominantType] || dominantType,
        avgStats,
        recommendations,
        lastUpdated: new Date().toISOString(),
      };
      
      setSummary(summaryData);
    } catch (e) {
      setError("Error al generar análisis. Intenta de nuevo.");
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