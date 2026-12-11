import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MapPin, Clock, Ticket, Phone, Globe, Users } from "lucide-react";
import AccessibilitySheet from "@/components/site/AccessibilitySheet";
import FavoriteButton from "@/components/site/FavoriteButton";
import LocalEvents from "@/components/site/LocalEvents";
import LocalRoutes from "@/components/site/LocalRoutes";
import { Image } from "@/components/ui/image";
import { useRecord } from "@/lib/data";
import { CATEGORY_LABELS, NIVEL_LABELS } from "@/lib/labels";

export const Route = createFileRoute("/_site/locais/$localId")({
  component: LocalPage,
});

function LocalPage() {
  const { localId } = Route.useParams();
  const { record: local, loading } = useRecord("Local", localId);

  if (loading) {
    return (
      <div className="shell py-16">
        <div className="h-72 animate-pulse rounded-3xl bg-muted/70" />
      </div>
    );
  }

  if (!local) {
    return (
      <div className="shell py-20 text-center">
        <h1 className="text-3xl">Local não encontrado</h1>
        <p className="mt-3 text-muted-foreground">
          O endereço pode ter mudado. Volte para a lista de espaços culturais.
        </p>
        <Link
          to="/locais"
          className="mt-6 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Ver todos os locais
        </Link>
      </div>
    );
  }

  return (
    <div className="shell py-10">
      <Link to="/locais" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar para os locais
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="eyebrow">{CATEGORY_LABELS[local.categoria]}</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">{local.nome}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{local.descricao}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold">
              {local.regiao}
            </span>
            <span className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold">
              {NIVEL_LABELS[local.nivel_acessibilidade]}
            </span>
            {local.gratuito && (
              <span className="rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
                Entrada gratuita
              </span>
            )}
          </div>
          <p className="mt-6 leading-relaxed">{local.sobre}</p>
          <div className="mt-6">
            <FavoriteButton local={local} />
          </div>
        </div>

        <div className="overflow-hidden rounded-[1.5rem] border border-border bg-muted">
          <Image
            src={local.foto}
            alt={local.foto_alt || local.nome}
            className="h-full max-h-[26rem] w-full object-cover"
          />
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <section aria-labelledby="informacoes" className="card-soft p-6">
          <h2 id="informacoes" className="text-2xl">
            Informações da visita
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <dt className="font-semibold">Endereço</dt>
                <dd className="text-muted-foreground">{local.endereco}</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <dt className="font-semibold">Horários</dt>
                <dd className="text-muted-foreground">{local.horarios}</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Ticket className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <dt className="font-semibold">Entrada</dt>
                <dd className="text-muted-foreground">{local.entrada}</dd>
              </div>
            </div>
            {local.contato && (
              <div className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="font-semibold">Contato</dt>
                  <dd className="text-muted-foreground">{local.contato}</dd>
                </div>
              </div>
            )}
            {local.site && (
              <div className="flex gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="font-semibold">Site</dt>
                  <dd>
                    <a
                      href={local.site}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all text-muted-foreground link-underline"
                    >
                      {local.site}
                    </a>
                  </dd>
                </div>
              </div>
            )}
          </dl>

          <div className="mt-6 rounded-xl bg-secondary/70 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Users className="h-4 w-4 text-accent" aria-hidden="true" /> Quer ir com um guia?
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Publique sua necessidade no mural e receba propostas de guias verificados, inclusive
              para acompanhamento, Libras e roteiros sob medida.
            </p>
            <Link
              to="/mural"
              className="mt-3 inline-block rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
            >
              Publicar uma necessidade
            </Link>
          </div>
        </section>

        <AccessibilitySheet local={local} />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <LocalEvents localNome={local.nome} />
        <LocalRoutes localNome={local.nome} />
      </div>
    </div>
  );
}