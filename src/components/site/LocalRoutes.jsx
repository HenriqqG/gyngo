import { Link } from "@tanstack/react-router";
import RouteCard from "@/components/cards/RouteCard";
import { useCollection } from "@/lib/data";

export default function LocalRoutes({ localNome }) {
  const { items, loading } = useCollection("Roteiro", {}, { sort: "titulo", limit: 50 });
  const encontrados = items.filter((roteiro) =>
    (roteiro.paradas || []).some((parada) => parada.local_nome === localNome)
  );

  return (
    <section aria-labelledby="roteiros-local">
      <h2 id="roteiros-local" className="text-2xl">
        Roteiros que passam por aqui
      </h2>
      <div className="mt-4">
        {loading && <div className="h-32 animate-pulse rounded-2xl bg-muted/60" />}
        {!loading && encontrados.length === 0 && (
          <p className="rounded-2xl border border-dashed border-border p-5 text-sm text-muted-foreground">
            Este local ainda não faz parte de um roteiro publicado.
          </p>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          {encontrados.slice(0, 2).map((roteiro) => (
            <RouteCard key={roteiro.id} roteiro={roteiro} />
          ))}
        </div>
      </div>
      <Link
        to="/roteiros"
        className="mt-4 inline-block text-sm font-semibold link-underline"
      >
        Ver todos os roteiros
      </Link>
    </section>
  );
}