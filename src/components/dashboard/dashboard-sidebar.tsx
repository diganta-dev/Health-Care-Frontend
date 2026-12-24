"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { toast } from "@/components/ui/toast";
import { useLogout, useMe } from "@/hooks";
import { adminRoutes, doctorRoutes, patientRoutes } from "@/routes";
import type { UserRole } from "@/types";
import {
  Activity,
  Calendar,
  CalendarCheck,
  Clock,
  Compass,
  CreditCard,
  FileCheck2,
  LayoutDashboard,
  LogOut,
  Stethoscope,
  UserCog,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const sideBarRoutes: Record<UserRole, typeof adminRoutes> = {
  SUPER_ADMIN: adminRoutes,
  ADMIN: adminRoutes,
  DOCTOR: doctorRoutes,
  PATIENT: patientRoutes,
};

const getRouteIcon = (url: string) => {
  if (url === "/admin" || url === "/doctor" || url === "/dashboard") {
    return LayoutDashboard;
  }
  if (url.includes("approve-doctor")) return FileCheck2;
  if (url.includes("schedules")) return Calendar;
  if (url.includes("my-appointments")) return Clock;
  if (url.includes("appointments")) return CalendarCheck;
  if (url.includes("payments")) return CreditCard;
  if (url.includes("profile")) return UserCog;
  if (url.includes("doctors")) return Stethoscope;
  return Compass;
};

export function DashboardSidebar({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const router = useRouter();

  const { data: meData } = useMe();
  const { mutate: logout, isPending: loggingOut } = useLogout();

  const user = meData?.data;
  const effectiveRole: UserRole = user?.role ?? role;
  const routes = sideBarRoutes[effectiveRole] || [];

  const handleLogout = () => {
    logout(undefined, {
      onSettled: () => {
        toast.add({
          title: "Logged Out",
          description: "Signed out successfully.",
          type: "success",
        });
        router.push("/login");
        router.refresh();
      },
    });
  };

  const roleLabel: Record<UserRole, string> = {
    SUPER_ADMIN: "Super Admin",
    ADMIN: "Administrator",
    DOCTOR: "Physician",
    PATIENT: "Patient Portal",
  };

  return (
    <Sidebar className="border-r border-slate-200/90 bg-white">
      {/* Brand Header */}
      <SidebarHeader className="border-b border-slate-100 p-4">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex size-10 items-center justify-center rounded-xl border border-blue-500/20 bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-skeuo-btn-primary transition-transform group-hover:scale-105">
            <Activity className="size-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black text-slate-900 group-hover:text-blue-700 transition-colors">
              PH HealthCare
            </span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              {roleLabel[effectiveRole]}
            </span>
          </div>
        </Link>
      </SidebarHeader>

      {/* Navigation Groups */}
      <SidebarContent className="px-3 py-4 space-y-4">
        {routes.map((group) => (
          <SidebarGroup key={group.title} className="p-0">
            <SidebarGroupLabel className="px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              {group.title}
            </SidebarGroupLabel>
            <SidebarGroupContent className="mt-1">
              <SidebarMenu className="gap-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.url;
                  const Icon = getRouteIcon(item.url);

                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        render={<Link href={item.url} />}
                        isActive={isActive}
                        className={`h-10 rounded-xl px-3 text-xs font-semibold transition-all ${
                          isActive
                            ? "border border-blue-200/80 bg-gradient-to-b from-blue-50 to-blue-100/60 text-blue-800 shadow-skeuo-inset-sm font-bold"
                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                      >
                        <Icon
                          className={`size-4 ${isActive ? "text-blue-600" : "text-slate-400"}`}
                        />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      {/* User Profile Footer */}
      <SidebarFooter className="border-t border-slate-100 p-3">
        <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50 p-2.5 shadow-skeuo-sm">
          <div className="flex items-center gap-2.5 min-w-0">
            {user?.imageUrl ? (
              <img
                src={user.imageUrl}
                alt={user.name}
                className="size-8 shrink-0 rounded-lg object-cover border border-slate-200"
              />
            ) : (
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-b from-blue-600 to-blue-700 text-xs font-bold text-white shadow-skeuo-sm">
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </div>
            )}
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-slate-900 truncate">
                {user?.name || "User"}
              </span>
              <span className="text-[10px] text-slate-500 font-medium truncate">
                {user?.email || ""}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            title="Log Out"
            aria-label="Log Out"
            className="flex size-7 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors disabled:opacity-50"
          >
            <LogOut className="size-3.5" />
          </button>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
