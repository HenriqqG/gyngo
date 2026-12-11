import { Link } from "@tanstack/react-router";
import { Clock, MapPin } from "lucide-react";

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

export function formatEventDate(iso) {
  if (!iso) return { dia: "--", mes: "---" };
  const [ano, mes, dia] = iso.split("-");
  if (!mes || !dia) return { dia: "--", mes: "---" };
  return { dia, mes: MESES[Number(mes) - 1] || "---", ano };
}

export default function EventCard({ evento }) {
  const { dia, mes } = formatEventDate(evento.data);
  return (
    <article className="card-soft flex gap-4 p-4">
      <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-secondary text-center">
        <span className="font-heading text-2xl leading-none">{dia}</span>
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {mes}
        </span>
      </div>
      <div className="min-w-0">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent">
          {evento.categoria}
        </p>
        <h3 className="mt-1 text-base leading-snug">
          {evento.local_id ? (
            <Link to="/agenda" className="hover:underline">
              {evento.titulo}
            </Link>
          ) : (
            evento.titulo
          )}
        </h3>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {evento.horario}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {evento.local_nome}
          </span>
          <span>{evento.gratuito ? "Gratuito" : evento.valor || "Ver valor"}</span>
        </div>
      </div>
    </article>
  );
}