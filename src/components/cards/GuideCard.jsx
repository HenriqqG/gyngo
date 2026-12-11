import { Link } from "@tanstack/react-router";
import { BadgeCheck, Star, Languages } from "lucide-react";
import { Image } from "@/components/ui/image";

export default function GuideCard({ guia }) {
  return (
    <Link
      to="/guias/$guiaId"
      params={{ guiaId: guia.id }}
      className="card-soft group flex flex-col gap-4 p-5 transition hover:-translate-y-0.5"
    >
      <div className="flex items-center gap-3">
        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-muted">
          <Image
            src={guia.foto}
            alt={`Retrato de ${guia.nome}`}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 font-heading text-lg leading-tight">
            {guia.nome}
            {guia.verificado && (
              <BadgeCheck className="h-4 w-4 shrink-0 text-accent" aria-label="Guia verificado" />
            )}
          </p>
          <p className="text-xs text-muted-foreground">{guia.atuacao}</p>
        </div>
      </div>
      <p className="line-clamp-2 text-sm text-muted-foreground">{guia.apresentacao}</p>
      <div className="flex flex-wrap gap-1.5">
        {(guia.areas || []).slice(0, 3).map((area) => (
          <span key={area} className="rounded-full bg-secondary px-2.5 py-1 text-xs">
            {area}
          </span>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Star className="h-3.5 w-3.5 fill-accent text-accent" aria-hidden="true" />
          <strong className="font-semibold text-foreground">
            {Number(guia.avaliacao_media || 0).toFixed(1)}
          </strong>
          ({guia.total_avaliacoes || 0})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Languages className="h-3.5 w-3.5" aria-hidden="true" />
          {(guia.idiomas || []).join(", ")}
        </span>
      </div>
    </Link>
  );
}