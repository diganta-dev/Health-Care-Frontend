"use client";

import { Button } from "@/components/ui/button";
import { useMe } from "@/hooks";
import type { UserRole } from "@/types";
import { Home, LayoutDashboard, ShieldAlert } from "lucide-react";
import Link from "next/link";

const ROLE_PORTAL: Record<UserRole, { url: string; label: string }> = {
  SUPER_ADMIN: { url: "/admin", label: "Go to Admin Panel" },
  ADMIN: { url: "/admin", label: "Go to Admin Panel" },
  DOCTOR: { url: "/doctor", label: "Go to Doctor Portal" },
  PATIENT: { url: "/dashboard", label: "Go to Patient Portal" },
};

export default function AccessDenied() {
  const { data } = useMe();
  const role = data?.data?.role;
  const portal = role ? ROLE_PORTAL[role] : null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md rounded-3xl border border-red-200/90 bg-white p-8 text-center shadow-skeuo-md space-y-5">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-red-200 bg-red-50 text-red-600 shadow-skeuo-sm">
          <ShieldAlert className="size-8" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            Access Denied
          </h1>
          <p className="text-sm text-slate-600">
            You do not have permission to access this workspace.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-2.5 pt-2">
          {portal && (
            <Link href={portal.url}>
              <Button variant="default" className="w-full sm:w-auto">
                <LayoutDashboard className="size-4" />
                {portal.label}
              </Button>
            </Link>
          )}
          <Link href="/">
            <Button variant="outline" className="w-full sm:w-auto">
              <Home className="size-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
