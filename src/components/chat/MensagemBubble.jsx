import { horaCurta } from "@/lib/chat";

export default function MensagemBubble({ mensagem, minha }) {
  return (
    <div className={`flex ${minha ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-3xl px-4 py-2.5 text-sm leading-relaxed ${
          minha
            ? "rounded-br-md bg-primary text-primary-foreground"
            : "rounded-bl-md bg-card text-card-foreground"
        }`}
      >
        {!minha && (
          <p className="mb-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-water">
            {mensagem.autor_nome}
          </p>
        )}
        <p className="whitespace-pre-line break-words">{mensagem.texto}</p>
        <p className={`mt-1 text-[0.6875rem] ${minha ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          {horaCurta(mensagem.created_date)}
        </p>
      </div>
    </div>
  );
}