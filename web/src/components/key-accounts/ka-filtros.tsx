import Link from "next/link";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/format";
import type { Janela } from "@/lib/key-accounts";

// Anos com dados + "Últimos 12 meses" (o ano corrente é o padrão, sem parâmetro).
export function Periodos({
  anos,
  anoAtual,
  janela,
  href,
}: {
  anos: string[];
  anoAtual: number;
  janela: Janela;
  href: (patch: Record<string, string | undefined>) => string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs" role="group" aria-label="Período">
      {[...anos, "12m"].map((a) => {
        const ativo = (a === "12m" && janela.ano === null) || Number(a) === janela.ano;
        return (
          <Link
            key={a}
            href={href({ ano: a === String(anoAtual) ? undefined : a })}
            prefetch
            aria-current={ativo ? "true" : undefined}
            className={cn(
              "rounded-full border px-3 py-1 transition-colors",
              ativo ? "border-cyan bg-cyan text-white" : "border-line bg-card text-mist hover:border-cyan hover:text-ink"
            )}
          >
            {a === "12m" ? "Últimos 12 meses" : a}
          </Link>
        );
      })}
    </div>
  );
}

// Tags de seleção múltipla: cada clique liga/desliga a tag; "limpar" zera a linha.
export function Chips({
  rotulo,
  itens,
  ativos,
  href,
  limpar,
}: {
  rotulo: string;
  itens: Array<{ id: string; label: string; selo: React.ReactNode }>;
  ativos: string[];
  href: (id: string) => string;
  limpar?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs" role="group" aria-label={rotulo}>
      <span className="mr-1 w-16 text-[11px] uppercase tracking-[0.14em] text-mist">{rotulo}</span>
      {itens.map((i) => {
        const on = ativos.includes(i.id);
        return (
          <Link
            key={i.id}
            href={href(i.id)}
            scroll={false}
            aria-pressed={on}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 transition-all",
              on
                ? "border-ink bg-ink text-white shadow-sm"
                : ativos.length
                  ? "border-line bg-card text-mist hover:border-cyan hover:text-ink"
                  : "border-line bg-card text-ink hover:-translate-y-px hover:border-cyan hover:shadow-sm"
            )}
          >
            {on ? <Check size={12} aria-hidden="true" /> : null}
            {i.selo}
            {i.label}
          </Link>
        );
      })}
      {limpar ? (
        <Link href={limpar} scroll={false} className="ml-1 inline-flex items-center gap-0.5 text-[11px] text-mist hover:text-loss">
          <X size={11} aria-hidden="true" />
          limpar
        </Link>
      ) : null}
    </div>
  );
}

export function LimparFiltros({ href, n }: { href: string; n: number }) {
  return (
    <Link
      href={href}
      scroll={false}
      className="ml-[4.75rem] inline-flex items-center gap-1 rounded-full border border-line bg-card px-2.5 py-1 text-xs text-mist transition-colors hover:border-loss hover:text-loss"
    >
      <X size={12} aria-hidden="true" />
      Limpar filtros ({n})
    </Link>
  );
}
