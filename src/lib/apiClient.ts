import { type FetchOptions, ofetch } from "ofetch";
import {
  clearAuthTokens,
  getAccessToken,
  getRefreshToken,
  setAuthTokens,
} from "./auth-token";

export const getApiBaseUrl = (): string => {
  const url = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (url) return url.replace(/\/+$/, "");

  return "https://healthcare-backend-omega-five.vercel.app/api/v1";
};

const baseURL = getApiBaseUrl();

const SKIP_REFRESH_PATHS = [
  "/auth/login",
  "/auth/register",
  "/auth/verify-email",
  "/auth/google",
  "/auth/refresh-token",
  "/auth/forgot-password",
  "/auth/reset-password",
  "/auth/logout",
];

let refreshPromise: Promise<string | null> | null = null;

async function attemptTokenRefresh(): Promise<string | null> {
  if (typeof window === "undefined") return null;

  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const storedRefreshToken = getRefreshToken();
        const res = await ofetch<{
          success: boolean;
          data?: { accessToken?: string; refreshToken?: string };
        }>(`${baseURL}/auth/refresh-token`, {
          method: "POST",
          credentials: "include",
          body: storedRefreshToken
            ? { refreshToken: storedRefreshToken }
            : undefined,
          retry: 0,
        });

        const nextAccessToken = res?.data?.accessToken ?? null;
        const nextRefreshToken = res?.data?.refreshToken ?? null;

        if (nextAccessToken) {
          setAuthTokens({
            accessToken: nextAccessToken,
            refreshToken: nextRefreshToken,
          });
          return nextAccessToken;
        }
        clearAuthTokens();
        return null;
      } catch {
        clearAuthTokens();
        return null;
      } finally {
        refreshPromise = null;
      }
    })();
  }

  return refreshPromise;
}

const rawClient = ofetch.create({
  baseURL,
  credentials: "include",
  retry: 1,
  retryDelay: 400,
  retryStatusCodes: [408, 429, 502, 503, 504],
  onRequest({ options }) {
    const token = getAccessToken();
    if (token) {
      const headers = new Headers(options.headers);
      if (!headers.has("Authorization")) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      options.headers = headers;
    }
  },
});

function shouldSkipRefresh(path: string): boolean {
  return SKIP_REFRESH_PATHS.some((skip) => path.includes(skip));
}

export async function apiClient<T = unknown>(
  request: string,
  options?: FetchOptions<"json">,
): Promise<T> {
  try {
    return (await rawClient<T>(request, options)) as T;
  } catch (error) {
    const status = (error as { status?: number; response?: { status?: number } })
      ?.status ??
      (error as { response?: { status?: number } })?.response?.status;

    if (
      typeof window !== "undefined" &&
      status === 401 &&
      !shouldSkipRefresh(request)
    ) {
      const newAccessToken = await attemptTokenRefresh();
      if (newAccessToken) {
        const retryHeaders = new Headers(options?.headers);
        retryHeaders.set("Authorization", `Bearer ${newAccessToken}`);
        return (await rawClient<T>(request, {
          ...options,
          headers: retryHeaders,
        })) as T;
      }
    }

    throw error;
  }
}

export async function fetchAuthorizedBlob(path: string): Promise<{
  blob: Blob;
  filename: string | null;
}> {
  const buildHeaders = (tokenOverride?: string | null) => {
    const headers = new Headers();
    const token = tokenOverride ?? getAccessToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  };

  let response = await fetch(`${baseURL}${path}`, {
    method: "GET",
    credentials: "include",
    headers: buildHeaders(),
  });

  if (response.status === 401 && typeof window !== "undefined") {
    const newAccessToken = await attemptTokenRefresh();
    if (newAccessToken) {
      response = await fetch(`${baseURL}${path}`, {
        method: "GET",
        credentials: "include",
        headers: buildHeaders(newAccessToken),
      });
    }
  }

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const errorJson = (await response.json()) as { message?: string };
      if (errorJson?.message) {
        message = errorJson.message;
      }
    } catch {
      // Ignore non-JSON error body
    }
    throw new Error(message);
  }

  const disposition = response.headers.get("Content-Disposition") || "";
  const filenameMatch = disposition.match(/filename="?([^";]+)"?/i);
  const blob = await response.blob();

  return {
    blob,
    filename: filenameMatch?.[1] ?? null,
  };
}

export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (!error) return fallback;

  const fetchErr = error as {
    data?: { message?: string };
    message?: string;
  };

  if (typeof fetchErr.data?.message === "string" && fetchErr.data.message.trim()) {
    return fetchErr.data.message.trim();
  }

  if (error instanceof Error && error.message.trim()) {
    return error.message.trim();
  }

  if (typeof fetchErr.message === "string" && fetchErr.message.trim()) {
    return fetchErr.message.trim();
  }

  return fallback;
}

export default apiClient;
