"use client";

import { AlertTriangle } from "lucide-react";
import { Modal } from "./Modal";
import { Button } from "./Button";

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "danger" | "warning";
  loading?: boolean;
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "danger",
  loading = false,
}: ConfirmDialogProps) {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="flex flex-col items-center text-center">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-full ${
            variant === "danger" ? "bg-red-100" : "bg-yellow-100"
          }`}
        >
          <AlertTriangle
            className={`h-6 w-6 ${
              variant === "danger" ? "text-red-600" : "text-yellow-600"
            }`}
          />
        </div>
        <p className="mt-4 text-sm text-zinc-600">{message}</p>
      </div>
      <div className="mt-6 flex gap-3">
        <Button variant="outline" onClick={onClose} disabled={loading} className="flex-1">
          {cancelLabel}
        </Button>
        <Button
          variant={variant === "danger" ? "danger" : "secondary"}
          onClick={handleConfirm}
          disabled={loading}
          className="flex-1"
        >
          {loading ? "Loading..." : confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}