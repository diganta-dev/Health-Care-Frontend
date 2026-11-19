import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "./button";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = "Something went wrong",
  message = "Failed to load data from the server. Please check your connection or try again.",
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border border-red-200/80 bg-gradient-to-b from-red-50/40 to-white p-8 text-center shadow-skeuo-sm ${
        className || ""
      }`}
    >
      <div className="mb-4 flex size-14 items-center justify-center rounded-2xl border border-red-200 bg-gradient-to-b from-red-50 to-red-100 text-red-600 shadow-skeuo-sm">
        <AlertCircle className="size-7" />
      </div>
      <h3 className="text-base font-bold text-slate-900">{title}</h3>
      <p className="mt-1 max-w-sm text-xs text-slate-600">{message}</p>
      {onRetry && (
        <div className="mt-4">
          <Button variant="outline" size="sm" onClick={onRetry}>
            <RefreshCw className="mr-1.5 size-3.5" />
            Try Again
          </Button>
        </div>
      )}
    </div>
  );
}
