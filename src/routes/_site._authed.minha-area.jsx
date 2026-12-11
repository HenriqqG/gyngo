import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2, MapPin } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import NeedCard from "@/components/cards/NeedCard";
import EmptyState from "@/components/site/EmptyState";
import PerfilResumo from "@/components/site/PerfilResumo";
import CommunityInsights from "@/components/site/CommunityInsights";
import { Image } from "@/components/ui/image";
import { useAuth } from "@/lib/AuthContext";
import { useCollection } from "@/lib/data";
import { CATEGORY_LABELS } from "@/lib/labels";

export const Route = createFileRoute("/_site/_authed/minha-area")({
  head: () => ({ meta: [{ title: "Minha área — Gyngô" }] }),
  component: MinhaAreaPage
});

function MinhaAreaPage() {
  const { user } = useAuth();
  const { items: favoritos, loading: carregandoFavoritos, reload: recarregarFavoritos } = useCollection(
    "Favorito",
    user?.id ? { created_by_id: user.id } : {},
    { sort: "created_date", limit: 100 }
  );
  const { items: necessidades, loading: carregandoNecessidades } = useCollection(
    "Necessidade",
    user?.id ? { created_by_id: user.id } : {},
    { sort: "-created_date", limit: 50 }
  );
  const { items: propostas } = useCollection(
    "Proposta",
    user?.id ? { created_by_id: user.id } : {},
    { sort: "-created_date", limit: 50 }
  );

  const remover = async (favorito) => {
    try {
      await base44.entities.Favorito.delete(favorito.id);
      toast.success("Local removido do roteiro.");
      recarregarFavoritos();
    } catch {
      toast.error("Não foi possível remover agora.");
    }
  };

  return (
    <div className="shell py-12 opacity-100">
      <p className="eyebrow">Minha área</p>
      <h1 className="mt-3 text-4xl sm:text-5xl">
        Olá{user?.full_name ? `, ${user.full_name.split(" ")[0]}` : ""}
      </h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Aqui ficam os locais que você salvou, as necessidades que publicou e as propostas que enviou.
      </p>

      <PerfilResumo />

      <section className="mt-10" aria-labelledby="meu-roteiro">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="meu-roteiro" className="text-3xl">Meu roteiro</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {carregandoFavoritos ? "Carregando…" : `${favoritos.length} paradas salvas`}
            </p>
          </div>
          <Link to="/locais" className="text-sm font-semibold link-underline">
            Adicionar mais locais
          </Link>
        </div>

        <div className="mt-5">
          {!carregandoFavoritos && favoritos.length === 0 &&
          <EmptyState
            title="Seu roteiro está vazio"
            description="Salve locais nas fichas ou use um roteiro temático pronto para começar."
            action={
            <Link
              to="/roteiros"
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
              
                  Ver roteiros prontos
                </Link>
            } />

          }

          <ol className="space-y-3">
            {favoritos.map((favorito, index) =>
            <li key={favorito.id} className="card-soft flex items-center gap-4 p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-sm text-primary-foreground">
                  {index + 1}
                </span>
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                  <Image src={favorito.local_foto} alt={favorito.local_nome} className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                  to="/locais/$localId"
                  params={{ localId: favorito.local_id }}
                  className="font-heading text-lg leading-tight hover:underline">
                  
                    {favorito.local_nome}
                  </Link>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
                    <span>{CATEGORY_LABELS[favorito.local_categoria] || "Espaço cultural"}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" aria-hidden="true" /> {favorito.local_regiao}
                    </span>
                  </p>
                </div>
                <button
                type="button"
                onClick={() => remover(favorito)}
                aria-label={`Remover ${favorito.local_nome} do roteiro`}
                className="rounded-full p-2 text-muted-foreground transition hover:bg-secondary hover:text-destructive">
                
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            )}
          </ol>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="minhas-necessidades">
        <h2 id="minhas-necessidades" className="text-3xl">Minhas necessidades</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {!carregandoNecessidades && necessidades.length === 0 &&
          <div className="sm:col-span-2">
              <EmptyState
              title="Você ainda não publicou necessidades"
              description="Conte o que você precisa para ir a um espaço cultural e receba propostas."
              action={
              <Link
                to="/mural"
                className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
                
                    Ir ao mural
                  </Link>
              } />
            
            </div>
          }
          {necessidades.map((necessidade) =>
          <NeedCard key={necessidade.id} necessidade={necessidade} />
          )}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="minhas-propostas">
        <h2 id="minhas-propostas" className="text-3xl">Propostas que enviei</h2>
        <div className="mt-5 space-y-3">
          {propostas.length === 0 &&
          <p className="rounded-2xl border border-dashed border-border p-5 text-sm text-muted-foreground">
              Você ainda não enviou propostas. No mural, guias e usuários podem responder às
              necessidades publicadas.
            </p>
          }
          {propostas.map((proposta) =>
          <div key={proposta.id} className="card-soft p-5">
              <p className="text-sm">{proposta.mensagem}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                Condição: {proposta.condicao === "pago" ? proposta.valor || "pago" : proposta.condicao}
                {proposta.disponibilidade ? ` · ${proposta.disponibilidade}` : ""}
              </p>
              <Link
              to="/mural/$necessidadeId"
              params={{ necessidadeId: proposta.necessidade_id }}
              className="mt-2 inline-block text-xs font-semibold link-underline">
              
                Ver a necessidade
              </Link>
            </div>
          )}
        </div>
      </section>

      {user?.role === "admin" && <CommunityInsights />}
    </div>);

}