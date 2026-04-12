import { z } from "zod";

export const leadSourceEnum = z.enum([
  "website",
  "referral",
  "linkedin",
  "cold-call",
  "advertisement",
  "event",
]);

export const leadStatusEnum = z.enum([
  "new",
  "contacted",
  "qualified",
  "proposal",
  "won",
  "lost",
]);

export const leadSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone must be at least 10 digits"),
  company: z.string().min(1, "Company is required"),
  position: z.string().min(1, "Position is required"),
  source: leadSourceEnum,
  budget: z.number().min(0, "Budget must be positive"),
  status: leadStatusEnum,
  notes: z.string().optional(),
});

export const leadFiltersSchema = z.object({
  search: z.string().optional(),
  source: leadSourceEnum.optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  status: leadStatusEnum.optional(),
});

export type LeadFormData = z.infer<typeof leadSchema>;
export type LeadFiltersFormData = z.infer<typeof leadFiltersSchema>;