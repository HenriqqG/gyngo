import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/_site/projeto")({
  head: () => ({
    meta: [
      { title: "O projeto Gyngô — pré-projeto acadêmico" },
      {
        name: "description",
        content:
          "Apresentação do Gyngô: problema, justificativa, objetivos, público-alvo, funcionalidades, viabilidade e base legal.",
      },
    ],
  }),
  component: ProjetoPage,
});

const FUNCIONALIDADES = [
  "Mapa e lista de locais com busca e filtros por categoria, região, gratuidade e acessibilidade.",
  "Página de cada local com descrição, fotos, endereço, horários, valor, contatos e ficha de acessibilidade.",
  "Agenda de eventos com filtros por data, tipo, gratuidade e recursos de acessibilidade.",
  "Sistema de guias com roteiros temáticos, serviços específicos e verificação de identidade.",
  "Mural de necessidades com propostas, escolha por perfil e avaliação ao final.",
  "Favoritos e “meu roteiro” para montar a própria visita.",
  "Recursos de acessibilidade no app: contraste, tamanho do texto, redução de movimento e textos alternativos.",
];

export default function ProjetoPage() {
  return (
    <div className="shell py-12">
      <p className="eyebrow">Pré-projeto · Faculdade de Informação e Comunicação · UFG</p>
      <h1 className="mt-3 max-w-3xl text-4xl leading-tight sm:text-5xl">
        Gyngô: um aplicativo que quebra barreiras
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
        Gyn, de Goiânia, com o gingado de quem contorna obstáculos sem perder o ritmo. O nome resume
        a proposta: ajudar cada pessoa a encontrar o seu caminho até a cultura da cidade.
      </p>
      <p className="mt-4 text-sm text-muted-foreground">
        Elaborado por Aline Diniz Mendes, Fernanda Pereira Paixão, Jhonata Barbosa da Silva, Valéria
        de Melo Marcílio e Vinícius de Moraes Obregon. Goiânia, 2026.
      </p>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <section className="card-soft p-7">
          <p className="font-heading text-4xl text-accent">01</p>
          <h2 className="mt-2 text-2xl">O problema</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Goiânia tem uma programação cultural diversa, mas as informações estão dispersas em
            vários canais, muitas vezes desatualizadas ou incompletas. Moradores e visitantes não
            sabem quais espaços existem, onde ficam, quando abrem, quanto custa e se o local é
            acessível. Para pessoas com deficiência, a ausência de dados padronizados é uma barreira
            concreta antes mesmo da saída de casa.
          </p>
        </section>

        <section className="card-soft p-7">
          <p className="font-heading text-4xl text-accent">02</p>
          <h2 className="mt-2 text-2xl">A justificativa</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            O setor de turismo de Goiânia cresceu 15,5% em 2024, segundo o IBGE, e a cidade recebeu
            cerca de 5 milhões de visitantes em 2019. Ao mesmo tempo, a informação sobre cultura e
            acessibilidade segue fragmentada. O Gyngô responde a essa necessidade informacional com
            dados organizados, confiáveis e atualizados, curados por profissionais da informação.
          </p>
        </section>

        <section className="card-soft p-7">
          <p className="font-heading text-4xl text-accent">03</p>
          <h2 className="mt-2 text-2xl">Objetivo geral</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Desenvolver e validar um aplicativo que funcione como guia cultural e turístico de
            Goiânia, reunindo informações confiáveis e acessíveis sobre espaços e programações,
            organizadas em guias temáticos e mediadas por um programa de guias que viabiliza o acesso
            de todos.
          </p>
        </section>

        <section className="card-soft p-7">
          <p className="font-heading text-4xl text-accent">04</p>
          <h2 className="mt-2 text-2xl">Público-alvo</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
            <li>Turistas e visitantes com pouco tempo na cidade.</li>
            <li>Moradores de Goiânia e da região metropolitana.</li>
            <li>Estudantes, professores e pesquisadores.</li>
            <li>Famílias e jovens em busca de lazer, sobretudo gratuito.</li>
            <li>Pessoas com deficiência e mobilidade reduzida.</li>
          </ul>
        </section>
      </div>

      <section className="mt-12">
        <h2 className="text-3xl">Funcionalidades desta versão</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {FUNCIONALIDADES.map((item) => (
            <li key={item} className="flex gap-3 rounded-2xl border border-border bg-card p-4 text-sm">
              <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <section className="rounded-[1.5rem] bg-primary p-7 text-primary-foreground">
          <h2 className="text-2xl">O sistema de guias</h2>
          <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85">
            O guia é uma pessoa, não apenas um conteúdo. Moradores, estudantes, historiadores,
            artistas, produtores, educadores, intérpretes de Libras e guias de turismo registrados
            podem se cadastrar e passar por verificação. Cada guia monta roteiros e oferece serviços
            com local de atuação, disponibilidade e condições.
          </p>
        </section>
        <section className="rounded-[1.5rem] border border-border bg-secondary/50 p-7">
          <h2 className="text-2xl">A rede Gyngô</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            A lógica é inversa à do catálogo: o usuário publica uma necessidade e recebe propostas.
            Guias compatíveis são avisados por categoria, região, idioma e recursos de acessibilidade,
            o usuário compara perfis e avaliações, combina os detalhes pelo chat e, ao final, os dois
            lados se avaliam.
          </p>
        </section>
      </div>

      <section className="mt-12">
        <h2 className="text-3xl">Diferenciais</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { titulo: "Foco local", texto: "Informação aprofundada sobre uma única cidade." },
            { titulo: "Acessibilidade primeiro", texto: "A ficha integra o cadastro de todo local." },
            { titulo: "Guias e rede", texto: "Conecta pessoas, não só lista lugares." },
            { titulo: "Rigor informacional", texto: "Fonte e data em cada dado publicado." },
          ].map((item) => (
            <div key={item.titulo} className="card-soft p-5">
              <p className="font-heading text-lg">{item.titulo}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <section className="card-soft p-7">
          <h2 className="text-2xl">Riscos e como reduzi-los</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><strong className="text-foreground">Dados desatualizados:</strong> parcerias, data de verificação visível e revisão mensal.</li>
            <li><strong className="text-foreground">Fichas imprecisas:</strong> indicação de fonte, correções de usuários e parceria com associações.</li>
            <li><strong className="text-foreground">Poucos guias:</strong> recrutamento antes do lançamento e piloto com poucas categorias.</li>
            <li><strong className="text-foreground">Segurança no encontro:</strong> verificação de identidade, avaliações, denúncia e moderação.</li>
            <li><strong className="text-foreground">Questões jurídicas:</strong> atuação como plataforma de conexão, termos claros e nenhum pagamento no app nesta versão.</li>
          </ul>
        </section>

        <section className="card-soft p-7">
          <h2 className="text-2xl">Base legal</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Art. 215 da Constituição Federal de 1988: direito de todos ao pleno exercício dos direitos culturais.</li>
            <li>Lei 13.146/2015 (Lei Brasileira de Inclusão): cultura, turismo e lazer em igualdade de oportunidades.</li>
            <li>Lei 12.343/2010 (Plano Nacional de Cultura): ampliação do acesso à cultura.</li>
            <li>Lei 13.709/2018 (LGPD): tratamento cuidadoso dos dados dos usuários.</li>
            <li>WCAG 2.1 e eMAG como referências de acessibilidade digital.</li>
          </ul>
        </section>
      </div>

      <section className="mt-12 rounded-[1.5rem] border border-border p-7">
        <h2 className="text-2xl">Indicadores de avaliação</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { numero: "Locais", texto: "espaços cadastrados com ficha completa e data de verificação" },
            { numero: "Necessidades", texto: "pedidos publicados e atendidos pela rede de guias" },
            { numero: "Acessibilidade", texto: "percentual de fichas com informação confirmada" },
          ].map((item) => (
            <div key={item.numero}>
              <p className="font-heading text-2xl text-primary">{item.numero}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link
          to="/locais"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Explorar o protótipo <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          to="/acessibilidade"
          className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold"
        >
          Ver a ficha de acessibilidade
        </Link>
      </div>
    </div>
  );
}