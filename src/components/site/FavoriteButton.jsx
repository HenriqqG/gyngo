import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";

export default function FavoriteButton({ local, className = "" }) {
  const { user, isAuthenticated, navigateToLogin } = useAuth();
  const [favorito, setFavorito] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || !user?.id || !local?.id) {
      setFavorito(null);
      return;
    }
    let active = true;
    base44.entities.Favorito
      .filter({ local_id: local.id, created_by_id: user.id }, { limit: 1 })
      .then((res) => {
        const items = Array.isArray(res) ? res : res?.items ?? [];
        if (active) setFavorito(items[0] || null);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isAuthenticated, user?.id, local?.id]);

  const toggle = async () => {
    if (!isAuthenticated) {
      navigateToLogin();
      return;
    }
    setBusy(true);
    try {
      if (favorito) {
        await base44.entities.Favorito.delete(favorito.id);
        setFavorito(null);
        toast.success("Local removido do seu roteiro.");
      } else {
        const created = await base44.entities.Favorito.create({
          local_id: local.id,
          local_nome: local.nome,
          local_categoria: local.categoria,
          local_regiao: local.regiao,
          local_foto: local.foto,
          ordem: 0,
        });
        setFavorito(created);
        toast.success("Local salvo no seu roteiro.");
      }
    } catch {
      toast.error("Não foi possível atualizar seu roteiro agora.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={busy}
      aria-pressed={Boolean(favorito)}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition disabled:opacity-60 ${
        favorito
          ? "border-accent bg-accent text-accent-foreground"
          : "border-border bg-card hover:bg-secondary"
      } ${className}`}
    >
      <Heart className={`h-4 w-4 ${favorito ? "fill-current" : ""}`} aria-hidden="true" />
      {favorito ? "No meu roteiro" : "Salvar no meu roteiro"}
    </button>
  );
}