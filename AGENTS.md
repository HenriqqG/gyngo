# AGENTS.md

## Project Context

Gyngô is a static, client-rendered React 19 app (plain JavaScript) built with TanStack Start in
SPA mode and Tailwind. There is no server and no external backend. See `README.md`.

## Key Files

- `src/routes/__root.jsx`: the HTML document and the providers. There is no `index.html`.
- `src/routes/*.jsx`: one page per file. `src/routeTree.gen.ts` is generated on every dev/build
  run — never edit or commit it.
- `src/api/client.js`: the data layer (`api.entities.<Entity>`, `api.auth`, `api.arquivos`),
  backed by `src/data/seed.json` and the browser's `localStorage`.
- `src/lib/data.js`: `useCollection` / `useRecord` hooks the pages read data with.
- `src/lib/AuthContext.jsx`: client-side session (`useAuth()`); `src/components/auth/AuthGate.jsx`
  gates the routes under `src/routes/_site._authed.jsx`.
- `src/lib/authReturnTo.js`: post-login destination. Paths are router paths (without the site's
  base path); use `comBase()` for a full-page navigation.
- `vite.config.js`: `BASE_PATH` sets the path the site is served under (GitHub Pages uses
  `/<repository>/`). `scripts/postbuild.mjs` writes `index.html` and `404.html` from the shell.

## Conventions

- Do not add server functions, server routes or code that needs a backend.
- Use `<Link>` / `navigate` for navigation so the base path is applied.
- UI text is in Brazilian Portuguese.
