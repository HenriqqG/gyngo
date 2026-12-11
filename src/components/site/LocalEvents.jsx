import { Link } from "@tanstack/react-router";
import { CalendarDays } from "lucide-react";
import EventCard from "@/components/cards/EventCard";
import { useCollection } from "@/lib/data";

export default function LocalEvents({ localNome }) {
  const { items, loading } = useCollection(
    "Evento",
    { local_nome: localNome },
    { sort: "data", limit: 10 }
  );

  return (
    <section aria-labelledby="eventos-local">
      <h2 id="eventos-local" className="text-2xl">
        Programação neste espaço
      </h2>
      <div className="mt-4 space-y-3">
        {loading && <div className="h-24 animate-pulse rounded-2xl bg-muted/60" />}
        {!loading && items.length === 0 && (
          <p className="rounded-2xl border border-dashed border-border p-5 text-sm text-muted-foreground">
            Nenhum evento cadastrado para este local nas próximas semanas.
          </p>
        )}
        {items.map((evento) => (
          <EventCard key={evento.id} evento={evento} />
        ))}
      </div>
      <Link
        to="/agenda"
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold link-underline"
      >
        <CalendarDays className="h-4 w-4" aria-hidden="true" /> Ver a agenda completa
      </Link>
    </section>
  );
}