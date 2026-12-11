import { useState } from "react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { CONDICAO_LABELS } from "@/lib/labels";

const CAMPO =
  "mt-1 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary";

export default function ProposalForm({ necessidadeId, onCreated }) {
  const { user, isAuthenticated, navigateToLogin } = useAuth();
  const [enviando, setEnviando] = useState(false);
  const [form, setForm] = useState({
    mensagem: "",
    condicao: "voluntario",
    valor: "",
    disponibilidade: "",
  });

  if (!isAuthenticated) {
    return (
      <button
        type="button"
        onClick={() => navigateToLogin()}
        className="mt-4 w-full rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
      >
        Entrar para enviar uma proposta
      </button>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    if (!form.mensagem.trim()) return;
    setEnviando(true);
    try {
      await base44.entities.Proposta.create({
        necessidade_id: necessidadeId,
        autor_nome: user?.full_name || "Guia",
        mensagem: form.mensagem.trim(),
        condicao: form.condicao,
        valor: form.condicao === "pago" ? form.valor : "",
        disponibilidade: form.disponibilidade.trim(),
      });
      toast.success("Proposta enviada.");
      setForm({ mensagem: "", condicao: "voluntario", valor: "", disponibilidade: "" });
      onCreated?.();
    } catch {
      toast.error("Não foi possível enviar a proposta agora.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-4 space-y-3">
      <div>
        <label htmlFor="proposta-mensagem" className="text-sm font-semibold">
          Sua proposta
        </label>
        <textarea
          id="proposta-mensagem"
          required
          rows={4}
          maxLength={600}
          value={form.mensagem}
          onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
          placeholder="Conte como você pode ajudar, sua experiência e o que está incluído."
          className={CAMPO}
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="proposta-condicao" className="text-sm font-semibold">
            Condição
          </label>
          <select
            id="proposta-condicao"
            value={form.condicao}
            onChange={(e) => setForm({ ...form, condicao: e.target.value })}
            className={CAMPO}
          >
            {Object.entries(CONDICAO_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="proposta-valor" className="text-sm font-semibold">
            Valor (se pago)
          </label>
          <input
            id="proposta-valor"
            value={form.valor}
            onChange={(e) => setForm({ ...form, valor: e.target.value })}
            placeholder="Ex.: R$ 80 por período"
            disabled={form.condicao !== "pago"}
            className={`${CAMPO} disabled:opacity-50`}
          />
        </div>
      </div>
      <div>
        <label htmlFor="proposta-disponibilidade" className="text-sm font-semibold">
          Disponibilidade
        </label>
        <input
          id="proposta-disponibilidade"
          value={form.disponibilidade}
          onChange={(e) => setForm({ ...form, disponibilidade: e.target.value })}
          placeholder="Ex.: terças e quintas, à tarde"
          className={CAMPO}
        />
      </div>
      <button
        type="submit"
        disabled={enviando || !form.mensagem.trim()}
        className="w-full rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-50"
      >
        {enviando ? "Enviando…" : "Enviar proposta"}
      </button>
    </form>
  );
}