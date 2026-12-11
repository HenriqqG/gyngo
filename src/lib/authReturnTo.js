// Post-auth destination, shared by the auth pages.
// Keep the check in one place — it is security-sensitive.
//
// Reads ?returnTo=. A same-origin check alone is not enough: a value like
// "/.//evil.com" or "/\\evil.com" parses same-origin but normalizes to a
// protocol-relative "//evil.com" when assigned to location.href, so the
// resolved path must start with exactly one "/" and contain no backslash.
//
// Paths here are router paths: without the site's base path (the app may be
// served under /<repository>/ on GitHub Pages). `comBase` adds it back for a
// full-page navigation.
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, "");

export function comBase(path) {
  return BASE + path;
}

function semBase(pathname) {
  return BASE && (pathname === BASE || pathname.startsWith(BASE + "/")) ? pathname.slice(BASE.length) || "/" : pathname;
}

// An auth page is never a destination: it would just loop.
const AUTH_PAGES = new Set(["/login", "/register", "/forgot-password"]);

export function safeReturnTo(search) {
  if (typeof window === "undefined") return "/";
  const params = new URLSearchParams(search ?? window.location.search);
  return sanitizeReturnTo(params.get("returnTo"));
}

export function sanitizeReturnTo(raw) {
  if (!raw || typeof window === "undefined") return "/";
  try {
    const url = new URL(raw, window.location.origin);
    if (url.origin !== window.location.origin) return "/";
    // Bootstrap params must never ride through a login round-trip and get
    // persisted into the fresh session. App-flow params (e.g. the consent ctx) stay.
    for (const p of ["returnTo"]) {
      url.searchParams.delete(p);
    }
    if (AUTH_PAGES.has(semBase(url.pathname).replace(/\/+$/, "") || "/")) return "/";
    const path = semBase(url.pathname) + url.search;
    if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return "/";
    return path;
  } catch {
    return "/";
  }
}

// The current page as a returnTo value: same rules as any other destination, so
// an auth page or a bootstrap param never becomes the way back.
export function currentPath() {
  if (typeof window === "undefined") return "/";
  return sanitizeReturnTo(window.location.pathname + window.location.search);
}

// `search` for a <Link> to an auth page that should come back to `returnTo`.
export function returnToSearch(returnTo) {
  return returnTo && returnTo !== "/" ? { returnTo } : {};
}
