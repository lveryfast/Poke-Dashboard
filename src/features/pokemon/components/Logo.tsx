"use client";

import { useThemeStore } from "../hooks/useThemeStore";

export function Logo() {
  const { theme } = useThemeStore();
  
  return (
    <img
      src={theme === 'dark' ? "/images/logos/Logo-White.png" : "/images/logos/Logo-Black.png"}
      alt="Poke Dashboard"
      className="h-12 w-12 object-contain"
    />
  );
}
