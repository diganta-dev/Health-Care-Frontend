import React from "react";
import { cn } from "cn";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  variant?: "blue" | "teal" | "amber" | "emerald" | "purple";
  trend?: {
    value: string;
    isPositive?: boolean;
  };
  className?: string;
}

export function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  variant = "blue",
  trend,
  className,
}: StatsCardProps) {
  const variantStyles = {
    blue: {
      iconBg:
        "bg-gradient-to-b from-blue-500 to-blue-700 text-white shadow-skeuo-sm border border-blue-400/30",
      accentBar: "bg-gradient-to-r from-blue-600 to-blue-400",
      lightBadge: "bg-blue-50 text-blue-700 border-blue-200/80",
    },
    teal: {
      iconBg:
        "bg-gradient-to-b from-teal-500 to-teal-700 text-white shadow-skeuo-sm border border-teal-400/30",
      accentBar: "bg-gradient-to-r from-teal-600 to-teal-400",
      lightBadge: "bg-teal-50 text-teal-700 border-teal-200/80",
    },
    amber: {
      iconBg:
        "bg-gradient-to-b from-amber-500 to-amber-600 text-white shadow-skeuo-sm border border-amber-400/30",
      accentBar: "bg-gradient-to-r from-amber-500 to-amber-300",
      lightBadge: "bg-amber-50 text-amber-800 border-amber-200/80",
    },
    emerald: {
      iconBg:
        "bg-gradient-to-b from-emerald-500 to-emerald-700 text-white shadow-skeuo-sm border border-emerald-400/30",
      accentBar: "bg-gradient-to-r from-emerald-600 to-emerald-400",
      lightBadge: "bg-emerald-50 text-emerald-800 border-emerald-200/80",
    },
    purple: {
      iconBg:
        "bg-gradient-to-b from-indigo-500 to-indigo-700 text-white shadow-skeuo-sm border border-indigo-400/30",
      accentBar: "bg-gradient-to-r from-indigo-600 to-indigo-400",
      lightBadge: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
    },
  }[variant];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-5 shadow-skeuo transition-all hover:-translate-y-0.5 hover:shadow-skeuo-md",
        className,
      )}
    >
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-1",
          variantStyles.accentBar,
        )}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
            {title}
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
              {value}
            </span>
            {trend && (
              <span
                className={cn(
                  "rounded-full border px-1.5 py-0.2 text-[10px] font-bold shadow-skeuo-inset-sm",
                  trend.isPositive
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-red-200 bg-red-50 text-red-700",
                )}
              >
                {trend.value}
              </span>
            )}
          </div>
          {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
        </div>

        <div
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-xl",
            variantStyles.iconBg,
          )}
        >
          <Icon className="size-5" />
        </div>
      </div>
    </div>
  );
}
