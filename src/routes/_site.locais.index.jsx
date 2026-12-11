import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, MapPin, Accessibility, Ticket, ExternalLink, SlidersHorizontal } from "lucide-react";
import EmptyState from "@/components/site/EmptyState";
import { Image } from "@/components/ui/image";
import { useAuth } from "@/lib/AuthContext";
import { useCollection } from "@/lib/data";
import { localAtende } from "@/lib/perfil";
import { CATEGORIAS, REGIOES, CATEGORY_LABELS, NIVEL_LABELS, acessibilidadeResumo } from "@/lib/labels";

export const Route = createFileRoute("/_site/locais/")({
  head: () => ({
    meta: [
      { title: "Locais culturais de Goiânia — Gyngô" },
      {
        name: "description",
        content:
          "Museus, teatros, parques, bibliotecas e patrimônio de Goiânia com horários, valores e ficha de acessibilidade.",
      },
    ],
  }),
  component: LocaisPage,
});

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-foreground hover:bg-secondary"
      }`}
    >
      {children}
    </button>
  );
}

function LocaisPage() {
  const { items, loading } = useCollection("Local", {}, { sort: "nome", limit: 100 });
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("todas");
  const [regiao, setRegiao] = useState("todas");
  const [gratuito, setGratuito] = useState(false);
  const [acessivel, setAcessivel] = useState(false);
  const [selecionadoId, setSelecionadoId] = useState(null);

  const { user } = useAuth();
  const { items: perfis } = useCollection(
    "PerfilUsuario",
    user?.id ? { created_by_id: user.id } : {},
    { limit: 1 }
  );
  const perfil = perfis[0];
  const [soMeuPerfil, setSoMeuPerfil] = useState(null);
  const meuPerfilAtivo =
    soMeuPerfil === null ? (perfil?.acessibilidades?.length || 0) > 0 : soMeuPerfil;

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return items.filter((local) => {
      const casaTermo =
        !termo ||
        [local.nome, local.descricao, local.regiao, CATEGORY_LABELS[local.categoria]]
          .join(" ")
          .toLowerCase()
          .includes(termo);
      const casaCategoria = categoria === "todas" || local.categoria === categoria;
      const casaRegiao = regiao === "todas" || local.regiao === regiao;
      const casaGratuito = !gratuito || local.gratuito;
      const casaAcessivel =
        !acessivel || local.nivel_acessibilidade === "alta" || local.nivel_acessibilidade === "media";
      const casaPerfil =
        !meuPerfilAtivo || localAtende(local, perfil?.acessibilidades || []);
      return casaTermo && casaCategoria && casaRegiao && casaGratuito && casaAcessivel && casaPerfil;
    });
  }, [items, busca, categoria, regiao, gratuito, acessivel, meuPerfilAtivo, perfil]);

  const selecionado = filtrados.find((l) => l.id === selecionadoId) || filtrados[0];

  return (
    <div className="shell py-12">
      <p className="eyebrow">Catálogo da cidade</p>
      <h1 className="mt-3 max-w-2xl text-4xl sm:text-5xl">Onde a cultura acontece em Goiânia</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Cada espaço tem endereço, horários, valor de entrada e ficha de acessibilidade com fonte e
        data de verificação.
      </p>

      <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <label htmlFor="busca-locais" className="sr-only">
            Buscar locais
          </label>
          <input
            id="busca-locais"
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por nome, bairro ou tipo de espaço"
            className="h-11 w-full rounded-xl border border-border bg-background pl-10 pr-3 text-sm outline-none focus:border-primary"
          />
        </div>
        <label htmlFor="filtro-regiao" className="sr-only">
          Região
        </label>
        <select
          id="filtro-regiao"
          value={regiao}
          onChange={(e) => setRegiao(e.target.value)}
          className="h-11 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
        >
          <option value="todas">Todas as regiões</option>
          {REGIOES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        <div className="flex flex-wrap gap-2">
          <Chip active={gratuito} onClick={() => setGratuito((v) => !v)}>
            Gratuito
          </Chip>
          <Chip active={acessivel} onClick={() => setAcessivel((v) => !v)}>
            Acessível
          </Chip>
          {(perfil?.acessibilidades?.length || 0) > 0 && (
            <Chip active={meuPerfilAtivo} onClick={() => setSoMeuPerfil(!meuPerfilAtivo)}>
              Atende ao meu perfil
            </Chip>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
        <SlidersHorizontal className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <Chip active={categoria === "todas"} onClick={() => setCategoria("todas")}>
          Todas
        </Chip>
        {CATEGORIAS.map((c) => (
          <Chip key={c.value} active={categoria === c.value} onClick={() => setCategoria(c.value)}>
            {c.label}
          </Chip>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {loading ? "Carregando locais…" : `${filtrados.length} locais encontrados`}
        </p>
        {meuPerfilAtivo && (
          <Link to="/perfil" className="text-xs font-semibold link-underline">
            Ajustar meu perfil de visita
          </Link>
        )}
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-3">
          {loading &&
            [0, 1, 2, 3].map((i) => (
              <div key={i} className="h-32 animate-pulse rounded-2xl border border-border bg-muted/60" />
            ))}

          {!loading && filtrados.length === 0 && (
            <EmptyState
              title="Nenhum local com esses filtros"
              description="Tente remover um filtro ou buscar por outro termo."
              action={
                <button
                  type="button"
                  onClick={() => {
                    setBusca("");
                    setCategoria("todas");
                    setRegiao("todas");
                    setGratuito(false);
                    setAcessivel(false);
                    setSoMeuPerfil(false);
                  }}
                  className="rounded-full border border-border px-4 py-2 text-sm font-semibold"
                >
                  Limpar filtros
                </button>
              }
            />
          )}

          {!loading &&
            filtrados.map((local) => (
              <div
                key={local.id}
                className={`card-soft flex gap-4 p-3 transition ${
                  selecionado?.id === local.id ? "ring-2 ring-primary" : ""
                }`}
              >
                <div className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-muted">
                  <Image
                    src={local.foto}
                    alt={local.foto_alt || local.nome}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <button
                    type="button"
                    onClick={() => setSelecionadoId(local.id)}
                    className="text-left"
                  >
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-accent">
                      {CATEGORY_LABELS[local.categoria]}
                    </p>
                    <h2 className="mt-1 font-heading text-lg leading-tight">{local.nome}</h2>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                      {local.descricao}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" aria-hidden="true" /> {local.regiao}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Ticket className="h-3 w-3" aria-hidden="true" />
                        {local.gratuito ? "Gratuito" : local.entrada}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Accessibility className="h-3 w-3" aria-hidden="true" />
                        {acessibilidadeResumo(local)} itens de acessibilidade
                      </span>
                    </div>
                  </button>
                  <div className="mt-auto flex items-center gap-3 pt-2">
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-[0.65rem] font-semibold">
                      {NIVEL_LABELS[local.nivel_acessibilidade]}
                    </span>
                    <Link
                      to="/locais/$localId"
                      params={{ localId: local.id }}
                      className="text-xs font-semibold link-underline"
                    >
                      Ver ficha completa
                    </Link>
                  </div>
                </div>
              </div>
            ))}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card-soft overflow-hidden">
            <div className="aspect-[4/3] w-full bg-muted">
              {selecionado?.lat && selecionado?.lng ? (
                <iframe
                  title={`Mapa de ${selecionado.nome}`}
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${selecionado.lng - 0.007}%2C${selecionado.lat - 0.004}%2C${selecionado.lng + 0.007}%2C${selecionado.lat + 0.004}&layer=mapnik&marker=${selecionado.lat}%2C${selecionado.lng}`}
                  className="h-full w-full border-0"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted-foreground">
                  Selecione um local na lista para ver a localização.
                </div>
              )}
            </div>
            {selecionado && (
              <div className="p-5">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-accent">
                  {CATEGORY_LABELS[selecionado.categoria]}
                </p>
                <h2 className="mt-1 text-xl leading-tight">{selecionado.nome}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{selecionado.endereco}</p>
                <p className="mt-1 text-sm text-muted-foreground">{selecionado.horarios}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    to="/locais/$localId"
                    params={{ localId: selecionado.id }}
                    className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
                  >
                    Abrir a ficha
                  </Link>
                  <a
                    href={`https://www.openstreetmap.org/?mlat=${selecionado.lat}&mlon=${selecionado.lng}#map=17/${selecionado.lat}/${selecionado.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold"
                  >
                    Abrir no mapa <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Mapa do OpenStreetMap. As coordenadas indicam a entrada principal informada pelo espaço.
          </p>
        </aside>
      </div>
    </div>
  );
}