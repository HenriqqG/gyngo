import { Link } from "@tanstack/react-router";
import { Clock, Footprints, Accessibility } from "lucide-react";
import { Image } from "@/components/ui/image";

export default function RouteCard({ roteiro }) {
  const paradas = roteiro.paradas || [];
  return (
    <Link
      to="/roteiros/$roteiroId"
      params={{ roteiroId: roteiro.id }}
      className="card-soft group flex flex-col overflow-hidden transition hover:-translate-y-0.5"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <Image
          src={roteiro.capa}
          alt={roteiro.titulo}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-background/95 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em]">
          {roteiro.tema}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg leading-snug">{roteiro.titulo}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{roteiro.resumo}</p>
        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1.5 pt-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Footprints className="h-3.5 w-3.5" aria-hidden="true" />
            {paradas.length} paradas
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {roteiro.duracao}
          </span>
          {roteiro.acessivel && (
            <span className="inline-flex items-center gap-1.5 font-medium text-primary">
              <Accessibility className="h-3.5 w-3.5" aria-hidden="true" />
              Acessível
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}