import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Send } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import MensagemBubble from "@/components/chat/MensagemBubble";
import { useAuth } from "@/lib/AuthContext";
import { iniciais, nomeDoOutro } from "@/lib/chat";
import { useRecord } from "@/lib/data";

export const Route = createFileRoute("/_site/_authed/conversas/$conversaId")({
  head: () => ({ meta: [{ title: "Conversa — Gyngô" }] }),
  component: ConversaPage,
});

function ConversaPage() {
  const { conversaId } = Route.useParams();
  const { user } = useAuth();
  const { record: conversa, loading } = useRecord("Conversa", conversaId);
  const [mensagens, setMensagens] = useState([]);
  const [texto, setTexto] = useState("");
  const [enviando, setEnviando] = useState(false);
  const fim = useRef(null);

  useEffect(() => {
    let ativo = true;
    base44.entities.Mensagem
      .filter({ conversa_id: conversaId }, { sort: "created_date", limit: 200 })
      .then((res) => {
        const itens = Array.isArray(res) ? res : res?.items || [];
        if (ativo) setMensagens(itens);
      })
      .catch(() => ativo && setMensagens([]));

    const cancelar = base44.entities.Mensagem.subscribe((evento) => {
      if (evento?.type !== "create" || evento.data?.conversa_id !== conversaId) return;
      setMensagens((atuais) =>
        atuais.some((m) => m.id === evento.data.id) ? atuais : [...atuais, evento.data]
      );
    });

    return () => {
      ativo = false;
      if (typeof cancelar === "function") cancelar();
    };
  }, [conversaId]);

  useEffect(() => {
    fim.current?.scrollIntoView({ block: "end" });
  }, [mensagens.length]);

  const enviar = async (evento) => {
    evento.preventDefault();
    const limpo = texto.trim();
    if (!limpo || !conversa) return;
    setEnviando(true);
    try {
      const nova = await base44.entities.Mensagem.create({
        conversa_id: conversaId,
        participantes: conversa.participantes,
        autor_id: user.id,
        autor_nome: user.full_name?.split(" ")[0] || "Você",
        texto: limpo,
      });
      setMensagens((atuais) =>
        atuais.some((m) => m.id === nova.id) ? atuais : [...atuais, nova]
      );
      setTexto("");
      await base44.entities.Conversa.update(conversaId, {
        ultima_mensagem: limpo,
        ultimo_autor: user.id,
      });
    } catch {
      toast.error("Não foi possível enviar a mensagem agora.");
    } finally {
      setEnviando(false);
    }
  };

  if (loading) {
    return <div className="shell max-w-3xl py-12 text-sm text-muted-foreground">Abrindo conversa…</div>;
  }

  if (!conversa) {
    return (
      <div className="shell max-w-3xl py-12">
        <p className="font-heading text-3xl">Conversa não encontrada</p>
        <Link to="/conversas" className="mt-4 inline-block text-sm link-underline">
          Voltar para conversas
        </Link>
      </div>
    );
  }

  const nome = nomeDoOutro(conversa, user?.id);

  return (
    <div className="shell max-w-3xl pb-6">
      <div className="sticky top-[4.75rem] z-10 -mx-5 flex items-center gap-3 border-b border-border/70 bg-background/95 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8">
        <Link
          to="/conversas"
          aria-label="Voltar para conversas"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border/70"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </Link>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-semibold">
          {iniciais(nome)}
        </span>
        <p className="min-w-0 flex-1 truncate font-heading text-xl">{nome}</p>
      </div>

      <div className="flex min-h-[55vh] flex-col gap-2.5 py-5">
        {mensagens.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">
            Comece a conversa contando o que você procura.
          </p>
        )}
        {mensagens.map((mensagem) => (
          <MensagemBubble
            key={mensagem.id}
            mensagem={mensagem}
            minha={mensagem.autor_id === user?.id}
          />
        ))}
        <div ref={fim} />
      </div>

      <form
        onSubmit={enviar}
        className="sticky bottom-[4.5rem] flex items-end gap-2 rounded-3xl border border-border/70 bg-card p-2 lg:bottom-4"
      >
        <label htmlFor="mensagem" className="sr-only">
          Escreva uma mensagem
        </label>
        <textarea
          id="mensagem"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              enviar(e);
            }
          }}
          rows={1}
          maxLength={2000}
          placeholder="Escreva uma mensagem"
          className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3 py-2.5 text-sm outline-none"
        />
        <button
          type="submit"
          disabled={enviando || !texto.trim()}
          aria-label="Enviar mensagem"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition disabled:opacity-40"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}