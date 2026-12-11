import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MapPin, CalendarDays, Users, MessageSquare, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import ProposalForm from "@/components/site/ProposalForm";
import { useAuth } from "@/lib/AuthContext";
import { useCollection, useRecord } from "@/lib/data";
import {
  NECESSIDADE_LABELS,
  STATUS_NECESSIDADE_LABELS,
  CONDICAO_LABELS,
  formatDate,
} from "@/lib/labels";

export const Route = createFileRoute("/_site/mural/$necessidadeId")({
  component: NecessidadePage,
});

function NecessidadePage() {
  const { necessidadeId } = Route.useParams();
  const { record: necessidade, loading, reload: recarregarNecessidade } = useRecord(
    "Necessidade",
    necessidadeId
  );
  const { items: propostas, reload } = useCollection(
    "Proposta",
    { necessidade_id: necessidadeId },
    { sort: "-created_date", limit: 50 }
  );
  const { user, isAuthenticated } = useAuth();

  if (loading) {
    return <div className="shell py-16"><div className="h-64 animate-pulse rounded-3xl bg-muted/70" /></div>;
  }

  if (!necessidade) {
    return (
      <div className="shell py-20 text-center">
        <h1 className="text-3xl">Necessidade não encontrada</h1>
        <Link to="/mural" className="mt-6 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
          Voltar ao mural
        </Link>
      </div>
    );
  }

  const ehAutor = Boolean(user?.id && necessidade.created_by_id === user.id);

  const marcarAtendida = async () => {
    try {
      await base44.entities.Necessidade.update(necessidade.id, { status: "atendida" });
      toast.success("Necessidade marcada como atendida.");
      recarregarNecessidade();
    } catch {
      toast.error("Não foi possível atualizar o status.");
    }
  };

  return (
    <div className="shell py-10">
      <Link to="/mural" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar ao mural
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-secondary px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.1em]">
              {NECESSIDADE_LABELS[necessidade.categoria]}
            </span>
            <span className="rounded-full bg-primary/10 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-primary">
              {STATUS_NECESSIDADE_LABELS[necessidade.status] || "Aberta"}
            </span>
            {ehAutor && (
              <span className="rounded-full border border-border px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Publicada por você
              </span>
            )}
          </div>

          <h1 className="mt-4 text-4xl leading-tight">{necessidade.titulo}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{necessidade.descricao}</p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" aria-hidden="true" /> {necessidade.regiao}
            </span>
            {necessidade.data_desejada && (
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                {formatDate(necessidade.data_desejada, { day: "2-digit", month: "long", year: "numeric" })}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4" aria-hidden="true" /> {necessidade.pessoas} pessoas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MessageSquare className="h-4 w-4" aria-hidden="true" /> {propostas.length} propostas
            </span>
          </div>

          {ehAutor && necessidade.status !== "atendida" && (
            <button
              type="button"
              onClick={marcarAtendida}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary px-4 py-2.5 text-sm font-semibold text-primary"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Marcar como atendida
            </button>
          )}

          <section className="mt-10" aria-labelledby="propostas">
            <h2 id="propostas" className="text-2xl">
              Propostas recebidas
            </h2>
            <div className="mt-4 space-y-3">
              {propostas.length === 0 && (
                <p className="rounded-2xl border border-dashed border-border p-5 text-sm text-muted-foreground">
                  Ainda não há propostas. Guias compatíveis são avisados por categoria, região e
                  recursos de acessibilidade.
                </p>
              )}
              {propostas.map((proposta) => (
                <article key={proposta.id} className="card-soft p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-heading text-lg leading-tight">{proposta.autor_nome}</p>
                      <p className="text-xs text-muted-foreground">
                        {condicaoTexto(proposta)}
                        {proposta.disponibilidade ? ` · ${proposta.disponibilidade}` : ""}
                      </p>
                    </div>
                    <span className="rounded-full bg-secondary px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.1em]">
                      {CONDICAO_LABELS[proposta.condicao] || "Proposta"}
                    </span>
                  </div>
                  <p className="mt-3 text-sm">{proposta.mensagem}</p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Os detalhes de data, local e valor são combinados diretamente pelo chat do
                    aplicativo depois que você escolher a proposta.
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="card-soft p-6">
            <h2 className="text-xl">Responder a esta necessidade</h2>
            {isAuthenticated ? (
              <ProposalForm necessidadeId={necessidade.id} onCreated={reload} />
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                Entre na sua conta para enviar uma proposta ou acompanhar as respostas.
              </p>
            )}
          </div>

          <div className="rounded-2xl bg-secondary/60 p-5">
            <p className="text-sm font-semibold">Segurança no encontro</p>
            <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
              <li>Guias passam por verificação de identidade e aprovação da equipe.</li>
              <li>Você pode avaliar a pessoa após o serviço.</li>
              <li>Prefira encontros em locais públicos e combine tudo com antecedência.</li>
              <li>Denúncias são analisadas pela moderação do projeto.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

function condicaoTexto(proposta) {
  if (proposta.condicao === "pago") return proposta.valor || "Condição a combinar";
  if (proposta.condicao === "voluntario") return "Sem custo (voluntário)";
  return "Gratuito";
}