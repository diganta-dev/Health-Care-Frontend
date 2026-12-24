"use client";

import { toast } from "@/components/ui/toast";
import { useGoogleOAuth } from "@/hooks";
import { getApiErrorMessage } from "@/lib/apiClient";
import { getSafeRedirectPath } from "@/lib/auth-token";
import type { ApiResponse, User, UserRole } from "@/types";
import { GoogleLogin } from "@react-oauth/google";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

const ROLE_HOME: Record<UserRole, string> = {
  SUPER_ADMIN: "/admin",
  ADMIN: "/admin",
  DOCTOR: "/doctor",
  PATIENT: "/dashboard",
};

export function GoogleLoginButton() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const { mutate: googleLogin, isPending } = useGoogleOAuth();

  const handleGoogleSuccess = (credentialResponse: { credential?: string }) => {
    const { credential } = credentialResponse;
    if (!credential) {
      toast.add({
        title: "Google Login Failed",
        description: "Google did not return a valid sign-in credential.",
        type: "error",
      });
      return;
    }

    googleLogin(
      { idToken: credential },
      {
        onSuccess: () => {
          const cachedUser = queryClient.getQueryData<ApiResponse<User>>([
            "user",
          ])?.data;
          const redirectTo = getSafeRedirectPath(searchParams.get("redirect"));
          const destination =
            redirectTo || (cachedUser?.role ? ROLE_HOME[cachedUser.role] : "/");

          toast.add({
            title: "Google Login Successful",
            description: cachedUser?.name
              ? `Welcome back, ${cachedUser.name}!`
              : "Welcome back!",
            type: "success",
          });
          router.push(destination);
          router.refresh();
        },
        onError: (error) => {
          toast.add({
            title: "Google Login Failed",
            description: getApiErrorMessage(
              error,
              "Unable to sign in with Google. Please try again.",
            ),
            type: "error",
          });
        },
      },
    );
  };

  const handleGoogleError = () => {
    toast.add({
      title: "Google Login Failed",
      description:
        "Google sign-in popup was cancelled or blocked. Check browser popups or Authorized JavaScript Origins in Google Cloud Console.",
      type: "error",
    });
  };

  return (
    <div className="flex flex-col items-center gap-2 w-full">
      <div className={isPending ? "pointer-events-none opacity-60" : ""}>
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={handleGoogleError}
          shape="pill"
          size="large"
          width="280"
          text="continue_with"
        />
      </div>
      {isPending && (
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Loader2 className="size-3.5 animate-spin" />
          <span>Verifying your Google account...</span>
        </div>
      )}
    </div>
  );
}
