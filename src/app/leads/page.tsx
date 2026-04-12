"use client";

import { useState } from "react";
import { Plus, BarChart3 } from "lucide-react";
import { Button, TableSkeleton, EmptyState, ErrorState, Pagination, ConfirmDialog } from "@/shared/components";
import { LeadFiltersComponent, LeadTable, LeadFormModal } from "@/features/leads/components";
import { useLeads, useCreateLead, useUpdateLead, useDeleteLead } from "@/features/leads/hooks/useLeads";
import { Lead, LeadFilters, LeadFormData, LeadSource } from "@/features/leads/types";

const defaultFilters: LeadFilters = {
  search: "",
  source: "" as LeadSource,
  dateFrom: "",
  dateTo: "",
  status: "" as Lead["status"],
};

export default function LeadsPage() {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<LeadFilters>(defaultFilters);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editLead, setEditLead] = useState<Lead | null>(null);
  const [deleteLead, setDeleteLead] = useState<Lead | null>(null);
  const [viewLead, setViewLead] = useState<Lead | null>(null);

  const pageSize = 10;

  const { data, isLoading, isError, refetch } = useLeads(page, pageSize, filters);
  const createLead = useCreateLead();
  const updateLead = useUpdateLead();
  const deleteLeadMutation = useDeleteLead();

  const handleCreate = (formData: LeadFormData) => {
    createLead.mutate(formData, {
      onSuccess: () => setCreateModalOpen(false),
    });
  };

  const handleEdit = (formData: LeadFormData) => {
    if (!editLead) return;
    updateLead.mutate(
      { id: editLead.id, data: formData },
      { onSuccess: () => setEditLead(null) }
    );
  };

  const handleDelete = () => {
    if (!deleteLead) return;
    deleteLeadMutation.mutate(deleteLead.id, {
      onSuccess: () => setDeleteLead(null),
    });
  };

  if (isError) {
    return (
      <div className="min-h-screen bg-zinc-50 p-8">
        <div className="mx-auto max-w-7xl">
          <ErrorState
            title="Failed to load leads"
            message="There was an error loading the leads. Please try again."
            onRetry={refetch}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-zinc-900">Leads</h1>
              <p className="mt-1 text-sm text-zinc-500">
                Manage your leads and track conversions
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => (window.location.href = "/")}
              >
                <BarChart3 className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
              <Button onClick={() => setCreateModalOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Lead
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6">
          <LeadFiltersComponent
            filters={filters}
            onFiltersChange={(newFilters) => {
              setFilters(newFilters);
              setPage(1);
            }}
          />
        </div>

        <div className="rounded-xl bg-white shadow-sm border border-zinc-200">
          {isLoading ? (
            <div className="p-6">
              <TableSkeleton rows={5} />
            </div>
          ) : data?.data.length === 0 ? (
            <EmptyState
              title="No leads found"
              description="Get started by creating your first lead."
              action={{
                label: "Add Lead",
                onClick: () => setCreateModalOpen(true),
              }}
            />
          ) : (
            <>
              <LeadTable
                leads={data?.data || []}
                onEdit={setEditLead}
                onDelete={setDeleteLead}
                onView={setViewLead}
              />
              {data && (
                <Pagination
                  page={page}
                  pageSize={pageSize}
                  total={data.total}
                  totalPages={data.totalPages}
                  onPageChange={setPage}
                />
              )}
            </>
          )}
        </div>
      </main>

      <LeadFormModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSubmit={handleCreate}
        isLoading={createLead.isPending}
      />

      <LeadFormModal
        isOpen={!!editLead}
        onClose={() => setEditLead(null)}
        onSubmit={handleEdit}
        lead={editLead}
        isLoading={updateLead.isPending}
      />

      <LeadFormModal
        isOpen={!!viewLead}
        onClose={() => setViewLead(null)}
        onSubmit={() => {}}
        lead={viewLead}
      />

      <ConfirmDialog
        isOpen={!!deleteLead}
        onClose={() => setDeleteLead(null)}
        onConfirm={handleDelete}
        title="Delete Lead"
        message={`Are you sure you want to delete ${deleteLead?.name}? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleteLeadMutation.isPending}
      />
    </div>
  );
}