import { Link } from "@tanstack/react-router";
import BrandLogo from "@/components/layout/BrandLogo";
import SimboloGyngo from "@/components/brand/SimboloGyngo";
import Wave from "@/components/site/Wave";

export default function Footer() {
  return (
    <footer className="mt-24">
      <Wave className="text-primary" variant={1} />
      <div className="bg-primary text-primary-foreground">
        <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <BrandLogo onDark />
            <p className="mt-5 max-w-xs text-sm text-primary-foreground/75">
              Um guia cultural e turístico de Goiânia, com a acessibilidade como ponto de partida e
              pessoas que abrem caminhos.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/60">
              Explorar
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/locais" className="link-underline">Locais e espaços</Link></li>
              <li><Link to="/agenda" className="link-underline">Agenda cultural</Link></li>
              <li><Link to="/roteiros" className="link-underline">Roteiros temáticos</Link></li>
              <li><Link to="/guias" className="link-underline">Guias</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/60">
              Participar
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/mural" className="link-underline">Mural de necessidades</Link></li>
              <li><Link to="/minha-area" className="link-underline">Meu roteiro</Link></li>
              <li><Link to="/acessibilidade" className="link-underline">Ficha de acessibilidade</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/60">
              Projeto
            </p>
            <p className="mt-3 text-sm text-primary-foreground/75">
              Pré-projeto acadêmico da Faculdade de Informação e Comunicação da Universidade Federal
              de Goiás. Dados culturais são curados com fonte e data de verificação.
            </p>
          </div>
        </div>

        <div className="shell flex justify-end overflow-hidden pb-2">
          <SimboloGyngo
            aria-hidden="true"
            className="h-[clamp(5rem,12vw,9rem)] select-none text-primary-foreground/15"
          />
        </div>

        <div className="border-t border-primary-foreground/15">
          <div className="shell flex flex-col gap-2 py-5 text-xs text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between">
            <p>Gyngô · Goiânia, Goiás · 2026</p>
            <p>Conteúdo de acessibilidade informado, nunca presumido.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}