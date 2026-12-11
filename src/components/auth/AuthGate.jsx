import { redirect } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { authQuery } from "@/lib/AuthContext";

/**
 * The login gate for the pathless layout route src/routes/_site._authed.jsx, which gates
 * every route under it (their URLs carry no "_authed" segment). beforeLoad reads the
 * visitor from the router context (the QueryClient's cached `authQuery`, shared with
 * useAuth()). Signed out → /login with the way back.
 */
export async function requireSignedIn({ context, location }) {
  const { user } = await context.queryClient.ensureQueryData(authQuery);
  if (user) return { user };
  throw redirect({ to: "/login", search: { returnTo: location.href } });
}

export function AuthGateError({ error }) {
  return <DefaultCatchBoundary error={error} />;
}
