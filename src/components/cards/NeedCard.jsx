import { Link } from "@tanstack/react-router";
import { MapPin, CalendarDays, MessageSquare, Users } from "lucide-react";
import { NECESSIDADE_LABELS, STATUS_NECESSIDADE_LABELS, formatDate } from "@/lib/labels";

const STATUS_STYLE = {
  aberta: "bg-primary/10 text-primary",
  em_conversa: "bg-accent/15 text-accent",
  atendida: "bg-muted text-muted-foreground",
};

export default function NeedCard({ necessidade }) {
  return (
    <Link
      to="/mural/$necessidadeId"
      params={{ necessidadeId: necessidade.id }}
      className="card-soft block p-5 transition hover:-translate-y-0.5"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-secondary px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.1em]">
          {NECESSIDADE_LABELS[necessidade.categoria] || "Necessidade"}
        </span>
        <span
          className={`rounded-full px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.1em] ${
            STATUS_STYLE[necessidade.status] || STATUS_STYLE.aberta
          }`}
        >
          {STATUS_NECESSIDADE_LABELS[necessidade.status] || "Aberta"}
        </span>
      </div>
      <h3 className="mt-3 text-lg leading-snug">{necessidade.titulo}</h3>
      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{necessidade.descricao}</p>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {necessidade.regiao}
        </span>
        {necessidade.data_desejada && (
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            {formatDate(necessidade.data_desejada)}
          </span>
        )}
        {necessidade.pessoas > 1 && (
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            {necessidade.pessoas} pessoas
          </span>
        )}
        <span className="inline-flex items-center gap-1.5">
          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
          {necessidade.respostas || 0} propostas
        </span>
      </div>
    </Link>
  );
}