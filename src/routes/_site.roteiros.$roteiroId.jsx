import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Clock, Footprints, Wallet, Accessibility, MapPin } from "lucide-react";
import SaveRouteButton from "@/components/site/SaveRouteButton";
import { Image } from "@/components/ui/image";
import { useCollection, useRecord } from "@/lib/data";

export const Route = createFileRoute("/_site/roteiros/$roteiroId")({
  component: RoteiroPage,
});

function RoteiroPage() {
  const { roteiroId } = Route.useParams();
  const { record: roteiro, loading } = useRecord("Roteiro", roteiroId);
  const { items: locais } = useCollection("Local", {}, { sort: "nome", limit: 100 });

  if (loading) {
    return <div className="shell py-16"><div className="h-72 animate-pulse rounded-3xl bg-muted/70" /></div>;
  }

  if (!roteiro) {
    return (
      <div className="shell py-20 text-center">
        <h1 className="text-3xl">Roteiro não encontrado</h1>
        <Link to="/roteiros" className="mt-6 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
          Ver todos os roteiros
        </Link>
      </div>
    );
  }

  const paradas = [...(roteiro.paradas || [])].sort((a, b) => a.ordem - b.ordem);
  const locaisDaRota = paradas
    .map((parada) => locais.find((local) => local.nome === parada.local_nome))
    .filter(Boolean);

  return (
    <div className="shell py-10">
      <Link to="/roteiros" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar para os roteiros
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="eyebrow">{roteiro.tema}</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">{roteiro.titulo}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{roteiro.resumo}</p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Footprints className="h-4 w-4" aria-hidden="true" /> {paradas.length} paradas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" /> {roteiro.duracao}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Wallet className="h-4 w-4" aria-hidden="true" /> {roteiro.custo}
            </span>
            {roteiro.guia_nome && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" aria-hidden="true" /> Guia: {roteiro.guia_nome}
              </span>
            )}
          </div>
          <p className="mt-6 leading-relaxed">{roteiro.descricao}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <SaveRouteButton locais={locaisDaRota} roteiroTitulo={roteiro.titulo} />
          </div>
        </div>
        <div className="overflow-hidden rounded-[1.5rem] border border-border bg-muted">
          <Image src={roteiro.capa} alt={roteiro.titulo} className="h-full max-h-[24rem] w-full object-cover" />
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-secondary/50 p-5">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Accessibility className="h-4 w-4 text-accent" aria-hidden="true" /> Acessibilidade do percurso
        </p>
        <p className="mt-2 text-sm text-muted-foreground">{roteiro.acessibilidade_resumo}</p>
      </div>

      <section className="mt-10" aria-labelledby="paradas">
        <h2 id="paradas" className="text-3xl">Paradas do roteiro</h2>
        <ol className="mt-6 space-y-4">
          {paradas.map((parada) => {
            const local = locais.find((l) => l.nome === parada.local_nome);
            return (
              <li key={parada.ordem} className="card-soft relative flex gap-5 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-lg text-primary-foreground">
                  {parada.ordem}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-xl leading-snug">{parada.local_nome}</h3>
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.1em]">
                      {parada.tempo}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{parada.nota}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    <strong className="font-semibold text-foreground">Acessibilidade:</strong>{" "}
                    {parada.acessibilidade}
                  </p>
                  {local && (
                    <Link
                      to="/locais/$localId"
                      params={{ localId: local.id }}
                      className="mt-3 inline-block text-xs font-semibold link-underline"
                    >
                      Ver a ficha completa deste local
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}