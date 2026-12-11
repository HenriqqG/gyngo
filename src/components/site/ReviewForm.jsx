import { useState } from "react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";

export default function ReviewForm({ alvoId, alvoNome, onCreated }) {
  const { user, isAuthenticated, navigateToLogin } = useAuth();
  const [nota, setNota] = useState(5);
  const [comentario, setComentario] = useState("");
  const [enviando, setEnviando] = useState(false);

  if (!isAuthenticated) {
    return (
      <button
        type="button"
        onClick={() => navigateToLogin()}
        className="mt-4 w-full rounded-full border border-border px-4 py-2.5 text-sm font-semibold"
      >
        Entrar para avaliar
      </button>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    if (!comentario.trim()) return;
    setEnviando(true);
    try {
      await base44.entities.Avaliacao.create({
        alvo_tipo: "guia",
        alvo_id: alvoId,
        alvo_nome: alvoNome,
        autor_nome: user?.full_name || "Visitante",
        nota,
        comentario: comentario.trim(),
      });
      setComentario("");
      setNota(5);
      toast.success("Avaliação publicada. Obrigado!");
      onCreated?.();
    } catch {
      toast.error("Não foi possível publicar a avaliação agora.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-5 border-t border-border pt-4">
      <p className="text-sm font-semibold">Avaliar este guia</p>
      <div className="mt-2 flex gap-1" role="group" aria-label="Nota de 1 a 5">
        {[1, 2, 3, 4, 5].map((valor) => (
          <button
            key={valor}
            type="button"
            onClick={() => setNota(valor)}
            aria-label={`Nota ${valor}`}
            aria-pressed={nota === valor}
            className={`text-xl leading-none ${valor <= nota ? "text-accent" : "text-muted-foreground/40"}`}
          >
            ★
          </button>
        ))}
      </div>
      <label htmlFor="comentario-avaliacao" className="sr-only">
        Comentário
      </label>
      <textarea
        id="comentario-avaliacao"
        value={comentario}
        onChange={(e) => setComentario(e.target.value)}
        rows={3}
        maxLength={600}
        placeholder="Como foi a visita?"
        className="mt-3 w-full rounded-xl border border-border bg-background p-3 text-sm outline-none focus:border-primary"
      />
      <button
        type="submit"
        disabled={enviando || !comentario.trim()}
        className="mt-2 w-full rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-50"
      >
        {enviando ? "Publicando…" : "Publicar avaliação"}
      </button>
    </form>
  );
}