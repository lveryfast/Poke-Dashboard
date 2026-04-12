"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal, Input, Select, Textarea, Button } from "@/shared/components";
import { leadSchema, LeadFormData } from "../schemas";
import { Lead } from "../types";

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: LeadFormData) => void;
  lead?: Lead | null;
  isLoading?: boolean;
}

const sourceOptions = [
  { value: "website", label: "Website" },
  { value: "referral", label: "Referral" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "cold-call", label: "Cold Call" },
  { value: "advertisement", label: "Advertisement" },
  { value: "event", label: "Event" },
];

const statusOptions = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "proposal", label: "Proposal" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
];

export function LeadFormModal({
  isOpen,
  onClose,
  onSubmit,
  lead,
  isLoading = false,
}: LeadFormModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      position: "",
      source: "website",
      budget: 0,
      status: "new",
      notes: "",
    },
  });

  useEffect(() => {
    if (lead) {
      reset({
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        company: lead.company,
        position: lead.position,
        source: lead.source,
        budget: lead.budget,
        status: lead.status,
        notes: lead.notes,
      });
    } else {
      reset({
        name: "",
        email: "",
        phone: "",
        company: "",
        position: "",
        source: "website",
        budget: 0,
        status: "new",
        notes: "",
      });
    }
  }, [lead, isOpen, reset]);

  const onFormSubmit = (data: LeadFormData) => {
    onSubmit(data);
    if (!lead) {
      reset();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={lead ? "Edit Lead" : "Create New Lead"}
      size="lg"
    >
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Input
            label="Name"
            id="name"
            {...register("name")}
            error={errors.name?.message}
            placeholder="John Doe"
          />
          <Input
            label="Email"
            id="email"
            type="email"
            {...register("email")}
            error={errors.email?.message}
            placeholder="john@example.com"
          />
          <Input
            label="Phone"
            id="phone"
            {...register("phone")}
            error={errors.phone?.message}
            placeholder="+1 (555) 123-4567"
          />
          <Input
            label="Company"
            id="company"
            {...register("company")}
            error={errors.company?.message}
            placeholder="Acme Inc"
          />
          <Input
            label="Position"
            id="position"
            {...register("position")}
            error={errors.position?.message}
            placeholder="CEO"
          />
          <Select
            label="Source"
            id="source"
            {...register("source")}
            options={sourceOptions}
          />
          <Input
            label="Budget"
            id="budget"
            type="number"
            {...register("budget", { valueAsNumber: true })}
            error={errors.budget?.message}
            placeholder="10000"
          />
          <Select
            label="Status"
            id="status"
            {...register("status")}
            options={statusOptions}
          />
        </div>

        <Textarea
          label="Notes"
          id="notes"
          {...register("notes")}
          placeholder="Additional notes about this lead..."
        />

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Saving..." : lead ? "Update Lead" : "Create Lead"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}