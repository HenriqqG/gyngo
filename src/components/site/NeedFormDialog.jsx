import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { NECESSIDADE_CATEGORIES, REGIOES } from "@/lib/labels";

const CAMPO =
  "mt-1 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary";

export default function NeedFormDialog({ onCreated }) {
  const { user, isAuthenticated, navigateToLogin } = useAuth();
  const [open, setOpen] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [form, setForm] = useState({
    titulo: "",
    categoria: "acompanhamento",
    descricao: "",
    regiao: "Setor Central",
    data_desejada: "",
    pessoas: 1,
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const abrir = () => {
    if (!isAuthenticated) {
      navigateToLogin();
      return;
    }
    setOpen(true);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.titulo.trim() || !form.descricao.trim()) return;
    setEnviando(true);
    try {
      await base44.entities.Necessidade.create({
        titulo: form.titulo.trim(),
        categoria: form.categoria,
        descricao: form.descricao.trim(),
        regiao: form.regiao,
        data_desejada: form.data_desejada || undefined,
        pessoas: Number(form.pessoas) || 1,
        autor_nome: user?.full_name || "Visitante",
        status: "aberta",
        respostas: 0,
      });
      toast.success("Necessidade publicada no mural.");
      setOpen(false);
      setForm({
        titulo: "",
        categoria: "acompanhamento",
        descricao: "",
        regiao: "Setor Central",
        data_desejada: "",
        pessoas: 1,
      });
      onCreated?.();
    } catch {
      toast.error("Não foi possível publicar agora. Tente novamente.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={abrir}
        className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
      >
        <Plus className="h-4 w-4" aria-hidden="true" /> Publicar necessidade
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-foreground/40 p-4 sm:items-center">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-publicar"
            className="my-8 w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="titulo-publicar" className="text-2xl">
                  Publicar uma necessidade
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Conte o que você precisa. Guias e outros usuários poderão responder.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar"
                className="rounded-full p-1.5 text-muted-foreground hover:bg-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={submit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="necessidade-titulo" className="text-sm font-semibold">
                  Título
                </label>
                <input
                  id="necessidade-titulo"
                  required
                  maxLength={120}
                  value={form.titulo}
                  onChange={(e) => setForm({ ...form, titulo: e.target.value })}
                  placeholder="Ex.: Preciso de acompanhante para visitar um museu"
                  className={CAMPO}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="necessidade-categoria" className="text-sm font-semibold">
                    Categoria
                  </label>
                  <select
                    id="necessidade-categoria"
                    value={form.categoria}
                    onChange={(e) => setForm({ ...form, categoria: e.target.value })}
                    className={CAMPO}
                  >
                    {NECESSIDADES_OPCOES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="necessidade-regiao" className="text-sm font-semibold">
                    Região
                  </label>
                  <select
                    id="necessidade-regiao"
                    value={form.regiao}
                    onChange={(e) => setForm({ ...form, regiao: e.target.value })}
                    className={CAMPO}
                  >
                    {REGIOES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="necessidade-descricao" className="text-sm font-semibold">
                  O que você precisa
                </label>
                <textarea
                  id="necessidade-descricao"
                  required
                  rows={4}
                  maxLength={800}
                  value={form.descricao}
                  onChange={(e) => setForm({ ...form, descricao: e.target.value })}
                  placeholder="Descreva a data, o local e o tipo de apoio que você precisa."
                  className={CAMPO}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="necessidade-data" className="text-sm font-semibold">
                    Data desejada
                  </label>
                  <input
                    id="necessidade-data"
                    type="date"
                    value={form.data_desejada}
                    onChange={(e) => setForm({ ...form, data_desejada: e.target.value })}
                    className={CAMPO}
                  />
                </div>
                <div>
                  <label htmlFor="necessidade-pessoas" className="text-sm font-semibold">
                    Quantas pessoas
                  </label>
                  <input
                    id="necessidade-pessoas"
                    type="number"
                    min="1"
                    max="200"
                    value={form.pessoas}
                    onChange={(e) => setForm({ ...form, pessoas: e.target.value })}
                    className={CAMPO}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-border px-4 py-2.5 text-sm font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={enviando}
                  className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
                >
                  {enviando ? "Publicando…" : "Publicar no mural"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

const NECESSIDADES_OPCOES = NECESSIDADE_CATEGORIES;