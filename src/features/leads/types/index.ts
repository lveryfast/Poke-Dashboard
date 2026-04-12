export type LeadSource = "website" | "referral" | "linkedin" | "cold-call" | "advertisement" | "event";

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  source: LeadSource;
  budget: number;
  status: "new" | "contacted" | "qualified" | "proposal" | "won" | "lost";
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface LeadFilters {
  search: string;
  source: LeadSource | "";
  dateFrom: string;
  dateTo: string;
  status: Lead["status"] | "";
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface LeadStats {
  total: number;
  bySource: Record<LeadSource, number>;
  averageBudget: number;
  last7Days: number;
}

export type LeadFormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  source: LeadSource;
  budget: number;
  status: "new" | "contacted" | "qualified" | "proposal" | "won" | "lost";
  notes?: string;
};