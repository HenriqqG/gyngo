import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, BadgeCheck, Languages, Star, MapPin, ShieldCheck } from "lucide-react";
import RouteCard from "@/components/cards/RouteCard";
import ReviewForm from "@/components/site/ReviewForm";
import { Image } from "@/components/ui/image";
import { useCollection, useRecord } from "@/lib/data";
import { CONDICAO_LABELS, formatDate } from "@/lib/labels";

export const Route = createFileRoute("/_site/guias/$guiaId")({
  component: GuiaPage,
});

function GuiaPage() {
  const { guiaId } = Route.useParams();
  const { record: guia, loading } = useRecord("Guia", guiaId);
  const { items: roteiros } = useCollection("Roteiro", {}, { sort: "titulo", limit: 50 });
  const { items: avaliacoes, reload } = useCollection(
    "Avaliacao",
    { alvo_id: guiaId },
    { sort: "-created_date", limit: 20 }
  );

  if (loading) {
    return <div className="shell py-16"><div className="h-64 animate-pulse rounded-3xl bg-muted/70" /></div>;
  }

  if (!guia) {
    return (
      <div className="shell py-20 text-center">
        <h1 className="text-3xl">Guia não encontrado</h1>
        <Link to="/guias" className="mt-6 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
          Ver todos os guias
        </Link>
      </div>
    );
  }

  const meusRoteiros = roteiros.filter((roteiro) => roteiro.guia_nome === guia.nome);

  return (
    <div className="shell py-10">
      <Link to="/guias" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar para os guias
      </Link>

      <header className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="h-28 w-28 shrink-0 overflow-hidden rounded-full bg-muted">
          <Image src={guia.foto} alt={`Retrato de ${guia.nome}`} className="h-full w-full object-cover" />
        </div>
        <div>
          <h1 className="flex flex-wrap items-center gap-2 text-4xl">
            {guia.nome}
            {guia.verificado && <BadgeCheck className="h-6 w-6 text-accent" aria-label="Guia verificado" />}
          </h1>
          <p className="mt-1 text-muted-foreground">{guia.atuacao}</p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
              <strong className="text-foreground">{Number(guia.avaliacao_media || 0).toFixed(1)}</strong>
              ({guia.total_avaliacoes || 0} avaliações)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" aria-hidden="true" /> {guia.regiao}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Languages className="h-4 w-4" aria-hidden="true" /> {(guia.idiomas || []).join(", ")}
            </span>
            {guia.registro_profissional && (
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" /> {guia.registro_profissional}
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="leading-relaxed">{guia.bio || guia.apresentacao}</p>

          <div className="mt-6">
            <h2 className="text-xl">Áreas de conhecimento</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {(guia.areas || []).map((area) => (
                <span key={area} className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold">
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-xl">Recursos de acessibilidade</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {(guia.recursos_acessibilidade || []).map((recurso) => (
                <span key={recurso} className="rounded-full border border-border px-3 py-1.5 text-xs">
                  {recurso}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-2xl">Serviços oferecidos</h2>
            <div className="mt-4 space-y-3">
              {(guia.servicos || []).map((servico) => (
                <div key={servico.nome} className="card-soft p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-lg leading-snug">{servico.nome}</h3>
                    <span className="rounded-full bg-secondary px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.1em]">
                      {servico.condicao}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{servico.descricao}</p>
                </div>
              ))}
            </div>
          </div>

          {meusRoteiros.length > 0 && (
            <div className="mt-10">
              <h2 className="text-2xl">Roteiros publicados</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {meusRoteiros.map((roteiro) => (
                  <RouteCard key={roteiro.id} roteiro={roteiro} />
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-6">
          <div className="card-soft p-6">
            <h2 className="text-xl">Precisa deste guia?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Publique sua necessidade no mural com data, região e o tipo de apoio que você precisa.
              O guia responde com uma proposta e vocês combinam os detalhes pelo chat.
            </p>
            <Link
              to="/mural"
              className="mt-4 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Publicar uma necessidade
            </Link>
          </div>

          <div className="card-soft p-6">
            <h2 className="text-xl">Avaliações</h2>
            <div className="mt-3 space-y-4">
              {avaliacoes.length === 0 && (
                <p className="text-sm text-muted-foreground">Ainda não há avaliações publicadas.</p>
              )}
              {avaliacoes.map((avaliacao) => (
                <div key={avaliacao.id} className="border-b border-border pb-3 last:border-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold">{avaliacao.autor_nome || "Visitante"}</p>
                    <p className="text-xs text-accent" aria-label={`Nota ${avaliacao.nota} de 5`}>
                      {"★".repeat(avaliacao.nota || 0)}
                      {"☆".repeat(5 - (avaliacao.nota || 0))}
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{avaliacao.comentario}</p>
                  <p className="mt-1 text-[0.65rem] text-muted-foreground">
                    {formatDate(avaliacao.created_date?.slice(0, 10))}
                  </p>
                </div>
              ))}
            </div>
            <ReviewForm alvoId={guia.id} alvoNome={guia.nome} onCreated={reload} />
          </div>
        </aside>
      </div>
    </div>
  );
}