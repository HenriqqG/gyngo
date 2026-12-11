import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useAuth } from "@/lib/AuthContext";
import { listarComunidade } from "@/lib/comunidade-fns";
import { abrirConversa, iniciais } from "@/lib/chat";

export default function NovaConversaDialog({ children }) {
  const { user } = useAuth();
  const carregar = useServerFn(listarComunidade);
  const navigate = useNavigate();
  const [aberto, setAberto] = useState(false);
  const [pessoas, setPessoas] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [abrindo, setAbrindo] = useState(null);

  useEffect(() => {
    if (!aberto) return;
    let ativo = true;
    setCarregando(true);
    carregar()
      .then((lista) => ativo && setPessoas(lista || []))
      .catch(() => ativo && setPessoas([]))
      .finally(() => ativo && setCarregando(false));
    return () => {
      ativo = false;
    };
  }, [aberto, carregar]);

  const iniciar = async (pessoa) => {
    setAbrindo(pessoa.id);
    try {
      const conversa = await abrirConversa({
        meuId: user.id,
        meuNome: user.full_name?.split(" ")[0] || "Você",
        outroId: pessoa.id,
        outroNome: pessoa.nome,
      });
      setAberto(false);
      navigate({ to: "/conversas/$conversaId", params: { conversaId: conversa.id } });
    } finally {
      setAbrindo(null);
    }
  };

  return (
    <Dialog open={aberto} onOpenChange={setAberto}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[80vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">Nova conversa</DialogTitle>
          <DialogDescription>
            Pessoas da comunidade que preencheram o perfil de visita.
          </DialogDescription>
        </DialogHeader>

        {carregando && <p className="py-6 text-sm text-muted-foreground">Carregando pessoas…</p>}

        {!carregando && pessoas.length === 0 && (
          <p className="py-6 text-sm text-muted-foreground">
            Ainda não há outras pessoas com perfil preenchido. Convide alguém para fazer parte.
          </p>
        )}

        <ul className="divide-y divide-border/60">
          {pessoas.map((pessoa) => (
            <li key={pessoa.id}>
              <button
                type="button"
                onClick={() => iniciar(pessoa)}
                disabled={abrindo === pessoa.id}
                className="flex w-full items-center gap-3 py-3 text-left transition hover:opacity-80 disabled:opacity-50"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold">
                  {iniciais(pessoa.nome)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{pessoa.nome}</span>
                  {pessoa.interesses.length > 0 && (
                    <span className="block truncate text-xs text-muted-foreground">
                      {pessoa.interesses.join(" · ")}
                    </span>
                  )}
                </span>
                <MessageCircle className="h-4 w-4 text-water" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}