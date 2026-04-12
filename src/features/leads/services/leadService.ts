import { Lead, LeadFilters, PaginatedResponse, LeadFormData } from "../types";
import { mockLeads, getLeadStats } from "@/mocks/data";

let leads = [...mockLeads];

function filterLeads(leads: Lead[], filters: LeadFilters): Lead[] {
  return leads.filter((lead) => {
    if (filters.search) {
      const search = filters.search.toLowerCase();
      const matchSearch =
        lead.name.toLowerCase().includes(search) ||
        lead.email.toLowerCase().includes(search) ||
        lead.company.toLowerCase().includes(search);
      if (!matchSearch) return false;
    }

    if (filters.source && lead.source !== filters.source) {
      return false;
    }

    if (filters.status && lead.status !== filters.status) {
      return false;
    }

    if (filters.dateFrom) {
      const from = new Date(filters.dateFrom);
      const created = new Date(lead.createdAt);
      if (created < from) return false;
    }

    if (filters.dateTo) {
      const to = new Date(filters.dateTo);
      const created = new Date(lead.createdAt);
      if (created > to) return false;
    }

    return true;
  });
}

function sortLeads(leads: Lead[], sortBy: "newest" | "oldest" | "name" | "budget" = "newest"): Lead[] {
  return [...leads].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case "oldest":
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case "name":
        return a.name.localeCompare(b.name);
      case "budget":
        return b.budget - a.budget;
      default:
        return 0;
    }
  });
}

export async function fetchLeads(
  page: number = 1,
  pageSize: number = 10,
  filters: LeadFilters = { search: "", source: "", dateFrom: "", dateTo: "", status: "" },
  sortBy: "newest" | "oldest" | "name" | "budget" = "newest"
): Promise<PaginatedResponse<Lead>> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  let filtered = filterLeads(leads, filters);
  filtered = sortLeads(filtered, sortBy);

  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const data = filtered.slice(start, start + pageSize);

  return { data, total, page, pageSize, totalPages };
}

export async function fetchLead(id: string): Promise<Lead | null> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return leads.find((lead) => lead.id === id) || null;
}

export async function createLead(data: LeadFormData): Promise<Lead> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const now = new Date().toISOString();
  const lead: Lead = {
    id: `lead-${Date.now()}`,
    ...data,
    notes: data.notes || "",
    createdAt: now,
    updatedAt: now,
  };

  leads = [lead, ...leads];
  return lead;
}

export async function updateLead(id: string, data: Partial<LeadFormData>): Promise<Lead> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const index = leads.findIndex((lead) => lead.id === id);
  if (index === -1) throw new Error("Lead not found");

  const updated = {
    ...leads[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };

  leads[index] = updated;
  return updated;
}

export async function deleteLead(id: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  leads = leads.filter((lead) => lead.id !== id);
}

export async function getStats() {
  return getLeadStats();
}