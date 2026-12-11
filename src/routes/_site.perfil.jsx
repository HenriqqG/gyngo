import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, Save, Accessibility } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useCollection } from "@/lib/data";
import { NECESSIDADES, INTERESSES, REGIOES_PERFIL, LINGUAS, PERFIL_EVENTO } from "@/lib/perfil";

export const Route = createFileRoute("/_site/perfil")({
  head: () => ({
    meta: [
      { title: "Seu perfil de visita — Gyngô" },
      {
        name: "description",
        content:
          "Conte suas necessidades de acesso e seus interesses para o Gyngô se adaptar a você.",
      },
    ],
  }),
  component: PerfilPage,
});

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm transition ${
        active
          ? "bg-primary text-primary-foreground"
          : "bg-secondary text-foreground hover:bg-secondary/70"
      }`}
    >
      {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
      {children}
    </button>
  );
}

function Grupo({ titulo, descricao, opcoes, selecionados, onToggle }) {
  return (
    <section className="card-soft p-6">
      <h2 className="text-xl">{titulo}</h2>
      {descricao && <p className="mt-1 text-sm text-muted-foreground">{descricao}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        {opcoes.map((opcao) => (
          <Chip
            key={opcao.value}
            active={selecionados.includes(opcao.value)}
            onClick={() => onToggle(opcao.value)}
          >
            {opcao.label}
          </Chip>
        ))}
      </div>
    </section>
  );
}

function PerfilPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { items, loading, reload } = useCollection(
    "PerfilUsuario",
    { created_by_id: user?.id ?? "__visitante__" },
    { limit: 1 }
  );
  const perfil = items[0];

  const [form, setForm] = useState({
    apelido: "",
    cidade: "",
    pais: "",
    linguas: [],
    acessibilidades: [],
    interesses: [],
    regioes: [],
    observacoes: "",
  });
  const [preenchido, setPreenchido] = useState(false);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (loading || preenchido) return;
    if (perfil) {
      setForm({
        apelido: perfil.apelido || "",
        cidade: perfil.cidade || "",
        pais: perfil.pais || "",
        linguas: perfil.linguas || [],
        acessibilidades: perfil.acessibilidades || [],
        interesses: perfil.interesses || [],
        regioes: perfil.regioes || [],
        observacoes: perfil.observacoes || "",
      });
    }
    setPreenchido(true);
  }, [loading, perfil, preenchido]);

  const alternar = (campo, valor) =>
    setForm((atual) => ({
      ...atual,
      [campo]: atual[campo].includes(valor)
        ? atual[campo].filter((v) => v !== valor)
        : [...atual[campo], valor],
    }));

  const salvar = async (evento) => {
    evento.preventDefault();
    // Sem login a tela continua navegável: é a demonstração da personalização.
    if (!user?.id) {
      toast("Demonstração: suas respostas não são salvas.", {
        description: "Na versão completa elas ficam guardadas na sua conta.",
      });
      navigate({ to: "/" });
      return;
    }
    setSalvando(true);
    try {
      if (perfil) await base44.entities.PerfilUsuario.update(perfil.id, form);
      else await base44.entities.PerfilUsuario.create(form);
      toast.success("Perfil salvo. O Gyngô já está adaptado a você.");
      reload();
      window.localStorage.removeItem("gyngo-perfil-adiado");
      window.dispatchEvent(new Event(PERFIL_EVENTO));
      navigate({ to: "/locais" });
    } catch {
      toast.error("Não foi possível salvar o perfil agora.");
    } finally {
      setSalvando(false);
    }
  };

  const pular = () => {
    window.localStorage.setItem("gyngo-perfil-adiado", "1");
    navigate({ to: "/" });
  };

  return (
    <div className="shell max-w-4xl py-12">
      <p className="eyebrow">Personalização</p>
      <h1 className="mt-3 text-4xl sm:text-5xl">Seu perfil de visita</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Conte de onde você fala, as línguas que domina e o que precisa para circular pela cidade.
        As respostas ajustam os espaços que aparecem para você e ajudam a equipe do Gyngô a
        entender quem frequenta a cultura em Goiânia.
      </p>
      <p className="mt-3 max-w-2xl text-sm font-medium text-water">
        Todos os campos são opcionais. Preencha só o que fizer sentido para você.
      </p>

      <form onSubmit={salvar} className="mt-8 space-y-5">
        <section className="card-soft p-6">
          <label htmlFor="apelido" className="text-sm font-semibold">
            Como você quer ser chamado
          </label>
          <input
            id="apelido"
            value={form.apelido}
            onChange={(e) => setForm((atual) => ({ ...atual, apelido: e.target.value }))}
            placeholder={user?.full_name?.split(" ")[0] || "Seu nome"}
            className="field mt-2"
          />
        </section>

        <section className="card-soft p-6">
          <h2 className="text-xl">De onde você fala</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Ajuda a sugerir espaços perto de você e a receber visitantes na cidade.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cidade" className="text-sm font-semibold">
                Cidade
              </label>
              <input
                id="cidade"
                value={form.cidade}
                onChange={(e) => setForm((atual) => ({ ...atual, cidade: e.target.value }))}
                placeholder="Goiânia"
                className="field mt-2"
              />
            </div>
            <div>
              <label htmlFor="pais" className="text-sm font-semibold">
                País
              </label>
              <input
                id="pais"
                value={form.pais}
                onChange={(e) => setForm((atual) => ({ ...atual, pais: e.target.value }))}
                placeholder="Brasil"
                className="field mt-2"
              />
            </div>
          </div>
        </section>

        <Grupo
          titulo="Línguas que você fala"
          descricao="Serve para indicar guias e visitas no seu idioma, incluindo Libras."
          opcoes={LINGUAS.map((lingua) => ({ value: lingua, label: lingua }))}
          selecionados={form.linguas}
          onToggle={(valor) => alternar("linguas", valor)}
        />

        <Grupo
          titulo="Necessidades de acesso"
          descricao="Marque o que for necessário para você. Usamos isso para destacar espaços que realmente atendem."
          opcoes={NECESSIDADES.map((n) => ({ value: n.id, label: n.label }))}
          selecionados={form.acessibilidades}
          onToggle={(valor) => alternar("acessibilidades", valor)}
        />

        <Grupo
          titulo="O que você gosta de visitar"
          descricao="Serve para ordenar as sugestões de espaços e eventos."
          opcoes={INTERESSES.map((label) => ({ value: label, label }))}
          selecionados={form.interesses}
          onToggle={(valor) => alternar("interesses", valor)}
        />

        <Grupo
          titulo="Regiões que você costuma frequentar"
          opcoes={REGIOES_PERFIL.map((r) => ({ value: r, label: r }))}
          selecionados={form.regioes}
          onToggle={(valor) => alternar("regioes", valor)}
        />

        <section className="card-soft p-6">
          <label htmlFor="observacoes" className="text-sm font-semibold">
            Algo mais que ajude a preparar sua visita
          </label>
          <textarea
            id="observacoes"
            value={form.observacoes}
            onChange={(e) => setForm((atual) => ({ ...atual, observacoes: e.target.value }))}
            rows={3}
            placeholder="Ex.: preciso de um lugar para descansar no meio do percurso."
            className="mt-2 w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary"
          />
        </section>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={salvando}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:opacity-90 disabled:opacity-60"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            {salvando ? "Salvando…" : perfil ? "Salvar alterações" : "Salvar meu perfil"}
          </button>
          <button
            type="button"
            onClick={pular}
            className="rounded-full border border-primary/25 px-5 py-3 text-sm font-medium transition hover:bg-secondary"
          >
            Continuar sem preencher
          </button>
          {perfil && (
            <button
              type="button"
              onClick={() => navigate({ to: "/minha-area" })}
              className="rounded-full px-4 py-3 text-sm text-muted-foreground transition hover:text-foreground"
            >
              Voltar
            </button>
          )}
        </div>
      </form>

      <p className="mt-6 flex items-start gap-2 text-xs text-muted-foreground">
        <Accessibility className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        {user
          ? "Seus dados ficam vinculados à sua conta e só aparecem para você e para a equipe do Gyngô, em forma de resumo, nunca com seu e-mail."
          : "Esta é uma tela de demonstração: sem login, as respostas não são guardadas."}
      </p>
    </div>
  );
}