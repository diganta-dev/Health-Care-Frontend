"use client";

import Logo from "@/assets/svg/Logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useLogout, useMe } from "@/hooks";
import { UserRole } from "@/types";
import { useQueryClient } from "@tanstack/react-query";
import {
  Activity,
  Calendar,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Stethoscope,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", url: "/" },
    { name: "Find Doctors", url: "/doctors" },
    { name: "About Us", url: "/about-us" },
  ];

  const dashboardRoute: Record<UserRole, { url: string; label: string }> = {
    SUPER_ADMIN: { url: "/admin", label: "Admin Portal" },
    ADMIN: { url: "/admin", label: "Admin Portal" },
    DOCTOR: { url: "/doctor", label: "Doctor Portal" },
    PATIENT: { url: "/dashboard", label: "Patient Portal" },
  };

  const { data: meData, isLoading } = useMe();
  const { mutate: logout, isPending: loggingOut } = useLogout();
  const queryClient = useQueryClient();

  const user = meData?.data;
  const role: UserRole | undefined = user?.role;

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        toast.add({
          title: "Logged Out",
          description: "You have been signed out safely.",
          type: "success",
        });
        queryClient.removeQueries({ queryKey: ["user"] });
        window.location.href = "/login";
      },
      onError: () => {
        toast.add({
          title: "Logout Error",
          description: "Could not log out. Please try again.",
          type: "error",
        });
      },
    });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md shadow-skeuo-sm">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl border border-blue-500/20 bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-skeuo-btn-primary transition-all group-hover:scale-105">
            <Activity className="size-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-black tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors">
              PH HealthCare
            </span>
            <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
              Clinical Telehealth
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.url;
            return (
              <Link
                key={link.url}
                href={link.url}
                className={`relative rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-slate-100/90 text-blue-700 shadow-skeuo-inset-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          {!isLoading && !user && (
            <div className="flex items-center gap-2">
              <Link href="/apply">
                <Button variant="outline" size="sm">
                  <Stethoscope className="size-3.5 text-teal-600" />
                  Join as Doctor
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="default" size="sm">
                  Sign In
                </Button>
              </Link>
            </div>
          )}

          {!isLoading && user && role && (
            <div className="flex items-center gap-3">
              <Link href={dashboardRoute[role].url}>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-blue-200 bg-blue-50/50 text-blue-700 hover:bg-blue-100/70"
                >
                  <LayoutDashboard className="size-3.5 text-blue-600" />
                  {dashboardRoute[role].label}
                </Button>
              </Link>

              <div className="flex items-center gap-2 rounded-xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50 p-1.5 pr-3 shadow-skeuo-sm">
                <div className="flex size-7 items-center justify-center rounded-lg bg-gradient-to-b from-blue-600 to-blue-700 text-xs font-bold text-white shadow-skeuo-sm">
                  {user.name?.charAt(0).toUpperCase() || "U"}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-slate-900 truncate max-w-[120px]">
                    {user.name}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500 uppercase">
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  disabled={loggingOut}
                  title="Sign Out"
                  className="ml-1 rounded-lg p-1 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                >
                  <LogOut className="size-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-skeuo-sm md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="size-5" />
          ) : (
            <Menu className="size-5" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200/90 bg-white p-4 shadow-skeuo-lg md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.url}
                href={link.url}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  pathname === link.url
                    ? "bg-blue-50 text-blue-700 shadow-skeuo-inset-sm"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="mt-3 pt-3 border-t border-slate-200">
              {!user ? (
                <div className="flex flex-col gap-2">
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="default" className="w-full">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/apply" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full">
                      <Stethoscope className="size-4 text-teal-600" />
                      Join as Doctor
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  {role && (
                    <Link
                      href={dashboardRoute[role].url}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Button variant="default" className="w-full">
                        <LayoutDashboard className="size-4" />
                        Go to {dashboardRoute[role].label}
                      </Button>
                    </Link>
                  )}
                  <Button
                    variant="softDestructive"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="w-full"
                  >
                    <LogOut className="size-4" />
                    Sign Out ({user.name})
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
