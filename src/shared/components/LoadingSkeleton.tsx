"use client";

import { Loader2 } from "lucide-react";

export function LoadingSkeleton({ className }: { className?: string }) {
  return (
    <div className={`animate-pulse space-y-4 ${className}`}>
      <div className="h-4 w-full rounded bg-zinc-200" />
      <div className="h-4 w-5/6 rounded bg-zinc-200" />
      <div className="h-4 w-4/6 rounded bg-zinc-200" />
    </div>
  );
}

export function LoadingSpinner({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: "h-4 w-4",
    md: "h-8 w-8",
    lg: "h-12 w-12",
  };

  return (
    <div className="flex items-center justify-center">
      <Loader2 className={`${sizes[size]} animate-spin text-blue-600`} />
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="w-full space-y-2">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="h-12 w-full rounded bg-zinc-200 animate-pulse" />
      ))}
    </div>
  );
}