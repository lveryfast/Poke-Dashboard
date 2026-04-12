import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchLeads, fetchLead, createLead, updateLead, deleteLead, getStats } from "../services/leadService";
import { LeadFilters, LeadFormData } from "../types";

export const LEAD_QUERY_KEY = "leads";

export function useLeads(
  page: number = 1,
  pageSize: number = 10,
  filters: LeadFilters = { search: "", source: "", dateFrom: "", dateTo: "", status: "" },
  sortBy: "newest" | "oldest" | "name" | "budget" = "newest"
) {
  return useQuery({
    queryKey: [LEAD_QUERY_KEY, page, pageSize, filters, sortBy],
    queryFn: () => fetchLeads(page, pageSize, filters, sortBy),
  });
}

export function useLead(id: string) {
  return useQuery({
    queryKey: [LEAD_QUERY_KEY, id],
    queryFn: () => fetchLead(id),
    enabled: !!id,
  });
}

export function useCreateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: LeadFormData) => createLead(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [LEAD_QUERY_KEY] });
    },
  });
}

export function useUpdateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<LeadFormData> }) =>
      updateLead(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: [LEAD_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [LEAD_QUERY_KEY, id] });
    },
  });
}

export function useDeleteLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteLead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [LEAD_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: ["lead-stats"] });
    },
  });
}

export function useLeadStats() {
  return useQuery({
    queryKey: ["lead-stats"],
    queryFn: getStats,
  });
}