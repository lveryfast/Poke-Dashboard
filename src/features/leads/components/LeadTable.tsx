"use client";

import { Edit, Trash2, Eye } from "lucide-react";
import { Lead } from "../types";
import { Table, Th, Td, Thead, Tbody, Tr } from "@/shared/components";
import { formatDate, formatCurrency, cn } from "@/shared/utils";

interface LeadTableProps {
  leads: Lead[];
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
  onView: (lead: Lead) => void;
}

const sourceLabels: Record<Lead["source"], string> = {
  website: "Website",
  referral: "Referral",
  linkedin: "LinkedIn",
  "cold-call": "Cold Call",
  advertisement: "Advertisement",
  event: "Event",
};

const statusLabels: Record<Lead["status"], string> = {
  new: "New",
  contacted: "Contacted",
  qualified: "Qualified",
  proposal: "Proposal",
  won: "Won",
  lost: "Lost",
};

const statusStyles: Record<Lead["status"], string> = {
  new: "bg-blue-100 text-blue-800",
  contacted: "bg-yellow-100 text-yellow-800",
  qualified: "bg-purple-100 text-purple-800",
  proposal: "bg-orange-100 text-orange-800",
  won: "bg-green-100 text-green-800",
  lost: "bg-red-100 text-red-800",
};

export function LeadTable({ leads, onEdit, onDelete, onView }: LeadTableProps) {
  if (leads.length === 0) {
    return null;
  }

  return (
    <Table>
      <Thead>
        <Tr>
          <Th>Name</Th>
          <Th>Company</Th>
          <Th>Source</Th>
          <Th>Budget</Th>
          <Th>Status</Th>
          <Th>Created</Th>
          <Th className="w-[100px]">Actions</Th>
        </Tr>
      </Thead>
      <Tbody>
        {leads.map((lead) => (
          <Tr key={lead.id}>
            <Td>
              <div>
                <div className="font-medium text-zinc-900">{lead.name}</div>
                <div className="text-sm text-zinc-500">{lead.email}</div>
              </div>
            </Td>
            <Td>
              <div className="text-zinc-900">{lead.company}</div>
              <div className="text-sm text-zinc-500">{lead.position}</div>
            </Td>
            <Td>
              <span className="text-sm text-zinc-600">{sourceLabels[lead.source]}</span>
            </Td>
            <Td>
              <span className="font-medium text-zinc-900">
                {formatCurrency(lead.budget)}
              </span>
            </Td>
            <Td>
              <span
                className={cn(
                  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                  statusStyles[lead.status]
                )}
              >
                {statusLabels[lead.status]}
              </span>
            </Td>
            <Td>
              <span className="text-sm text-zinc-600">
                {formatDate(lead.createdAt)}
              </span>
            </Td>
            <Td>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onView(lead)}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="View lead"
                >
                  <Eye className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onEdit(lead)}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="Edit lead"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onDelete(lead)}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
                  aria-label="Delete lead"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </Td>
          </Tr>
        ))}
      </Tbody>
    </Table>
  );
}