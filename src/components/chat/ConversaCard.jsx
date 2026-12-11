import { Link } from "@tanstack/react-router";
import { iniciais, nomeDoOutro } from "@/lib/chat";

export default function ConversaCard({ conversa, meuId }) {
  const nome = nomeDoOutro(conversa, meuId);
  const previa = conversa.ultima_mensagem || "Conversa iniciada";

  return (
    <Link
      to="/conversas/$conversaId"
      params={{ conversaId: conversa.id }}
      className="flex items-center gap-3 rounded-3xl border border-border/70 bg-card p-4 transition hover:border-primary/30"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary font-semibold">
        {iniciais(nome)}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-heading text-lg leading-tight">{nome}</span>
        <span className="mt-0.5 block truncate text-sm text-muted-foreground">{previa}</span>
      </span>
    </Link>
  );
}