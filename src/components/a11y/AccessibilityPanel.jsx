import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Accessibility, X, RotateCcw } from "lucide-react";
import { useA11y } from "./AccessibilityProvider";

function Toggle({ active, onClick, children, description }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card hover:bg-secondary"
      }`}
    >
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
          active ? "border-primary-foreground bg-primary-foreground" : "border-muted-foreground"
        }`}
      >
        {active && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
      </span>
      <span>
        <span className="block text-sm font-semibold">{children}</span>
        <span className={`block text-xs ${active ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
          {description}
        </span>
      </span>
    </button>
  );
}

export default function AccessibilityPanel() {
  const [open, setOpen] = useState(false);
  const a11y = useA11y();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!a11y) return null;

  return (
    <div className="fixed bottom-20 right-4 z-50 flex flex-col items-end gap-3 print:hidden lg:bottom-4">
      {open && (
        <div
          role="dialog"
          aria-label="Ajustes de acessibilidade"
          className="w-[19rem] max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-card p-4 shadow-[0_24px_60px_-24px_rgba(20,40,34,0.45)]"
        >
          <div className="mb-3 flex items-start justify-between gap-2">
            <div>
              <p className="font-heading text-lg leading-tight">Acessibilidade</p>
              <p className="text-xs text-muted-foreground">Ajuste a leitura do aplicativo.</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar ajustes de acessibilidade"
              className="rounded-full p-1.5 text-muted-foreground transition hover:bg-secondary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2">
            <div className="rounded-xl border border-border px-3 py-2.5">
              <p className="text-sm font-semibold">Tamanho do texto</p>
              <div className="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={a11y.decreaseFont}
                  disabled={a11y.fontScale <= 90}
                  aria-label="Diminuir tamanho do texto"
                  className="h-9 w-9 rounded-lg border border-border text-sm font-semibold transition hover:bg-secondary disabled:opacity-40"
                >
                  A-
                </button>
                <span className="min-w-14 text-center text-sm tabular-nums" aria-live="polite">
                  {a11y.fontScale}%
                </span>
                <button
                  type="button"
                  onClick={a11y.increaseFont}
                  disabled={a11y.fontScale >= 130}
                  aria-label="Aumentar tamanho do texto"
                  className="h-9 w-9 rounded-lg border border-border text-base font-semibold transition hover:bg-secondary disabled:opacity-40"
                >
                  A+
                </button>
              </div>
            </div>

            <Toggle
              active={a11y.highContrast}
              onClick={() => a11y.setHighContrast(!a11y.highContrast)}
              description="Fundo escuro, texto e links com contraste reforçado."
            >
              Alto contraste
            </Toggle>

            <Toggle
              active={a11y.reduceMotion}
              onClick={() => a11y.setReduceMotion(!a11y.reduceMotion)}
              description="Desliga animações e transições da tela."
            >
              Reduzir movimento
            </Toggle>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <Link
              to="/acessibilidade"
              onClick={() => setOpen(false)}
              className="text-xs font-semibold underline underline-offset-4"
            >
              Como o Gyngô pensa acessibilidade
            </Link>
            <button
              type="button"
              onClick={a11y.resetPreferences}
              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="h-3 w-3" /> Restaurar
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:opacity-90"
      >
        <Accessibility className="h-5 w-5" />
        Acessibilidade
      </button>
    </div>
  );
}