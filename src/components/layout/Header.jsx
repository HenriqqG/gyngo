import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Heart } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import BrandLogo from "@/components/layout/BrandLogo";

const NAV = [
  { to: "/locais", label: "Locais" },
  { to: "/agenda", label: "Agenda" },
  { to: "/guias", label: "Guias" },
  { to: "/roteiros", label: "Roteiros" },
  { to: "/mural", label: "Mural" },
  { to: "/conversas", label: "Conversas" },
];

function MarcaAtiva() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-x-3 -bottom-1 h-1.5 text-accent">
      <svg viewBox="0 0 48 8" preserveAspectRatio="none" className="h-full w-full fill-current">
        <path d="M0 6.5C8 1 16 1 24 4.5C32 8 40 8 48 2.5V8H0Z" />
      </svg>
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { user, isAuthenticated, isLoadingAuth, navigateToLogin, logout } = useAuth();

  const isActive = (to) => pathname === to || pathname.startsWith(`${to}/`);

  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md">
      <div className="shell flex h-20 items-center justify-between gap-4 sm:h-[5.5rem]">
        <Link to="/" aria-label="Página inicial do Gyngô" className="flex items-center">
          <BrandLogo size="xl" />
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`relative rounded-full px-3.5 py-2 text-sm transition ${
                isActive(item.to)
                  ? "font-semibold text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
              {isActive(item.to) && <MarcaAtiva />}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {isAuthenticated ? (
            <>
              <Link
                to="/minha-area"
                className="inline-flex items-center gap-2 rounded-full border border-primary/20 px-4 py-2.5 text-sm font-medium transition hover:bg-secondary"
              >
                <Heart className="h-4 w-4" aria-hidden="true" />
                Minha área
              </Link>
              <button
                type="button"
                onClick={() => logout()}
                className="rounded-full px-3 py-2 text-sm text-muted-foreground transition hover:text-foreground"
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full px-3 py-2 text-sm text-muted-foreground transition hover:text-foreground"
              >
                Entrar
              </Link>
              <button
                type="button"
                disabled={isLoadingAuth}
                onClick={() => navigateToLogin()}
                className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                Fazer parte
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="rounded-full border border-primary/20 p-3 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="bg-background pb-6 lg:hidden">
          <nav aria-label="Navegação principal" className="shell flex flex-col">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`border-b border-border/60 py-3.5 font-heading text-2xl ${
                  isActive(item.to) ? "text-primary" : "text-foreground/80"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 flex gap-2">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/minha-area"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-full bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
                  >
                    Minha área
                  </Link>
                  <button
                    type="button"
                    onClick={() => logout()}
                    className="rounded-full px-4 py-3 text-sm text-muted-foreground"
                  >
                    Sair
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-full border border-primary/20 px-4 py-3 text-center text-sm font-semibold"
                  >
                    Entrar
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-full bg-accent px-4 py-3 text-center text-sm font-semibold text-accent-foreground"
                  >
                    Criar conta
                  </Link>
                </>
              )}
            </div>
            {user?.full_name && (
              <p className="px-1 pt-3 text-xs text-muted-foreground">Conectado como {user.full_name}</p>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}