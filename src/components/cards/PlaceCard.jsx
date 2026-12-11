import { Link } from "@tanstack/react-router";
import { MapPin, Accessibility, Ticket } from "lucide-react";
import { Image } from "@/components/ui/image";
import { CATEGORY_LABELS } from "@/lib/labels";

export default function PlaceCard({ local }) {
  const acessivel = local.nivel_acessibilidade === "alta" || local.nivel_acessibilidade === "media";
  return (
    <Link
      to="/locais/$localId"
      params={{ localId: local.id }}
      className="group card-soft flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-[0_28px_60px_-38px_rgba(20,40,34,0.5)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={local.foto}
          alt={local.foto_alt || local.nome}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-background/95 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-foreground">
          {CATEGORY_LABELS[local.categoria] || "Espaço cultural"}
        </span>
        {local.gratuito && (
          <span className="absolute right-3 top-3 rounded-full bg-primary px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-primary-foreground">
            Gratuito
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg leading-snug">{local.nome}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{local.descricao}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {local.regiao}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
            {local.entrada || (local.gratuito ? "Entrada gratuita" : "Ver valor")}
          </span>
          {acessivel && (
            <span className="inline-flex items-center gap-1.5 font-medium text-primary">
              <Accessibility className="h-3.5 w-3.5" aria-hidden="true" />
              {local.nivel_acessibilidade === "alta" ? "Alta acessibilidade" : "Acessibilidade parcial"}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}