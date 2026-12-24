"use client";

import { useMe } from "@/hooks";
import { usePathname, useRouter } from "next/navigation";
import { type ReactNode, useEffect } from "react";
import AuthLoading from "./auth-loading";

export default function AuthGuard({ children }: { children: ReactNode }) {
  const { data, isPending, isError } = useMe();
  const router = useRouter();
  const pathname = usePathname();
  const user = data?.data;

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

  return <>{children}</>;
}
