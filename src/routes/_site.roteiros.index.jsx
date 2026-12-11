import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import RouteCard from "@/components/cards/RouteCard";
import EmptyState from "@/components/site/EmptyState";
import { useCollection } from "@/lib/data";

export const Route = createFileRoute("/_site/roteiros/")({
  head: () => ({
    meta: [
      { title: "Roteiros temáticos em Goiânia — Gyngô" },
      {
        name: "description",
        content:
          "Roteiros curados por guias verificados, com ordem de visita, tempo estimado, custo e acessibilidade em cada parada.",
      },
    ],
  }),
  component: RoteirosPage,
});

function RoteirosPage() {
  const { items, loading } = useCollection("Roteiro", {}, { sort: "titulo", limit: 50 });
  const [tema, setTema] = useState("todos");

  const temas = useMemo(() => [...new Set(items.map((r) => r.tema))], [items]);
  const filtrados = items.filter((r) => tema === "todos" || r.tema === tema);

  return (
    <div className="shell py-12">
      <p className="eyebrow">Roteiros temáticos</p>
      <h1 className="mt-3 max-w-2xl text-4xl sm:text-5xl">Caminhos prontos para seguir</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Cada roteiro traz ordem sugerida de visita, tempo estimado, custo e a informação de
        acessibilidade de cada parada.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTema("todos")}
          aria-pressed={tema === "todos"}
          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
            tema === "todos" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
          }`}
        >
          Todos
        </button>
        {temas.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTema(t)}
            aria-pressed={tema === t}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
              tema === t ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading && [0, 1, 2].map((i) => <div key={i} className="h-72 animate-pulse rounded-2xl bg-muted/60" />)}
        {!loading && filtrados.length === 0 && (
          <div className="sm:col-span-2 lg:col-span-3">
            <EmptyState title="Nenhum roteiro neste tema" description="Escolha outro tema para explorar." />
          </div>
        )}
        {filtrados.map((roteiro) => (
          <RouteCard key={roteiro.id} roteiro={roteiro} />
        ))}
      </div>

      <div className="mt-14 rounded-[1.5rem] border border-border bg-secondary/50 p-7">
        <h2 className="text-2xl">Quer um roteiro sob medida?</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Descreva o que você quer ver, quanto tempo tem e o seu orçamento. Um guia monta o
          percurso para você.
        </p>
        <Link
          to="/mural"
          className="mt-4 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Pedir um roteiro
        </Link>
      </div>
    </div>
  );
}