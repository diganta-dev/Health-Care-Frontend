import React from "react";
import { LucideIcon, FolderSearch } from "lucide-react";
import { Button } from "./button";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon: Icon = FolderSearch,
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300/80 bg-gradient-to-b from-slate-50/50 to-white p-8 text-center shadow-skeuo-inset-sm ${
        className || ""
      }`}
    >
      <div className="mb-4 flex size-14 items-center justify-center rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-100/80 text-slate-500 shadow-skeuo-sm">
        <Icon className="size-7" />
      </div>
      <h3 className="text-base font-bold text-slate-900">{title}</h3>
      <p className="mt-1 max-w-sm text-xs text-slate-500">{description}</p>
      {actionLabel && onAction && (
        <div className="mt-4">
          <Button variant="default" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
