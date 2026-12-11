import { Link } from "@tanstack/react-router";
import { Accessibility, Pencil } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useCollection } from "@/lib/data";
import { rotuloNecessidade } from "@/lib/perfil";

export default function PerfilResumo() {
  const { user } = useAuth();
  const { items, loading } = useCollection(
    "PerfilUsuario",
    user?.id ? { created_by_id: user.id } : {},
    { limit: 1 }
  );
  const perfil = items[0];

  return (
    <section className="mt-10" aria-labelledby="meu-perfil">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="meu-perfil" className="text-3xl">
            Meu perfil de visita
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            É com base nele que destacamos os espaços que atendem você.
          </p>
        </div>
        <Link to="/perfil" className="inline-flex items-center gap-1.5 text-sm font-semibold link-underline">
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          {perfil ? "Editar perfil" : "Completar perfil"}
        </Link>
      </div>

      <div className="card-soft mt-5 p-6">
        {loading && <p className="text-sm text-muted-foreground">Carregando…</p>}

        {!loading && !perfil && (
          <p className="text-sm text-muted-foreground">
            Você ainda não contou suas necessidades de acesso. Leva menos de um minuto e muda o que
            aparece no app.
          </p>
        )}

        {!loading && perfil && (
          <div className="space-y-3">
            {(perfil.cidade || perfil.pais) && (
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Onde está:</span>{" "}
                {[perfil.cidade, perfil.pais].filter(Boolean).join(", ")}
              </p>
            )}
            {perfil.linguas?.length > 0 && (
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Línguas:</span>{" "}
                {perfil.linguas.join(", ")}
              </p>
            )}
            {perfil.acessibilidades?.length > 0 ? (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-water">
                  Necessidades de acesso
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {perfil.acessibilidades.map((id) => (
                    <span key={id} className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs">
                      <Accessibility className="h-3 w-3" aria-hidden="true" />
                      {rotuloNecessidade(id)}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Nenhuma necessidade de acesso marcada.
              </p>
            )}

            {perfil.interesses?.length > 0 && (
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Interesses:</span>{" "}
                {perfil.interesses.join(", ")}
              </p>
            )}
            {perfil.regioes?.length > 0 && (
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Regiões:</span>{" "}
                {perfil.regioes.join(", ")}
              </p>
            )}
            {perfil.observacoes && (
              <p className="rounded-2xl bg-secondary/60 px-4 py-3 text-sm">{perfil.observacoes}</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}