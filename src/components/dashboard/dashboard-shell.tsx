"use client";

import React, { ReactNode } from "react";
import Link from "next/link";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { DashboardSidebar } from "./dashboard-sidebar";
import { UserRole } from "@/types";
import { useMe } from "@/hooks";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Bell,
  ChevronRight,
  Home,
  ShieldCheck,
  Stethoscope,
  User,
} from "lucide-react";

export default function DashboardShell({
  children,
  userRole,
}: {
  children: ReactNode;
  userRole: UserRole;
}) {
  const { data: meData } = useMe();
  const user = meData?.data;

  const roleBadgeVariant: Record<
    UserRole,
    { label: string; variant: "default" | "secondary" | "success" }
  > = {
    SUPER_ADMIN: { label: "Super Admin", variant: "default" },
    ADMIN: { label: "Admin Portal", variant: "default" },
    DOCTOR: { label: "Licensed Physician", variant: "secondary" },
    PATIENT: { label: "Verified Patient", variant: "success" },
  };

  return (
    <SidebarProvider>
      <DashboardSidebar role={userRole} />
      <SidebarInset className="bg-gradient-to-b from-slate-50 via-slate-50/70 to-slate-100/50 min-h-screen">
        {/* Top Tactile Dashboard Bar */}
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-slate-200/90 bg-white/90 px-4 sm:px-6 backdrop-blur-md shadow-skeuo-sm">
          <div className="flex items-center gap-3">
            <SidebarTrigger className="flex size-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-skeuo-sm hover:bg-slate-50" />

            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Link
                href="/"
                className="hover:text-blue-600 transition-colors flex items-center gap-1"
              >
                <Home className="size-3.5" />
                <span>Home</span>
              </Link>
              <ChevronRight className="size-3 text-slate-400" />
              <span className="text-slate-900 font-bold capitalize">
                {userRole.toLowerCase().replace("_", " ")} Workspace
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge
              variant={roleBadgeVariant[userRole].variant}
              className="hidden sm:inline-flex text-[11px]"
            >
              <ShieldCheck className="size-3" />
              {roleBadgeVariant[userRole].label}
            </Badge>

            <Link
              href="/"
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              Visit Site &rarr;
            </Link>
          </div>
        </header>

        {/* Dashboard Main Viewport */}
        <main className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
