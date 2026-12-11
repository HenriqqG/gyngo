import { createFileRoute, Link } from "@tanstack/react-router";
import { Accessibility, Check, X, Minus, HelpCircle, BookOpen, Monitor } from "lucide-react";
import { ACESSIBILIDADE_ITENS, STATUS_LABELS } from "@/lib/labels";

export const Route = createFileRoute("/_site/acessibilidade")({
  head: () => ({
    meta: [
      { title: "Acessibilidade no Gyngô — ficha e recursos do app" },
      {
        name: "description",
        content:
          "Como funciona a ficha de acessibilidade dos espaços culturais de Goiânia e os recursos de acessibilidade do próprio aplicativo.",
      },
    ],
  }),
  component: AcessibilidadePage,
});

const STATUS_VISUAL = {
  sim: { icon: Check, classe: "bg-primary text-primary-foreground" },
  parcial: { icon: Minus, classe: "bg-accent text-accent-foreground" },
  nao: { icon: X, classe: "bg-destructive/12 text-destructive" },
  sem_informacao: { icon: HelpCircle, classe: "bg-muted text-muted-foreground" },
};

function AcessibilidadePage() {
  return (
    <div className="shell py-12">
      <p className="eyebrow">Acessibilidade como ponto de partida</p>
      <h1 className="mt-3 max-w-3xl text-4xl leading-tight sm:text-5xl">
        Informar com clareza é uma forma de incluir
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
        No Gyngô a ficha de acessibilidade não é um adendo: ela faz parte do cadastro de todos os
        espaços e aparece antes de qualquer decisão de visita.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="card-soft p-6" aria-labelledby="ficha-padrao">
          <h2 id="ficha-padrao" className="text-2xl">
            A ficha padrão
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Doze itens verificados em cada local, com quatro respostas possíveis. Quando não há
            dado, o aplicativo diz isso claramente, sem presumir acessibilidade.
          </p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {ACESSIBILIDADE_ITENS.map((item) => (
              <li
                key={item.key}
                className="flex items-center justify-between gap-2 rounded-xl border border-border/70 px-3 py-2.5 text-sm"
              >
                {item.label}
              </li>
            ))}
          </ul>
        </section>

        <div className="space-y-6">
          <section className="card-soft p-6" aria-labelledby="significados">
            <h2 id="significados" className="text-xl">
              O que cada resposta significa
            </h2>
            <ul className="mt-4 space-y-2.5">
              {["sim", "parcial", "nao", "sem_informacao"].map((status) => {
                const { icon: Icon, classe } = STATUS_VISUAL[status];
                return (
                  <li key={status} className="flex items-start gap-3 text-sm">
                    <span className={`mt-0.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${classe}`}>
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" /> {STATUS_LABELS[status]}
                    </span>
                    <span className="text-muted-foreground">{DESCRICOES[status]}</span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="card-soft p-6" aria-labelledby="recursos-app">
            <h2 id="recursos-app" className="text-xl">
              Recursos no próprio aplicativo
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>Alto contraste e ajuste do tamanho do texto, salvos no navegador.</li>
              <li>Redução de animações e transições.</li>
              <li>Textos alternativos em todas as imagens de conteúdo.</li>
              <li>Estrutura com títulos, listas e rótulos para leitores de tela.</li>
              <li>Linguagem simples e informações objetivas sobre cada espaço.</li>
            </ul>
            <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
              <Monitor className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Use o botão “Acessibilidade”, no canto inferior direito da tela, para ajustar contraste,
              tamanho do texto e movimento.
            </p>
          </section>
        </div>
      </div>

      <section className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-[1.5rem] border border-border bg-secondary/50 p-6">
          <Accessibility className="h-6 w-6 text-accent" aria-hidden="true" />
          <h2 className="mt-3 text-2xl">Origem e confiabilidade</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Cada ficha indica a data e a fonte da última verificação: equipe do projeto, instituição
            ou relato de usuário. Correções podem ser sugeridas pelos usuários e são revisadas antes
            de publicar.
          </p>
        </div>
        <div className="rounded-[1.5rem] border border-border bg-secondary/50 p-6">
          <BookOpen className="h-6 w-6 text-accent" aria-hidden="true" />
          <h2 className="mt-3 text-2xl">Base de referência</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            O projeto se orienta pela Lei Brasileira de Inclusão (Lei 13.146/2015), pelas WCAG 2.1 do
            W3C e pelo eMAG, do governo federal, além do direito cultural previsto no art. 215 da
            Constituição.
          </p>
        </div>
      </section>

      <div className="mt-12 rounded-[1.5rem] bg-primary px-7 py-10 text-primary-foreground sm:px-10">
        <h2 className="max-w-xl text-3xl leading-tight">
          Antes de sair de casa, saiba se o espaço recebe você
        </h2>
        <p className="mt-3 max-w-xl text-primary-foreground/80">
          Explore os locais por acessibilidade, gratuidade e região, e use a ficha completa para
          planejar a visita.
        </p>
        <Link
          to="/locais"
          className="mt-6 inline-block rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground"
        >
          Explorar locais acessíveis
        </Link>
      </div>
    </div>
  );
}

const DESCRICOES = {
  sim: "O recurso existe e foi confirmado na última verificação.",
  parcial: "Existe com alguma limitação (por exemplo, apenas em parte do espaço ou sob demanda).",
  nao: "Foi verificado que o recurso não existe no local.",
  sem_informacao: "Não há dado confirmado. Isso não significa que o local seja acessível.",
};