import Link from "next/link";
import { BarChart3, HandCoins } from "lucide-react";
import { PageHeader } from "@/components/shell";
import { Standby } from "@/components/ui";
import { MarcaSelo } from "@/components/marca";
import { cn } from "@/lib/format";
import { hrefWith, oneParam } from "@/lib/params-shared";
import { readParams } from "@/lib/params";
import { todayISO } from "@/lib/period";
import { GRUPOS, REDES, getCoberturaNf, resolverJanela } from "@/lib/key-accounts";
import { AbaVendas } from "./vendas";
import { AbaRecebiveis } from "./recebiveis";

export default async function KeyAccountsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { filter, raw } = await readParams(searchParams);
  const appKeys = filter.appKeys ?? [];
  const aba = oneParam(raw, "aba") === "recebiveis" ? "recebiveis" : "vendas";
  const janela = resolverJanela(oneParam(raw, "ano"));
  const grupo = GRUPOS.some((g) => g.id === oneParam(raw, "grupo")) ? oneParam(raw, "grupo") : undefined;
  const rede = REDES.some((r) => r.id === oneParam(raw, "rede")) || oneParam(raw, "rede") === "outros" ? oneParam(raw, "rede") : undefined;
  const cobertura = await getCoberturaNf(appKeys);

  const anoAtual = Number(todayISO().slice(0, 4));
  const primeiroAno = cobertura.de ? Number(cobertura.de.slice(0, 4)) : anoAtual;
  const anos = Array.from({ length: anoAtual - primeiroAno + 1 }, (_, i) => String(primeiroAno + i));
  const href = (patch: Record<string, string | undefined>) => hrefWith(raw, "/key-accounts", patch);

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Faturamento e recebíveis"
        title="Detalhamento de Key Accounts"
        subtitle="Vendas pelas NF-e emitidas no Omie, produção pelas ordens de produção e o que as grandes redes retêm de cada recebimento."
      />

      <div className="flex flex-wrap items-center gap-3">
        <nav className="inline-flex rounded-full border border-line bg-card p-1 text-sm shadow-sm" aria-label="Seções">
          {[
            { id: "vendas", label: "Evolução das vendas", icon: BarChart3 },
            { id: "recebiveis", label: "Recebíveis das redes", icon: HandCoins },
          ].map((t) => (
            <Link
              key={t.id}
              href={href({ aba: t.id === "vendas" ? undefined : t.id })}
              // Carrega a outra aba em segundo plano: o clique abre na hora.
              prefetch
              aria-current={aba === t.id ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 transition-colors",
                aba === t.id ? "bg-ink text-white shadow" : "text-mist hover:text-ink"
              )}
            >
              <t.icon size={14} aria-hidden="true" />
              {t.label}
            </Link>
          ))}
        </nav>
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
      </div>

      {aba === "vendas" ? (
        <div className="space-y-2">
          <Chips
            rotulo="Rede"
            itens={[
              ...REDES.map((r) => ({ id: r.id, label: r.nome, selo: <MarcaSelo marca={r} size={16} /> })),
              { id: "outros", label: "Demais clientes", selo: null },
            ]}
            ativo={rede}
            href={(id) => href({ rede: id === rede ? undefined : id })}
          />
          <Chips
            rotulo="Produto"
            itens={GRUPOS.map((g) => ({
              id: g.id,
              label: g.nome,
              selo: <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: g.cor }} />,
            }))}
            ativo={grupo}
            href={(id) => href({ grupo: id === grupo ? undefined : id })}
          />
        </div>
      ) : null}

      {cobertura.n === 0 ? (
        <Standby
          title="Notas fiscais ainda não carregadas"
          reason="Esta tela usa as NF-e, os produtos e as ordens de produção do Omie. A carga desses dados roda junto com a carga diária, nas empresas com a tela ligada."
        />
      ) : aba === "vendas" ? (
        <AbaVendas filtro={{ appKeys, grupo, rede }} janela={janela} raw={raw} cobertura={cobertura} />
      ) : (
        <AbaRecebiveis appKeys={appKeys} janela={janela} />
      )}
    </div>
  );
}

function Chips({
  rotulo,
  itens,
  ativo,
  href,
}: {
  rotulo: string;
  itens: Array<{ id: string; label: string; selo: React.ReactNode }>;
  ativo?: string;
  href: (id: string) => string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs" role="group" aria-label={rotulo}>
      <span className="mr-1 w-16 text-[11px] uppercase tracking-[0.14em] text-mist">{rotulo}</span>
      {itens.map((i) => (
        <Link
          key={i.id}
          href={href(i.id)}
          aria-pressed={ativo === i.id}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 transition-all",
            ativo === i.id
              ? "border-ink bg-ink text-white shadow-sm"
              : ativo
                ? "border-line bg-card text-mist opacity-60 hover:opacity-100"
                : "border-line bg-card text-ink hover:-translate-y-px hover:border-cyan hover:shadow-sm"
          )}
        >
          {i.selo}
          {i.label}
        </Link>
      ))}
    </div>
  );
}
