import { Check, X, Minus, HelpCircle, CalendarCheck, Info } from "lucide-react";
import { ACESSIBILIDADE_ITENS, STATUS_LABELS, formatDate } from "@/lib/labels";

const STATUS = {
  sim: { icon: Check, className: "bg-primary text-primary-foreground" },
  parcial: { icon: Minus, className: "bg-accent text-accent-foreground" },
  nao: { icon: X, className: "bg-destructive/12 text-destructive" },
  sem_informacao: { icon: HelpCircle, className: "bg-muted text-muted-foreground" },
};

export default function AccessibilitySheet({ local }) {
  return (
    <section aria-labelledby="ficha-acessibilidade" className="card-soft p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="ficha-acessibilidade" className="text-2xl">
            Ficha de acessibilidade
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Respostas informadas pelo espaço ou verificadas pela equipe.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs">
          <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
          {local.verificado_em
            ? `Verificado em ${formatDate(local.verificado_em)}`
            : "Sem data de verificação"}
        </span>
      </div>

      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {ACESSIBILIDADE_ITENS.map((item) => {
          const status = local[item.key] || "sem_informacao";
          const visual = STATUS[status] || STATUS.sem_informacao;
          const Icon = visual.icon;
          return (
            <li
              key={item.key}
              className="flex items-center justify-between gap-3 rounded-xl border border-border/70 px-3 py-2.5"
            >
              <span className="text-sm">{item.label}</span>
              <span
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${visual.className}`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {STATUS_LABELS[status]}
              </span>
            </li>
          );
        })}
      </ul>

      {local.ac_observacoes && (
        <p className="mt-4 rounded-xl bg-secondary/70 px-4 py-3 text-sm">{local.ac_observacoes}</p>
      )}

      <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {local.verificado_por ? `Fonte: ${local.verificado_por}. ` : ""}
        Sem informação não significa que o local seja acessível. Confirme com o espaço antes da
        visita.
      </p>
    </section>
  );
}