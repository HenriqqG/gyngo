import { Users } from "lucide-react";
import { useCollection } from "@/lib/data";
import { NECESSIDADES } from "@/lib/perfil";

/** Resumo dos perfis declarados: o que a equipe do projeto consegue aprender. */
export default function CommunityInsights() {
  const { items, loading } = useCollection("PerfilUsuario", {}, { limit: 200 });

  const total = items.length;
  const porNecessidade = NECESSIDADES.map((n) => ({
    label: n.label,
    quantidade: items.filter((p) => (p.acessibilidades || []).includes(n.id)).length,
  }))
    .filter((n) => n.quantidade > 0)
    .sort((a, b) => b.quantidade - a.quantidade);

  const interesses = Object.entries(
    items.reduce((acc, p) => {
      (p.interesses || []).forEach((i) => {
        acc[i] = (acc[i] || 0) + 1;
      });
      return acc;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  return (
    <section className="mt-12" aria-labelledby="perfis-comunidade">
      <h2 id="perfis-comunidade" className="text-3xl">
        Perfis da comunidade
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        Resumo anônimo do que as pessoas declararam. Só administradores veem esta visão.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="card-soft p-6">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-water">
            <Users className="h-4 w-4" aria-hidden="true" /> Perfis preenchidos
          </p>
          <p className="mt-2 font-heading text-5xl text-primary">{loading ? "—" : total}</p>
        </div>

        <div className="card-soft p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-water">
            Necessidades mais declaradas
          </p>
          {loading && <p className="mt-2 text-sm text-muted-foreground">Carregando…</p>}
          {!loading && porNecessidade.length === 0 && (
            <p className="mt-2 text-sm text-muted-foreground">
              Ainda não há necessidades declaradas.
            </p>
          )}
          <ul className="mt-2 space-y-1.5 text-sm">
            {porNecessidade.map((n) => (
              <li key={n.label} className="flex items-center justify-between gap-3">
                <span>{n.label}</span>
                <span className="font-semibold tabular-nums text-primary">{n.quantidade}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {!loading && interesses.length > 0 && (
        <div className="card-soft mt-4 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-water">
            Interesses da comunidade
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {interesses.map(([nome, quantidade]) => (
              <span key={nome} className="rounded-full bg-secondary px-3 py-1.5 text-xs">
                {nome} · {quantidade}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}