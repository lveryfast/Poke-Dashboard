"use client";

import { Search, FilterX } from "lucide-react";
import { Input, Select, Button } from "@/shared/components";
import { LeadFilters, LeadSource } from "../types";
import { useState, useEffect } from "react";

interface LeadFiltersProps {
  filters: LeadFilters;
  onFiltersChange: (filters: LeadFilters) => void;
}

const sourceOptions = [
  { value: "", label: "All Sources" },
  { value: "website", label: "Website" },
  { value: "referral", label: "Referral" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "cold-call", label: "Cold Call" },
  { value: "advertisement", label: "Advertisement" },
  { value: "event", label: "Event" },
];

const statusOptions = [
  { value: "", label: "All Statuses" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "proposal", label: "Proposal" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
];

export function LeadFiltersComponent({ filters, onFiltersChange }: LeadFiltersProps) {
  const [localSearch, setLocalSearch] = useState(filters.search);

  useEffect(() => {
    const timer = setTimeout(() => {
      onFiltersChange({ ...filters, search: localSearch });
    }, 300);
    return () => clearTimeout(timer);
  }, [localSearch]);

  const handleReset = () => {
    setLocalSearch("");
    onFiltersChange({
      search: "",
      source: "",
      dateFrom: "",
      dateTo: "",
      status: "",
    });
  };

  const hasFilters =
    filters.search ||
    filters.source ||
    filters.dateFrom ||
    filters.dateTo ||
    filters.status;

  return (
    <div className="flex flex-wrap items-end gap-4 rounded-xl bg-white p-4 shadow-sm border border-zinc-200">
      <div className="min-w-[200px] flex-1">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <Input
            type="text"
            placeholder="Search leads..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="min-w-[150px]">
        <Select
          value={filters.source}
          onChange={(e) => onFiltersChange({ ...filters, source: e.target.value as LeadSource | "" })}
          options={sourceOptions}
        />
      </div>

      <div className="min-w-[150px]">
        <Select
          value={filters.status}
          onChange={(e) => onFiltersChange({ ...filters, status: e.target.value as LeadFilters["status"] })}
          options={statusOptions}
        />
      </div>

      <div className="min-w-[140px]">
        <Input
          type="date"
          value={filters.dateFrom}
          onChange={(e) => onFiltersChange({ ...filters, dateFrom: e.target.value })}
          placeholder="From"
        />
      </div>

      <div className="min-w-[140px]">
        <Input
          type="date"
          value={filters.dateTo}
          onChange={(e) => onFiltersChange({ ...filters, dateTo: e.target.value })}
          placeholder="To"
        />
      </div>

      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={handleReset}>
          <FilterX className="h-4 w-4 mr-1" />
          Clear
        </Button>
      )}
    </div>
  );
}