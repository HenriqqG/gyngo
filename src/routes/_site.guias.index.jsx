import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import GuideCard from "@/components/cards/GuideCard";
import EmptyState from "@/components/site/EmptyState";
import { useCollection } from "@/lib/data";

export const Route = createFileRoute("/_site/guias/")({
  head: () => ({
    meta: [
      { title: "Guias verificados em Goiânia — Gyngô" },
      {
        name: "description",
        content:
          "Guias verificados que montam roteiros temáticos e oferecem serviços de acompanhamento, Libras e visitas sob medida.",
      },
    ],
  }),
  component: GuiasPage,
});

function GuiasPage() {
  const { items, loading } = useCollection("Guia", {}, { sort: "nome", limit: 50 });
  const [busca, setBusca] = useState("");
  const [soLibras, setSoLibras] = useState(false);

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return items.filter((guia) => {
      const casaTermo =
        !termo ||
        [guia.nome, guia.atuacao, (guia.areas || []).join(" ")].join(" ").toLowerCase().includes(termo);
      const casaLibras = !soLibras || (guia.areas || []).includes("Libras");
      return casaTermo && casaLibras;
    });
  }, [items, busca, soLibras]);

  return (
    <div className="shell py-12">
      <p className="eyebrow">Sistema de guias</p>
      <h1 className="mt-3 max-w-2xl text-4xl sm:text-5xl">Pessoas que abrem caminhos</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Guias, educadores, intérpretes de Libras e moradores verificados pela equipe, com roteiros e
        serviços descritos com clareza.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <label htmlFor="busca-guias" className="sr-only">
            Buscar guias
          </label>
          <input
            id="busca-guias"
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por nome ou área de conhecimento"
            className="h-11 w-full rounded-xl border border-border bg-card pl-10 pr-3 text-sm outline-none focus:border-primary"
          />
        </div>
        <button
          type="button"
          onClick={() => setSoLibras((v) => !v)}
          aria-pressed={soLibras}
          className={`h-11 rounded-xl border px-4 text-sm font-semibold transition ${
            soLibras ? "border-accent bg-accent text-accent-foreground" : "border-border bg-card"
          }`}
        >
          Mediação em Libras
        </button>
      </div>

      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        {loading ? "Carregando guias…" : `${filtrados.length} guias encontrados`}
      </p>

      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading && [0, 1, 2].map((i) => <div key={i} className="h-64 animate-pulse rounded-2xl bg-muted/60" />)}
        {!loading && filtrados.length === 0 && (
          <div className="sm:col-span-2 lg:col-span-3">
            <EmptyState
              title="Nenhum guia com esse filtro"
              description="Tente outro termo de busca ou fale com a equipe pelo mural."
            />
          </div>
        )}
        {filtrados.map((guia) => (
          <GuideCard key={guia.id} guia={guia} />
        ))}
      </div>

      <div className="mt-14 rounded-[1.5rem] bg-primary px-7 py-10 text-primary-foreground sm:px-10">
        <h2 className="max-w-xl text-3xl leading-tight">Você também conhece a cidade?</h2>
        <p className="mt-3 max-w-xl text-primary-foreground/80">
          O cadastro de guias passa por verificação de identidade e aprovação da equipe. Nesta
          versão de apresentação, fale com a equipe do projeto para participar.
        </p>
      </div>
    </div>
  );
}