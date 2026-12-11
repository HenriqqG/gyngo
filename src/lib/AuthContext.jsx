import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, useMemo } from "react";
import { api } from "@/api/client";
import { comBase, currentPath } from "@/lib/authReturnTo";

/**
 * The visitor, resolved once per page load and cached in the router's QueryClient:
 * the login gate (src/components/auth/AuthGate.jsx) reads it with
 * `context.queryClient.ensureQueryData(authQuery)`, components with `useAuth()`.
 * Resolves to `{ user, error }`; an anonymous visitor is `{ user: null, error: null }`.
 * The session lives in this browser (see src/api/client.js).
 */
export const authQuery = queryOptions({
  queryKey: ["auth", "me"],
  queryFn: async () => {
    if (!api.auth.hasToken()) return { user: null, error: null };
    try {
      return { user: await api.auth.me(), error: null };
    } catch {
      return { user: null, error: null };
    }
  },
  staleTime: Infinity,
  retry: false,
});

const AuthContext = createContext(null);

/** Client-side session state. Gate user-specific UI on `isLoadingAuth`. */
export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const { data, error, isPending } = useQuery(authQuery);

  const value = useMemo(
    () => ({
      user: data?.user ?? null,
      isAuthenticated: !!data?.user,
      isLoadingAuth: isPending,
      authError: data?.error ?? (error ? { type: "unknown", message: error.message ?? "Failed to load session" } : null),
      refresh: () => queryClient.fetchQuery({ ...authQuery, staleTime: 0 }),
      logout: () => {
        queryClient.setQueryData(authQuery.queryKey, { user: null, error: null });
        api.auth.logout();
        window.location.assign(comBase("/"));
      },
      // Full-page sign-in: /login with the current page as the way back.
      navigateToLogin: () => {
        const volta = currentPath();
        window.location.assign(comBase("/login") + (volta !== "/" ? `?returnTo=${encodeURIComponent(volta)}` : ""));
      },
    }),
    [data, error, isPending, queryClient],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
