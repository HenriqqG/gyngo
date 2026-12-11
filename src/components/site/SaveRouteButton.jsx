import { useState } from "react";
import { toast } from "sonner";
import { BookmarkPlus } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";

export default function SaveRouteButton({ locais, roteiroTitulo }) {
  const { user, isAuthenticated, navigateToLogin } = useAuth();
  const [salvando, setSalvando] = useState(false);

  const salvar = async () => {
    if (!isAuthenticated) {
      navigateToLogin();
      return;
    }
    if (!locais.length) {
      toast.error("Este roteiro ainda não tem locais cadastrados para salvar.");
      return;
    }
    setSalvando(true);
    try {
      const existentes = await base44.entities.Favorito.filter(
        { created_by_id: user.id },
        { limit: 100 }
      );
      const lista = Array.isArray(existentes) ? existentes : existentes?.items ?? [];
      const ids = new Set(lista.map((favorito) => favorito.local_id));
      const novos = locais
        .filter((local) => !ids.has(local.id))
        .map((local, index) => ({
          local_id: local.id,
          local_nome: local.nome,
          local_categoria: local.categoria,
          local_regiao: local.regiao,
          local_foto: local.foto,
          ordem: index + 1,
        }));
      if (novos.length === 0) {
        toast.info("As paradas deste roteiro já estão no seu roteiro.");
      } else {
        await base44.entities.Favorito.bulkCreate(novos);
        toast.success(`Paradas de “${roteiroTitulo}” salvas no seu roteiro.`);
      }
    } catch {
      toast.error("Não foi possível salvar o roteiro agora.");
    } finally {
      setSalvando(false);
    }
  };

  return (
    <button
      type="button"
      onClick={salvar}
      disabled={salvando}
      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
    >
      <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
      {salvando ? "Salvando…" : "Salvar paradas no meu roteiro"}
    </button>
  );
}