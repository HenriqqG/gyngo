import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Plus } from "lucide-react";
import NeedCard from "@/components/cards/NeedCard";
import NeedFormDialog from "@/components/site/NeedFormDialog";
import EmptyState from "@/components/site/EmptyState";
import { useCollection } from "@/lib/data";
import { NECESSIDADE_CATEGORIES } from "@/lib/labels";

export const Route = createFileRoute("/_site/mural/")({
  head: () => ({
    meta: [
      { title: "Mural de necessidades — Rede Gyngô" },
      {
        name: "description",
        content:
          "Publique o que você precisa para visitar a cultura de Goiânia e receba propostas de guias e de outros usuários.",
      },
    ],
  }),
  component: MuralPage,
});

function MuralPage() {
  const { items, loading, reload } = useCollection("Necessidade", {}, { sort: "-created_date", limit: 100 });
  const { items: propostas } = useCollection("Proposta", {}, { limit: 200 });
  const [categoria, setCategoria] = useState("todas");

  const contagens = propostas.reduce((acc, proposta) => {
    acc[proposta.necessidade_id] = (acc[proposta.necessidade_id] || 0) + 1;
    return acc;
  }, {});

  const filtradas = items.filter((n) => categoria === "todas" || n.categoria === categoria);

  return (
    <div className="shell py-12">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="eyebrow">Rede Gyngô</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">O que você precisa para ir?</h1>
          <p className="mt-4 text-muted-foreground">
            Em vez de procurar uma oferta pronta, conte o que você precisa: companhia, Libras,
            audiodescrição, um roteiro sob medida ou apoio para um grupo. Guias e outros usuários
            respondem com propostas.
          </p>
        </div>
        <NeedFormDialog onCreated={reload} />
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategoria("todas")}
          aria-pressed={categoria === "todas"}
          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
            categoria === "todas" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
          }`}
        >
          Todas as necessidades
        </button>
        {NECESSIDADE_CATEGORIES.map((c) => (
          <button
            key={c.value}
            type="button"
            onClick={() => setCategoria(c.value)}
            aria-pressed={categoria === c.value}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
              categoria === c.value
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        {loading ? "Carregando o mural…" : `${filtradas.length} necessidades publicadas`}
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading && [0, 1, 2].map((i) => <div key={i} className="h-52 animate-pulse rounded-2xl bg-muted/60" />)}
        {!loading && filtradas.length === 0 && (
          <div className="sm:col-span-2 lg:col-span-3">
            <EmptyState
              title="Nenhuma necessidade com esse filtro"
              description="Seja a primeira pessoa a publicar o que precisa para aproveitar a cidade."
            />
          </div>
        )}
        {filtradas.map((necessidade) => (
          <NeedCard
            key={necessidade.id}
            necessidade={{
              ...necessidade,
              respostas: contagens[necessidade.id] ?? necessidade.respostas ?? 0,
            }}
          />
        ))}
      </div>

      <section className="mt-16" aria-labelledby="como-funciona">
        <h2 id="como-funciona" className="text-3xl">Como a rede funciona</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { titulo: "Publique", texto: "Escolha uma categoria e descreva o que você precisa." },
            { titulo: "Receba propostas", texto: "Guias compatíveis respondem com condições e disponibilidade." },
            { titulo: "Compare", texto: "Veja perfil, avaliações e condições de cada proposta." },
            { titulo: "Combine", texto: "Acerte data, local e valor diretamente com a pessoa." },
            { titulo: "Avalie", texto: "Ao final, os dois lados se avaliam e a necessidade é marcada como atendida." },
          ].map((etapa, index) => (
            <li key={etapa.titulo} className="card-soft p-5">
              <p className="font-heading text-3xl text-accent">0{index + 1}</p>
              <p className="mt-2 font-semibold">{etapa.titulo}</p>
              <p className="mt-1 text-sm text-muted-foreground">{etapa.texto}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-sm text-muted-foreground">
          Nesta versão, o acordo de valores acontece diretamente entre as partes, sem pagamento
          dentro do aplicativo.
        </p>
        <Link to="/acessibilidade" className="mt-3 inline-block text-sm font-semibold link-underline">
          Entenda nossa política de acessibilidade
        </Link>
      </section>
    </div>
  );
}