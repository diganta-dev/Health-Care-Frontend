"use client";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { useLogout, useMe } from "@/hooks";
import type { UserRole } from "@/types";
import {
  Activity,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  Stethoscope,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const DASHBOARD_ROUTE: Record<UserRole, { url: string; label: string }> = {
  SUPER_ADMIN: { url: "/admin", label: "Admin Panel" },
  ADMIN: { url: "/admin", label: "Admin Panel" },
  DOCTOR: { url: "/doctor", label: "Doctor Portal" },
  PATIENT: { url: "/dashboard", label: "Patient Portal" },
};

const ROLE_DISPLAY: Record<UserRole, string> = {
  SUPER_ADMIN: "Super Admin",
  ADMIN: "Admin",
  DOCTOR: "Doctor",
  PATIENT: "Patient",
};

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const navLinks = [
    { name: "Home", url: "/" },
    { name: "Doctors", url: "/doctors" },
    { name: "Services", url: "/services" },
    { name: "Departments", url: "/departments" },
    { name: "FAQ", url: "/faq" },
    { name: "About", url: "/about-us" },
    { name: "Contact", url: "/contact" },
  ];

  const mobileOnlyLinks = [{ name: "How It Works", url: "/how-it-works" }];

  const { data: meData, isLoading, isError } = useMe();
  const { mutate: logout, isPending: loggingOut } = useLogout();

  const user = !isError ? meData?.data : undefined;
  const role: UserRole | undefined = user?.role;
  const isAdmin = role === "ADMIN" || role === "SUPER_ADMIN";

  const handleLogout = () => {
    logout(undefined, {
      onSettled: () => {
        toast.add({
          title: "Logged Out",
          description: "You have been signed out safely.",
          type: "success",
        });
        router.push("/login");
        router.refresh();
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
        <nav className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.url;
            return (
              <Link
                key={link.url}
                href={link.url}
                className={`relative whitespace-nowrap rounded-xl px-3 py-2 text-xs xl:text-sm font-semibold transition-all ${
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
        <div className="hidden items-center gap-2.5 lg:flex shrink-0">
          {isLoading && (
            <div className="flex items-center gap-2">
              <Skeleton className="h-8.5 w-28 rounded-lg" />
              <Skeleton className="h-9 w-36 rounded-xl" />
            </div>
          )}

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
              <Link href={DASHBOARD_ROUTE[role].url}>
                <Button
                  variant={isAdmin ? "default" : "outline"}
                  size="sm"
                  className={
                    isAdmin
                      ? "bg-gradient-to-b from-indigo-600 to-indigo-700 border-indigo-700/30 hover:from-indigo-500 hover:to-indigo-600 text-white"
                      : "border-blue-200 bg-blue-50/50 text-blue-700 hover:bg-blue-100/70"
                  }
                >
                  {isAdmin ? (
                    <ShieldCheck className="size-3.5" />
                  ) : (
                    <LayoutDashboard className="size-3.5 text-blue-600" />
                  )}
                  {DASHBOARD_ROUTE[role].label}
                </Button>
              </Link>

              <div className="flex items-center gap-2 rounded-xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50 p-1.5 pr-3 shadow-skeuo-sm">
                {user.imageUrl ? (
                  <img
                    src={user.imageUrl}
                    alt={user.name}
                    className="size-7 rounded-lg object-cover border border-slate-200"
                  />
                ) : (
                  <div className="flex size-7 items-center justify-center rounded-lg bg-gradient-to-b from-blue-600 to-blue-700 text-xs font-bold text-white shadow-skeuo-sm">
                    {user.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                )}
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-slate-900 truncate max-w-[120px]">
                    {user.name}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500 uppercase">
                    {ROLE_DISPLAY[role]}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  title="Sign Out"
                  aria-label="Sign Out"
                  className="ml-1 rounded-lg p-1 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors disabled:opacity-50"
                >
                  <LogOut className="size-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
          className="flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-skeuo-sm lg:hidden"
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
        <div className="border-t border-slate-200/90 bg-white p-4 shadow-skeuo-lg lg:hidden">
          <div className="flex flex-col gap-2">
            {[...navLinks, ...mobileOnlyLinks].map((link) => (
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
              {isLoading ? (
                <Skeleton className="h-10 w-full rounded-xl" />
              ) : !user ? (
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
                      href={DASHBOARD_ROUTE[role].url}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Button variant="default" className="w-full">
                        {isAdmin ? (
                          <ShieldCheck className="size-4" />
                        ) : (
                          <LayoutDashboard className="size-4" />
                        )}
                        Go to {DASHBOARD_ROUTE[role].label}
                      </Button>
                    </Link>
                  )}
                  <Button
                    variant="softDestructive"
                    disabled={loggingOut}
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
