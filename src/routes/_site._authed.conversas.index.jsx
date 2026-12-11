import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, Plus } from "lucide-react";
import ConversaCard from "@/components/chat/ConversaCard";
import NovaConversaDialog from "@/components/chat/NovaConversaDialog";
import { useAuth } from "@/lib/AuthContext";
import { useCollection } from "@/lib/data";

export const Route = createFileRoute("/_site/_authed/conversas/")({
  head: () => ({
    meta: [
      { title: "Conversas — Gyngô" },
      {
        name: "description",
        content:
          "Converse com outras pessoas da comunidade do Gyngô e combine visitas, companhia e roteiros acessíveis.",
      },
    ],
  }),
  component: ConversasPage,
});

function ConversasPage() {
  const { user } = useAuth();
  const { items, loading } = useCollection(
    "Conversa",
    user?.id ? { participantes: user.id } : {},
    { sort: "-updated_date", limit: 50 }
  );

  return (
    <div className="shell max-w-3xl py-8 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Conexões</p>
          <h1 className="mt-2 text-4xl sm:text-5xl">Conversas</h1>
          <p className="mt-3 max-w-lg text-sm text-muted-foreground">
            Combine uma visita, peça companhia ou tire dúvidas direto com outras pessoas da
            comunidade.
          </p>
        </div>
        <NovaConversaDialog>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Nova conversa
          </button>
        </NovaConversaDialog>
      </div>

      <div className="mt-7 space-y-3">
        {loading && <p className="text-sm text-muted-foreground">Carregando conversas…</p>}

        {!loading && items.length === 0 && (
          <div className="rounded-3xl border border-dashed border-border bg-card/60 px-6 py-12 text-center">
            <MessageCircle className="mx-auto h-8 w-8 text-water" aria-hidden="true" />
            <p className="mt-3 font-heading text-2xl">Nenhuma conversa ainda</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Comece por uma pessoa da comunidade. Quem tem perfil de visita aparece na lista.
            </p>
            <p className="mt-4 text-sm">
              <Link to="/mural" className="link-underline">
                Ou veja quem está pedindo companhia no mural
              </Link>
            </p>
          </div>
        )}

        {items.map((conversa) => (
          <ConversaCard key={conversa.id} conversa={conversa} meuId={user?.id} />
        ))}
      </div>
    </div>
  );
}