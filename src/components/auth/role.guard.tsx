"use client";

import { useMe } from "@/hooks";
import type { UserRole } from "@/types";
import { usePathname, useRouter } from "next/navigation";
import { type ReactNode, useEffect } from "react";
import AccessDenied from "./access-denied";
import AuthLoading from "./auth-loading";

interface IProps {
  children: ReactNode;
  roles: UserRole[];
}

export default function RoleGuard({ children, roles }: IProps) {
  const { data, isPending, isError } = useMe();
  const router = useRouter();
  const pathname = usePathname();
  const user = data?.data;
  const isAuthorized = !!user && roles.includes(user.role);

  useEffect(() => {
    if (isPending) return;
    if (isError || !user?.email) {
      const redirect = pathname
        ? `?redirect=${encodeURIComponent(pathname)}`
        : "";
      router.replace(`/login${redirect}`);
    }
  }, [isPending, isError, user, router, pathname]);

  if (isPending) {
    return <AuthLoading />;
  }
  if (isError || !user?.email) {
    return <AuthLoading label="Redirecting to login" />;
  }
  if (isAuthorized) {
    return <>{children}</>;
  }

  return <AccessDenied />;
}
