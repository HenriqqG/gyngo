import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CalendarDays, Accessibility, Ticket, MapPin, Search } from "lucide-react";
import EmptyState from "@/components/site/EmptyState";
import { useCollection } from "@/lib/data";
import { formatDate } from "@/lib/labels";

export const Route = createFileRoute("/_site/agenda")({
  head: () => ({
    meta: [
      { title: "Agenda cultural de Goiânia — Gyngô" },
      {
        name: "description",
        content:
          "Calendário único da cultura em Goiânia, com filtros por data, categoria, gratuidade e acessibilidade.",
      },
    ],
  }),
  component: AgendaPage,
});

const CATEGORIAS_EVENTO = [
  "Música",
  "Exposição",
  "Teatro",
  "Cinema",
  "Dança",
  "Literatura",
  "Feira",
  "Infantil",
];

function AgendaPage() {
  const { items, loading } = useCollection("Evento", {}, { sort: "data", limit: 100 });
  const [categoria, setCategoria] = useState("todas");
  const [gratuito, setGratuito] = useState(false);
  const [acessivel, setAcessivel] = useState(false);
  const [busca, setBusca] = useState("");

  const grupos = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    const filtrados = items.filter((evento) => {
      const casaCategoria = categoria === "todas" || evento.categoria === categoria;
      const casaGratuito = !gratuito || evento.gratuito;
      const casaAcessivel = !acessivel || Boolean(evento.acessibilidade);
      const casaTermo =
        !termo ||
        [evento.titulo, evento.local_nome, evento.descricao].join(" ").toLowerCase().includes(termo);
      return casaCategoria && casaGratuito && casaAcessivel && casaTermo;
    });
    const mapa = new Map();
    filtrados.forEach((evento) => {
      if (!mapa.has(evento.data)) mapa.set(evento.data, []);
      mapa.get(evento.data).push(evento);
    });
    return [...mapa.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [items, categoria, gratuito, acessivel, busca]);

  return (
    <div className="shell py-12">
      <p className="eyebrow">Agenda</p>
      <h1 className="mt-3 max-w-2xl text-4xl sm:text-5xl">O que acontece na cidade</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Um calendário único, organizado por dia, com informação de valor e de recursos de
        acessibilidade em cada atividade.
      </p>

      <div className="mt-8 rounded-2xl border border-border bg-card p-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <label htmlFor="busca-agenda" className="sr-only">
            Buscar na agenda
          </label>
          <input
            id="busca-agenda"
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar evento, local ou tema"
            className="h-11 w-full rounded-xl border border-border bg-background pl-10 pr-3 text-sm outline-none focus:border-primary"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategoria("todas")}
            aria-pressed={categoria === "todas"}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              categoria === "todas"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:bg-secondary"
            }`}
          >
            Todas
          </button>
          {CATEGORIAS_EVENTO.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategoria(c)}
              aria-pressed={categoria === c}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                categoria === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:bg-secondary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-3">
          <button
            type="button"
            onClick={() => setGratuito((v) => !v)}
            aria-pressed={gratuito}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
              gratuito ? "border-accent bg-accent text-accent-foreground" : "border-border"
            }`}
          >
            <Ticket className="h-3.5 w-3.5" aria-hidden="true" /> Só gratuitos
          </button>
          <button
            type="button"
            onClick={() => setAcessivel((v) => !v)}
            aria-pressed={acessivel}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
              acessivel ? "border-accent bg-accent text-accent-foreground" : "border-border"
            }`}
          >
            <Accessibility className="h-3.5 w-3.5" aria-hidden="true" /> Com recurso de acessibilidade
          </button>
        </div>
      </div>

      <div className="mt-10 space-y-10">
        {loading && <div className="h-40 animate-pulse rounded-2xl bg-muted/60" />}

        {!loading && grupos.length === 0 && (
          <EmptyState
            title="Nenhum evento com esses filtros"
            description="Tente outra categoria ou desmarque os filtros de gratuidade e acessibilidade."
          />
        )}

        {grupos.map(([data, eventos]) => (
          <section key={data} aria-labelledby={`dia-${data}`}>
            <div className="flex items-baseline gap-3">
              <h2 id={`dia-${data}`} className="text-2xl capitalize">
                {formatDate(data, { weekday: "long", day: "2-digit", month: "long" })}
              </h2>
              <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {eventos.length} {eventos.length === 1 ? "atividade" : "atividades"}
              </span>
            </div>
            <div className="mt-4 divide-y divide-border rounded-2xl border border-border bg-card">
              {eventos.map((evento) => (
                <article key={evento.id} className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="max-w-2xl">
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-accent">
                        {evento.categoria}
                      </p>
                      <h3 className="mt-1 text-xl leading-snug">{evento.titulo}</h3>
                      <p className="mt-1.5 text-sm text-muted-foreground">{evento.descricao}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold">
                      <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                      {evento.horario}
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {evento.local_nome}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                      {evento.gratuito ? "Gratuito" : evento.valor}
                    </span>
                    {evento.acessibilidade && (
                      <span className="inline-flex items-center gap-1.5 font-medium text-primary">
                        <Accessibility className="h-3.5 w-3.5" aria-hidden="true" />
                        {evento.acessibilidade}
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-14 rounded-[1.5rem] border border-border bg-secondary/50 p-7">
        <h2 className="text-2xl">Informação desatualizada?</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          A agenda é curada com fonte e data de verificação. Se algo mudou, avise a equipe pelo
          mural ou pelo contato do espaço.
        </p>
        <Link
          to="/mural"
          className="mt-4 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Falar com a equipe
        </Link>
      </div>
    </div>
  );
}