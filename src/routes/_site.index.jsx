import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, ArrowRight, Accessibility, Users, Sparkles, MapPin, Check } from "lucide-react";
import PlaceCard from "@/components/cards/PlaceCard";
import EventCard from "@/components/cards/EventCard";
import GuideCard from "@/components/cards/GuideCard";
import Wave from "@/components/site/Wave";
import Reveal from "@/components/site/Reveal";
import { Image } from "@/components/ui/image";
import { useCollection } from "@/lib/data";
import { ACESSIBILIDADE_ITENS, STATUS_LABELS, formatDate } from "@/lib/labels";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Gyngô — a cultura de Goiânia no seu ritmo" },
      {
        name: "description",
        content:
          "Encontre espaços culturais, eventos, roteiros temáticos e guias em Goiânia, com informação clara de acessibilidade.",
      },
    ],
  }),
  component: HomePage,
});

const atalhos = [
  { label: "Acessível", icon: Accessibility },
  { label: "Gratuito", icon: Sparkles },
  { label: "Agenda", icon: MapPin },
  { label: "Com guia", icon: Users },
];

const fotoHero =
  "https://goias.gov.br/cultura/wp-content/uploads/sites/25/2026/10/Pio-Vargas-1-1024x679.jpg";

function HomePage() {
  const { items: locais } = useCollection("Local", {}, { sort: "nome", limit: 100 });
  const { items: eventos } = useCollection("Evento", {}, { sort: "data", limit: 100 });
  const { items: guias } = useCollection("Guia", {}, { sort: "-avaliacao_media", limit: 50 });

  const destaques = [...locais].sort((a, b) => Number(b.destaque) - Number(a.destaque)).slice(0, 6);
  const proximos = eventos.slice(0, 3);
  const fichaLocal =
    locais.find((local) => local.nivel_acessibilidade === "alta" && local.ac_rampa === "sim") || locais[0];

  return (
    <div className="overflow-hidden">
      <section className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-40 h-[32rem] w-[32rem] rounded-full bg-water/10 blur-3xl"
        />
        <div className="shell grid items-center gap-14 pb-24 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-14">
          <div>
            <p className="eyebrow">Goiânia, com todos os caminhos</p>
            <h1 className="mt-5 text-[clamp(2.7rem,6.4vw,4.9rem)] leading-[0.98]">
              A cultura da cidade
              <span className="block italic text-water">no seu ritmo.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg text-muted-foreground">
              Espaços, eventos e patrimônio de Goiânia em um só lugar, com horários, valores e a
              ficha de acessibilidade de cada local, sempre com fonte e data.
            </p>

            <form
              className="mt-9 max-w-2xl"
              onSubmit={(e) => e.preventDefault()}
              role="search"
            >
              <label htmlFor="busca-inicial" className="sr-only">
                Buscar espaços, eventos ou guias
              </label>
              <div className="flex flex-col gap-2 rounded-[1.75rem] bg-card p-2 shadow-[0_24px_60px_-32px_rgba(20,48,43,0.35)] sm:flex-row sm:items-center sm:rounded-full">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    id="busca-inicial"
                    type="search"
                    placeholder="Museu, teatro, feira, bairro…"
                    className="h-12 w-full rounded-full bg-transparent pl-11 pr-4 text-sm outline-none"
                  />
                </div>
                <Link
                  to="/locais"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground transition hover:opacity-90"
                >
                  Explorar locais
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </form>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground">Ir direto para:</span>
              {atalhos.map(({ label, icon: Icon }, index) => (
                <Link
                  key={label}
                  to={index === 2 ? "/agenda" : index === 3 ? "/guias" : "/locais"}
                  className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-2 text-xs font-medium transition hover:bg-secondary/70"
                >
                  <Icon className="h-3.5 w-3.5 text-water" aria-hidden="true" />
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="fluid-blob relative aspect-[4/5] max-h-[32rem] w-full overflow-hidden bg-muted shadow-[0_40px_80px_-45px_rgba(20,48,43,0.55)]">
              <Image
                src={fotoHero}
                alt="Fachada da Biblioteca Pública Estadual Pio Vargas, em Goiânia"
                className="h-full w-full object-cover"
              />
            </div>
            {fichaLocal && (
              <div className="absolute -bottom-12 left-0 w-[18rem] max-w-[85%] rounded-[1.75rem] bg-primary p-5 text-primary-foreground shadow-[0_30px_60px_-30px_rgba(20,48,43,0.6)]">
                <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-water">
                  <Accessibility className="h-4 w-4" aria-hidden="true" /> Ficha de acessibilidade
                </p>
                <p className="mt-2 font-heading text-lg leading-tight">{fichaLocal.nome}</p>
                <ul className="mt-2.5 space-y-1 text-xs text-primary-foreground/85">
                  {ACESSIBILIDADE_ITENS.slice(0, 4).map((item) => {
                    const estado = STATUS_LABELS[fichaLocal[item.key]] || "Sem informação";
                    return (
                      <li key={item.key} className="flex items-center justify-between gap-3">
                        <span>{item.label}</span>
                        <span className="inline-flex items-center gap-1 font-medium text-water">
                          {estado === "Sim" && <Check className="h-3 w-3" aria-hidden="true" />}
                          {estado}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-3 text-[0.7rem] text-primary-foreground/60">
                  {fichaLocal.verificado_em
                    ? `Verificado em ${formatDate(fichaLocal.verificado_em)}`
                    : "Sem data de verificação"}
                </p>
              </div>
            )}
          </div>
        </div>
        <Wave className="text-secondary" variant={0} />
      </section>

      <section className="bg-secondary">
        <div className="shell grid gap-8 py-14 sm:grid-cols-3">
          {[
            { numero: locais.length || "12", texto: "espaços culturais cadastrados com ficha completa" },
            { numero: guias.length || "5", texto: "guias verificados com serviços e roteiros" },
            { numero: eventos.length || "10", texto: "atividades na agenda das próximas semanas" },
          ].map((item, index) => (
            <Reveal
              key={item.texto}
              delay={index * 0.08}
              className={index === 1 ? "sm:mt-6" : index === 2 ? "sm:mt-12" : ""}
            >
              <p className="font-heading text-[clamp(3rem,7vw,5.5rem)] leading-none text-primary">
                {item.numero}
              </p>
              <p className="mt-3 max-w-[16rem] text-sm text-muted-foreground">{item.texto}</p>
            </Reveal>
          ))}
        </div>
        <Wave className="text-background" variant={1} />
      </section>

      <section className="shell py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Onde ir</p>
            <h2 className="mt-3 text-[clamp(2.1rem,4.4vw,3.4rem)]">Espaços para conhecer</h2>
          </div>
          <Link to="/locais" className="link-underline text-sm font-semibold">
            Ver todos os locais
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destaques.length === 0 &&
            [0, 1, 2].map((i) => (
              <div key={i} className="h-80 animate-pulse rounded-[1.75rem] bg-muted/60" />
            ))}
          {destaques.map((local, index) => (
            <Reveal key={local.id} delay={(index % 3) * 0.07}>
              <PlaceCard local={local} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-secondary/70">
        <Wave className="text-secondary/70" variant={1} />
        <div className="shell grid gap-12 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:py-24">
          <div>
            <p className="eyebrow">Agenda</p>
            <h2 className="mt-3 text-[clamp(2.1rem,4.4vw,3.4rem)]">O que acontece esta semana</h2>
            <p className="mt-5 max-w-md text-muted-foreground">
              Um calendário único da cidade, com filtros por data, região, categoria, gratuidade e
              acessibilidade.
            </p>
            <Link
              to="/agenda"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-primary/25 px-5 py-3 text-sm font-semibold transition hover:bg-background"
            >
              Abrir a agenda <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="space-y-3">
            {proximos.length === 0 && <div className="h-32 animate-pulse rounded-[1.75rem] bg-card/60" />}
            {proximos.map((evento) => (
              <EventCard key={evento.id} evento={evento} />
            ))}
          </div>
        </div>
        <Wave className="text-background" variant={0} />
      </section>

      <section className="shell py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Guias</p>
            <h2 className="mt-3 text-[clamp(2.1rem,4.4vw,3.4rem)]">Pessoas que abrem caminhos</h2>
          </div>
          <Link to="/guias" className="link-underline text-sm font-semibold">
            Conhecer os guias
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guias.slice(0, 3).map((guia, index) => (
            <Reveal key={guia.id} delay={index * 0.07} className={index === 1 ? "lg:mt-10" : ""}>
              <GuideCard guia={guia} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell pb-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary px-7 py-14 text-primary-foreground sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-water/20 blur-3xl"
          />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-water">
                Rede Gyngô
              </p>
              <h2 className="mt-4 max-w-xl text-[clamp(1.9rem,3.6vw,2.8rem)] leading-tight">
                Precisa de companhia, de Libras ou de um roteiro sob medida?
              </h2>
              <p className="mt-4 max-w-xl text-primary-foreground/80">
                Publique sua necessidade no mural. Guias e outros usuários respondem com uma
                proposta, você compara perfis e avaliações e combina os detalhes pelo chat.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/mural"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:opacity-90"
                >
                  Ver o mural <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/acessibilidade"
                  className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-semibold transition hover:bg-primary-foreground/10"
                >
                  Como funciona a acessibilidade
                </Link>
              </div>
            </div>
            <div className="space-y-3">
              {[
                "Preciso de acompanhante para visitar um museu em cadeira de rodas",
                "Procuro visita em Libras para um grupo de 8 pessoas",
                "Quero um roteiro de arte urbana para um sábado, com orçamento baixo",
              ].map((texto) => (
                <p
                  key={texto}
                  className="rounded-[1.5rem] border border-primary-foreground/15 bg-primary-foreground/10 px-5 py-4 text-sm"
                >
                  “{texto}”
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}